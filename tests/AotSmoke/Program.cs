using System;
using System.Collections.Generic;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Generated;

namespace Wolfgang.Etl.FixedWidth.AotSmoke;

// Native-AOT / trim smoke test (#153, #795). Runs, against concrete record types and
// with the source generator applied as a real consumer gets it from the package: the
// generated-accessor registrations, schema introspection, the text extractor,
// ByMatchingProperties, the text loader, the pipeline extensions, the binary loader and
// extractor (COMP / COMP-3), the multi-record extractor and FixedWidthDataReader. It
// then ASSERTS the results. Under a trimmer that removed the record property
// metadata FixedWidth reflects over, extraction/loading would silently produce
// default records — the assertions turn that into a non-zero exit instead of a
// green "it ran" result. Returns 0 only if every check passes.
internal static class Program
{
    private const string Source =
        "Alice     Anderson  025\n" +
        "Bob       Baker     042\n";

    private static async Task<int> Main()
    {
        try
        {
            // 0. Statically root PersonRecord's parameterless ctor + property getters/setters. A real
            // AOT app constructs and reads its record types in code; doing so here keeps the trimmer
            // from removing the members the library then reaches via reflection / compiled accessors.
            var seed = new PersonRecord { FirstName = "Seed", LastName = "Row", Age = 1 };
            Check(seed.FirstName == "Seed" && seed.LastName == "Row" && seed.Age == 1, "static record round-trip failed");

            // 0b. The source generator ran over this assembly and its module initializer
            // registered direct-access delegates, so the mapping path below uses them rather
            // than reflection-compiled ones.
            Check(GeneratedAccessorRegistry.TryGetFactory(typeof(PersonRecord), out _), "no generated factory registered for PersonRecord");
            Check(GeneratedAccessorRegistry.TryGetGetter(typeof(PersonRecord), nameof(PersonRecord.FirstName), out _), "no generated getter registered for PersonRecord.FirstName");
            Check(GeneratedAccessorRegistry.TryGetSetter(typeof(PersonRecord), nameof(PersonRecord.Age), out _), "no generated setter registered for PersonRecord.Age");

            // 1. Schema introspection — FieldMap reflection + FieldMapResult compiled activator.
            var schema = FixedWidthSchema.For<PersonRecord>();
            Check(schema.FieldCount == 3, $"schema.FieldCount expected 3, got {schema.FieldCount}");
            Check(schema.ToDiagram().Contains("FirstName", StringComparison.Ordinal), "ToDiagram missing FirstName");

            // 2. Extract — compiled property setters (FieldDescriptor.CompileSetter).
            var people = new List<PersonRecord>();
            using (var extractor = new FixedWidthExtractor<PersonRecord>(new StringReader(Source)))
            {
                await foreach (var p in extractor.ExtractAsync(CancellationToken.None).ConfigureAwait(false))
                {
                    people.Add(p);
                }
            }

            Check(people.Count == 2, $"extracted {people.Count} records, expected 2");
            Check(people[0].FirstName == "Alice" && people[0].LastName == "Anderson" && people[0].Age == 25,
                $"record 0 mismatched: '{people[0].FirstName}'/'{people[0].LastName}'/{people[0].Age}");

            // 3. Transform via ByMatchingProperties — Expression.Compile projection.
            var transformer = FixedWidthTransformer<PersonRecord, PersonRecord>.ByMatchingProperties();
            var transformed = new List<PersonRecord>();
            await foreach (var p in transformer.TransformAsync(ToAsync(people), CancellationToken.None).ConfigureAwait(false))
            {
                transformed.Add(p);
            }

            Check(transformed.Count == 2 && transformed[1].Age == 42, "ByMatchingProperties transform lost data");

            // 4. Load — compiled property getters (FieldDescriptor.CompileGetter).
            var loaded = new StringWriter();
            using (var loader = new FixedWidthLoader<PersonRecord>(loaded))
            {
                await loader.LoadAsync(ToAsync(people), CancellationToken.None).ConfigureAwait(false);
            }

            Check(loaded.ToString().Contains("Alice", StringComparison.Ordinal), "loader output missing 'Alice'");

            // 5. Full pipeline round trip — extractor factory + loader terminator over EtlPipeline.
            var piped = new StringWriter();
            await EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(new StringReader(Source))
                .FixedWidthLoader<PersonRecord>(piped)
                .RunAsync()
                .ConfigureAwait(false);

            Check(piped.ToString().Contains("Baker", StringComparison.Ordinal), "pipeline output missing 'Baker'");

            // 6. Binary round trip — BinaryFieldMap reflection, COMP and COMP-3 codecs.
            await CheckBinaryRoundTripAsync().ConfigureAwait(false);

            // 7. Multi-record extraction — a field map per record Type.
            await CheckMultiRecordAsync().ConfigureAwait(false);

            // 8. FixedWidthDataReader — IDataReader over the shared parsing core.
            CheckDataReader();

            Console.WriteLine("AOT smoke: OK — all checked paths ran and produced correct results under AOT+trim.");
            return 0;
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine($"AOT smoke: FAILED — {ex.GetType().Name}: {ex.Message}");
            return 1;
        }
    }

    private static async Task CheckBinaryRoundTripAsync()
    {
        var accounts = new[]
        {
            new AccountRecord { AccountId = "ACC00001", TransactionCount = 7, Balance = 1234.56m },
            new AccountRecord { AccountId = "ACC00002", TransactionCount = -3, Balance = -0.25m },
        };

        using var buffer = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<AccountRecord>(buffer))
        {
            await loader.LoadAsync(ToAsyncAccounts(accounts), CancellationToken.None).ConfigureAwait(false);
        }

        Check(buffer.Length == 2 * 17, $"binary loader wrote {buffer.Length} bytes, expected 34");

        var read = new List<AccountRecord>();
        using (var input = new MemoryStream(buffer.ToArray()))
        using (var extractor = new FixedWidthBinaryExtractor<AccountRecord>(input))
        {
            await foreach (var a in extractor.ExtractAsync(CancellationToken.None).ConfigureAwait(false))
            {
                read.Add(a);
            }
        }

        Check(read.Count == 2, $"binary extractor read {read.Count} records, expected 2");
        Check(string.Equals(read[0].AccountId, "ACC00001", StringComparison.Ordinal) && read[0].TransactionCount == 7 && read[0].Balance == 1234.56m,
            $"binary record 0 mismatched: '{read[0].AccountId}'/{read[0].TransactionCount}/{read[0].Balance}");
        Check(read[1].TransactionCount == -3 && read[1].Balance == -0.25m,
            $"binary record 1 mismatched: {read[1].TransactionCount}/{read[1].Balance}");
    }



    private static async Task CheckMultiRecordAsync()
    {
        const string batch =
            "H20261221\n" +
            "DAlice     \n" +
            "DBob       \n";

        var headers = 0;
        var details = new List<string>();
        using (var extractor = new FixedWidthMultiRecordExtractor(new StringReader(batch))
            .When(line => line[0] == 'H', typeof(BatchHeader))
            .When(line => line[0] == 'D', typeof(BatchDetail)))
        {
            await foreach (var record in extractor.ExtractAsync(CancellationToken.None).ConfigureAwait(false))
            {
                switch (record)
                {
                    case BatchHeader h:
                        Check(string.Equals(h.RunDate, "20261221", StringComparison.Ordinal), $"header RunDate was '{h.RunDate}'");
                        headers++;
                        break;
                    case BatchDetail d:
                        details.Add(d.Name);
                        break;
                    default:
                        throw new InvalidOperationException($"unexpected record type {record.GetType().Name}");
                }
            }
        }

        Check(headers == 1 && details.Count == 2 && string.Equals(details[1], "Bob", StringComparison.Ordinal),
            $"multi-record extracted {headers} header(s) and [{string.Join(",", details)}]");
    }



    private static void CheckDataReader()
    {
        using var reader = new FixedWidthDataReader<PersonRecord>(new StringReader(Source));
        var ageOrdinal = reader.GetOrdinal(nameof(PersonRecord.Age));
        var names = new List<string>();
        var ageSum = 0;
        while (reader.Read())
        {
            names.Add((string)reader.GetValue(reader.GetOrdinal(nameof(PersonRecord.FirstName))));
            ageSum += (int)reader.GetValue(ageOrdinal);
        }

        Check(names.Count == 2 && string.Equals(names[0], "Alice", StringComparison.Ordinal) && ageSum == 67,
            $"data reader read [{string.Join(",", names)}] with age sum {ageSum}");
    }



#pragma warning disable CS1998 // synchronous sample sequence — no await needed
    private static async IAsyncEnumerable<AccountRecord> ToAsyncAccounts(IEnumerable<AccountRecord> items)
    {
        foreach (var item in items)
        {
            yield return item;
        }
    }
#pragma warning restore CS1998



    private static void Check(bool condition, string message)
    {
        if (!condition)
        {
            throw new InvalidOperationException(message);
        }
    }

#pragma warning disable CS1998 // synchronous sample sequence — no await needed
    private static async IAsyncEnumerable<PersonRecord> ToAsync(IEnumerable<PersonRecord> items)
    {
        foreach (var item in items)
        {
            yield return item;
        }
    }
#pragma warning restore CS1998
}

internal sealed class PersonRecord
{
    [FixedWidthField(0, 10)]
    public string FirstName { get; set; } = string.Empty;

    [FixedWidthField(1, 10)]
    public string LastName { get; set; } = string.Empty;

    [FixedWidthField(2, 3, Alignment = FieldAlignment.Right, Pad = '0')]
    public int Age { get; set; }
}

internal sealed class AccountRecord
{
    [FixedWidthBinaryField(0, 8, BinaryFieldType.Text)]
    public string AccountId { get; set; } = string.Empty;

    [FixedWidthBinaryField(1, 4, BinaryFieldType.Binary)]
    public int TransactionCount { get; set; }

    [FixedWidthBinaryField(2, 5, BinaryFieldType.PackedDecimal, Scale = 2)]
    public decimal Balance { get; set; }
}

internal sealed class BatchHeader
{
    [FixedWidthField(0, 1)]
    public string Kind { get; set; } = string.Empty;

    [FixedWidthField(1, 8)]
    public string RunDate { get; set; } = string.Empty;
}

internal sealed class BatchDetail
{
    [FixedWidthField(0, 1)]
    public string Kind { get; set; } = string.Empty;

    [FixedWidthField(1, 10)]
    public string Name { get; set; } = string.Empty;
}
