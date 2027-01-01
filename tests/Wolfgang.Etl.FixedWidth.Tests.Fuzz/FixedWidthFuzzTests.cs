using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CsCheck;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Fuzz;

/// <summary>
/// Property-based fuzz tests (#139) over the public extract/load surface using
/// CsCheck. Three invariants are exercised:
/// <list type="bullet">
///   <item>Robustness — the extractor drains arbitrary multi-line input (control
///   characters, line-break mixes and the full UTF-16 range included) without
///   throwing when malformed/blank handling is set to skip, and accounts for
///   every line it read.</item>
///   <item>Damage isolation — in a document of valid lines mixed with truncated,
///   altered and over-long ones, every intact record is still extracted.</item>
///   <item>Round-trip — a record with in-range field values survives
///   load → extract unchanged.</item>
/// </list>
/// The case count is <c>FUZZ_ITER</c> (default 1000 for the per-PR run); the
/// scheduled fuzz.yaml sets it far higher for a deep sweep. On failure CsCheck
/// shrinks to a minimal input and prints a replayable seed.
/// </summary>
public class FixedWidthFuzzTests
{
    public record FuzzRecord
    {
        [FixedWidthField(0, 10)]
        public string Name { get; set; } = string.Empty;

        [FixedWidthField(1, 5, Alignment = FieldAlignment.Right, Pad = '0')]
        public int Count { get; set; }

        [FixedWidthField(2, 12)]
        public decimal Amount { get; set; }
    }



    private static long Iterations =>
        long.TryParse(Environment.GetEnvironmentVariable("FUZZ_ITER"), out var n) && n > 0
            ? n
            : 1000;



    // Values chosen so the fixed-width representation round-trips cleanly:
    //   Name  - letters/digits only, no leading/trailing space (padding is trimmed),
    //   Count - fits 5 digits,
    //   Amount- two decimal places, fits 12 chars.
    private static readonly Gen<FuzzRecord> SafeRecord =
        Gen.Select(
            Gen.String[Gen.Char.AlphaNumeric, 1, 10],
            Gen.Int[0, 99999],
            Gen.Int[-99999999, 99999999],
            (name, count, cents) => new FuzzRecord
            {
                Name = name,
                Count = count,
                Amount = cents / 100m,
            });



    // Printable ASCII most of the time, with line breaks, tab, NUL and the whole UTF-16 range (lone
    // surrogates included) mixed in, so a sampled string is usually a multi-line document.
    private static readonly Gen<char> AnyChar =
        Gen.Frequency(
            (6, Gen.Char[' ', '~']),
            (2, Gen.OneOf(Gen.Const('\n'), Gen.Const('\r'), Gen.Const('\t'), Gen.Const('\0'))),
            (2, Gen.Char[char.MinValue, char.MaxValue]));



    private static readonly Gen<string> ArbitraryDocument = Gen.String[AnyChar, 0, 200];



    // One line of a near-valid document: its text, and the record it holds when the line was left intact
    // (null when it was truncated, had one character replaced, or had text appended).
    private static readonly Gen<(FuzzRecord? Record, string Text)> NearValidLine =
        Gen.Select(
            SafeRecord,
            Gen.Int[0, 5],
            Gen.Int[0, 26],
            AnyChar,
            Gen.String[AnyChar, 1, 8],
            (record, damage, position, replacement, appended) =>
            {
                var line = Serialize(record).TrimEnd('\r', '\n');
                return damage switch
                {
                    1 => ((FuzzRecord?)null, line.Substring(0, position)),
                    2 => (null, line.Substring(0, position) + replacement + line.Substring(position + 1)),
                    3 => (null, line + appended),
                    _ => (record, line),
                };
            });



    private static readonly Gen<((FuzzRecord? Record, string Text)[] Lines, string Text)> NearValidDocument =
        Gen.Select(
            NearValidLine.Array[1, 20],
            Gen.OneOf(Gen.Const("\n"), Gen.Const("\r\n")),
            (lines, lineBreak) => (lines, string.Join(lineBreak, lines.Select(l => l.Text))));



    private static FixedWidthExtractor<FuzzRecord> SkippingExtractor(string text) =>
        new(new StringReader(text), new FixedWidthExtractorOptions<FuzzRecord>
        {
            MalformedLineHandling = MalformedLineHandling.Skip,
            BlankLineHandling = BlankLineHandling.Skip,
        });



    // Every line read is an extracted item, a skipped item, a rejected item or a filtered line.
    private static void AssertEveryLineIsAccountedFor(FixedWidthExtractor<FuzzRecord> extractor)
    {
        long read = extractor.CurrentLineNumber;
        long counted = extractor.CurrentItemCount;
        counted += extractor.CurrentSkippedItemCount;
        counted += extractor.CurrentRejectedItemCount;
        counted += extractor.CurrentFilteredLineCount;

        Assert.Equal(read, counted);
    }



    private static List<T> Drain<T>(IAsyncEnumerable<T> source) =>
        DrainAsync(source).GetAwaiter().GetResult();



    private static async Task<List<T>> DrainAsync<T>(IAsyncEnumerable<T> source)
    {
        var results = new List<T>();
        await foreach (var item in source.ConfigureAwait(false))
        {
            results.Add(item);
        }

        return results;
    }



    private static string Serialize(FuzzRecord record)
    {
        var writer = new StringWriter();
        using var loader = new FixedWidthLoader<FuzzRecord>(writer);
        loader.LoadAsync(One(record), CancellationToken.None).GetAwaiter().GetResult();
        return writer.ToString();
    }



    private static async IAsyncEnumerable<FuzzRecord> One(FuzzRecord record)
    {
        yield return record;
        await Task.CompletedTask;
    }



    [Fact]
    public void Extractor_drains_arbitrary_input_without_unexpected_throw()
    {
        ArbitraryDocument.Sample(
            document =>
            {
                using var extractor = SkippingExtractor(document);

                // Draining must complete; a crash here (IndexOutOfRange, NullRef,
                // ...) is a robustness bug for CsCheck to shrink and report.
                Drain(extractor.ExtractAsync(CancellationToken.None));

                AssertEveryLineIsAccountedFor(extractor);
            },
            iter: Iterations);
    }



    [Fact]
    public void Extractor_keeps_every_intact_record_of_a_partly_damaged_document()
    {
        NearValidDocument.Sample(
            document =>
            {
                using var extractor = SkippingExtractor(document.Text);

                var results = Drain(extractor.ExtractAsync(CancellationToken.None));

                Assert.All
                (
                    document.Lines.Where(l => l.Record is not null),
                    l => Assert.Contains(l.Record, results)
                );
                AssertEveryLineIsAccountedFor(extractor);
            },
            iter: Iterations);
    }



    [Fact]
    public void Record_round_trips_through_load_then_extract()
    {
        SafeRecord.Sample(
            expected =>
            {
                var text = Serialize(expected);

                using var extractor = new FixedWidthExtractor<FuzzRecord>(new StringReader(text));
                var actual = Assert.Single(Drain(extractor.ExtractAsync(CancellationToken.None)));

                Assert.Equal(expected, actual);
            },
            iter: Iterations);
    }
}
