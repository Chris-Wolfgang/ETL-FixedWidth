using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Xunit;
using Wolfgang.Etl.TestKit;
using Wolfgang.Etl.TestKit.Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Covers <see cref="FixedWidthBinaryLoader{TRecord}"/> (#21) — writing fixed-length binary records
/// (text, COMP, COMP-3), verified primarily by round-tripping through the extractor.
/// </summary>
public sealed class FixedWidthBinaryLoaderTests
{
    public sealed class Account
    {
        [FixedWidthBinaryField(0, 8, BinaryFieldType.Text)]
        public string AccountId { get; set; } = string.Empty;

        [FixedWidthBinaryField(1, 4, BinaryFieldType.Binary)]
        public int TransactionCount { get; set; }

        [FixedWidthBinaryField(2, 5, BinaryFieldType.PackedDecimal, Scale = 2)]
        public decimal Balance { get; set; }
    }


#pragma warning disable CS1998 // synchronous sample sequence — no await needed
    private static async IAsyncEnumerable<T> ToAsync<T>(IEnumerable<T> items)
    {
        foreach (var item in items)
        {
            yield return item;
        }
    }
#pragma warning restore CS1998


    [Fact]
    public async Task Loader_writes_records_the_extractor_reads_back_unchanged()
    {
        var accounts = new[]
        {
            new Account { AccountId = "ACCT0001", TransactionCount = 42, Balance = 1234.56m },
            new Account { AccountId = "ACCT0002", TransactionCount = 7, Balance = -0.05m },
        };

        using var ms = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<Account>(ms, options: null))
        {
            Assert.Equal(17, loader.RecordByteLength);
            await loader.LoadAsync(ToAsync(accounts), CancellationToken.None);
        }

        Assert.Equal(34, ms.Length);   // 2 × 17-byte records, no delimiters

        ms.Position = 0;
        using var extractor = new FixedWidthBinaryExtractor<Account>(ms, options: null);
        var read = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(2, read.Count);
        Assert.Equal("ACCT0001", read[0].AccountId);
        Assert.Equal(42, read[0].TransactionCount);
        Assert.Equal(1234.56m, read[0].Balance);
        Assert.Equal("ACCT0002", read[1].AccountId);
        Assert.Equal(7, read[1].TransactionCount);
        Assert.Equal(-0.05m, read[1].Balance);
    }


    [Fact]
    public async Task Load_with_a_logger_writes_the_start_information_log()
    {
        var accounts = new[] { new Account { AccountId = "ACCT0001", TransactionCount = 42, Balance = 1234.56m } };
        var logger = new SpyLogger<FixedWidthBinaryLoader<Account>>();
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null, logger: logger);

        await loader.LoadAsync(ToAsync(accounts), CancellationToken.None);

        Assert.Contains
        (
            logger.Entries,
            e => e.Level == LogLevel.Information
                && e.Message.Contains("Binary load started", StringComparison.Ordinal)
                && e.Message.Contains("Account", StringComparison.Ordinal)
        );
    }



    [Fact]
    public async Task Text_value_longer_than_the_field_throws_FieldOverflowException()
    {
        var accounts = new[] { new Account { AccountId = "TOO-LONG-ACCOUNT-ID", TransactionCount = 1, Balance = 0m } };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null);

        await Assert.ThrowsAsync<Exceptions.FieldOverflowException>(async () =>
            await loader.LoadAsync(ToAsync(accounts), CancellationToken.None));
    }


    [ExcludeFromCodeCoverage]
    public sealed class ShortCounter
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Text)]
        public string Id { get; set; } = string.Empty;

        [FixedWidthBinaryField(1, 2, BinaryFieldType.Binary)]
        public int Count { get; set; }

        [FixedWidthBinaryField(2, 2, BinaryFieldType.PackedDecimal)]
        public decimal Amount { get; set; }
    }



    [Fact]
    public async Task LoadAsync_when_a_binary_integer_does_not_fit_throws_FieldConversionException_with_record_context()
    {
        var records = new[]
        {
            new ShortCounter { Id = "A001", Count = 1, Amount = 1m },
            new ShortCounter { Id = "A002", Count = 100_000, Amount = 1m },   // does not fit 2 signed bytes
        };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<ShortCounter>(ms, options: null);

        var ex = await Assert.ThrowsAsync<Exceptions.FieldConversionException>(async () =>
            await loader.LoadAsync(ToAsync(records), CancellationToken.None));

        Assert.IsType<OverflowException>(ex.InnerException);
        Assert.Equal(2, ex.LineNumber);
        Assert.Equal(nameof(ShortCounter.Count), ex.FieldName);
        Assert.Equal(4L, ex.ByteOffset);
        Assert.Equal("100000", ex.RawValue);
        Assert.Equal(typeof(int), ex.ExpectedType);
        Assert.Contains("Record 2", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task LoadAsync_when_a_packed_decimal_does_not_fit_throws_FieldConversionException()
    {
        var records = new[] { new ShortCounter { Id = "A001", Count = 1, Amount = 12345m } };   // 3 digits max
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<ShortCounter>(ms, options: null);

        var ex = await Assert.ThrowsAsync<Exceptions.FieldConversionException>(async () =>
            await loader.LoadAsync(ToAsync(records), CancellationToken.None));

        Assert.IsType<OverflowException>(ex.InnerException);
        Assert.Equal(1, ex.LineNumber);
        Assert.Equal(nameof(ShortCounter.Amount), ex.FieldName);
        Assert.Equal(6L, ex.ByteOffset);
    }



    [Fact]
    public async Task LoadAsync_when_a_packed_decimal_has_more_decimal_places_than_Scale_throws_FieldConversionException()
    {
        var records = new[] { new Account { AccountId = "ACCT0001", TransactionCount = 1, Balance = 12.345m } };   // Scale = 2
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null);

        var ex = await Assert.ThrowsAsync<Exceptions.FieldConversionException>(async () =>
            await loader.LoadAsync(ToAsync(records), CancellationToken.None));

        Assert.IsType<OverflowException>(ex.InnerException);
        Assert.Equal(nameof(Account.Balance), ex.FieldName);
    }



    [Fact]
    public async Task LoadAsync_when_ErrorPolicy_returns_Skip_writes_nothing_for_the_failing_record_and_continues()
    {
        var contexts = new List<Wolfgang.Etl.Abstractions.ItemErrorContext>();
        var records = new[]
        {
            new ShortCounter { Id = "A001", Count = 1, Amount = 1m },
            new ShortCounter { Id = "A002", Count = 100_000, Amount = 1m },   // does not fit 2 signed bytes
            new ShortCounter { Id = "A003", Count = 3, Amount = 1m },
        };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<ShortCounter>
        (
            ms,
            new FixedWidthBinaryLoaderOptions
            {
                ErrorPolicy = context =>
                {
                    contexts.Add(context);
                    return Wolfgang.Etl.Abstractions.ItemErrorAction.Skip;
                },
            }
        );

        await loader.LoadAsync(ToAsync(records), CancellationToken.None);

        Assert.Equal(2 * loader.RecordByteLength, ms.Length);
        var context = Assert.Single(contexts);
        Assert.Equal(2L, context.ItemNumber);
        Assert.IsType<Exceptions.FieldConversionException>(context.Exception);
        Assert.Equal(1, loader.CurrentErrorItemCount);
        Assert.Equal(2, loader.CurrentItemCount);

        ms.Position = 0;
        using var extractor = new FixedWidthBinaryExtractor<ShortCounter>(ms, options: null);
        var ids = new List<string>();
        await foreach (var record in extractor.ExtractAsync(CancellationToken.None))
        {
            ids.Add(record.Id);
        }

        Assert.Equal(new[] { "A001", "A003" }, ids);
    }



    [Fact]
    public async Task LoadAsync_when_ErrorPolicy_returns_Skip_skips_a_record_whose_text_is_longer_than_its_field()
    {
        var contexts = new List<Wolfgang.Etl.Abstractions.ItemErrorContext>();
        var records = new[]
        {
            new ShortCounter { Id = "A001", Count = 1, Amount = 1m },
            new ShortCounter { Id = "TOO-LONG", Count = 2, Amount = 1m },   // longer than the 4-byte Id field
            new ShortCounter { Id = "A003", Count = 3, Amount = 1m },
        };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<ShortCounter>
        (
            ms,
            new FixedWidthBinaryLoaderOptions
            {
                ErrorPolicy = context =>
                {
                    contexts.Add(context);
                    return Wolfgang.Etl.Abstractions.ItemErrorAction.Skip;
                },
            }
        );

        await loader.LoadAsync(ToAsync(records), CancellationToken.None);

        Assert.Equal(2 * loader.RecordByteLength, ms.Length);
        var context = Assert.Single(contexts);
        Assert.Equal(2L, context.ItemNumber);
        Assert.IsType<Exceptions.FieldOverflowException>(context.Exception);
        Assert.Equal(1, loader.CurrentErrorItemCount);
        Assert.Equal(2, loader.CurrentItemCount);
    }



    [Fact]
    public async Task LoadAsync_when_SkipItemCount_is_set_reports_the_input_position_of_a_failing_record()
    {
        var contexts = new List<Wolfgang.Etl.Abstractions.ItemErrorContext>();
        var records = new[]
        {
            new ShortCounter { Id = "A001", Count = 1, Amount = 1m },
            new ShortCounter { Id = "A002", Count = 2, Amount = 1m },
            new ShortCounter { Id = "A003", Count = 100_000, Amount = 1m },   // does not fit 2 signed bytes
        };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<ShortCounter>
        (
            ms,
            new FixedWidthBinaryLoaderOptions
            {
                SkipItemCount = 2,
                ErrorPolicy = context =>
                {
                    contexts.Add(context);
                    return Wolfgang.Etl.Abstractions.ItemErrorAction.Skip;
                },
            }
        );

        await loader.LoadAsync(ToAsync(records), CancellationToken.None);

        var context = Assert.Single(contexts);
        Assert.Equal(3L, context.ItemNumber);
        var ex = Assert.IsType<Exceptions.FieldConversionException>(context.Exception);
        Assert.Equal(3L, ex.LineNumber);
    }



    [Fact]
    public async Task LoadAsync_when_an_earlier_record_was_error_skipped_reports_the_input_position_of_a_null_record()
    {
        var records = new[]
        {
            new ShortCounter { Id = "A001", Count = 1, Amount = 1m },
            new ShortCounter { Id = "A002", Count = 100_000, Amount = 1m },   // error-skipped
            null!,
        };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<ShortCounter>
        (
            ms,
            new FixedWidthBinaryLoaderOptions
            {
                ErrorPolicy = _ => Wolfgang.Etl.Abstractions.ItemErrorAction.Skip,
            }
        );

        var ex = await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await loader.LoadAsync(ToAsync(records), CancellationToken.None));

        Assert.Contains("at item 3.", ex.Message, StringComparison.Ordinal);
    }



    [ExcludeFromCodeCoverage]
    public sealed class FractionalBinary
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public decimal SignedDecimal { get; set; }

        [FixedWidthBinaryField(1, 4, BinaryFieldType.Binary, Signed = false)]
        public double UnsignedDouble { get; set; }

        [FixedWidthBinaryField(2, 4, BinaryFieldType.Binary)]
        public float SignedFloat { get; set; }
    }



    [Theory]
    [InlineData(1.5, 2.0, 3.0, nameof(FractionalBinary.SignedDecimal))]
    [InlineData(2.0, 2.7, 3.0, nameof(FractionalBinary.UnsignedDouble))]
    [InlineData(2.0, 2.0, 3.25, nameof(FractionalBinary.SignedFloat))]
    [InlineData(2.0, 2.0, -3.25, nameof(FractionalBinary.SignedFloat))]
    [InlineData(-1.5, 2.0, 3.0, nameof(FractionalBinary.SignedDecimal))]
    [InlineData(2.0, double.NaN, 3.0, nameof(FractionalBinary.UnsignedDouble))]
    public async Task LoadAsync_when_a_binary_integer_field_value_has_a_fraction_throws_FieldConversionException
    (
        double signedDecimal,
        double unsignedDouble,
        double signedFloat,
        string expectedField
    )
    {
        var records = new[]
        {
            new FractionalBinary
            {
                SignedDecimal = (decimal)signedDecimal,
                UnsignedDouble = unsignedDouble,
                SignedFloat = (float)signedFloat,
            },
        };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<FractionalBinary>(ms, options: null);

        var ex = await Assert.ThrowsAsync<Exceptions.FieldConversionException>(async () =>
            await loader.LoadAsync(ToAsync(records), CancellationToken.None));

        Assert.IsType<OverflowException>(ex.InnerException);
        Assert.Equal(expectedField, ex.FieldName);
    }



    // Infinity is passed as a flag, not as InlineData, because the test display name renders
    // double.PositiveInfinity as "Infinity" on Linux and as "∞" on Windows and macOS, which breaks the
    // Cross-Platform Differential outcome diff.
    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task LoadAsync_when_a_binary_integer_field_value_is_infinite_throws_FieldConversionException
    (
        bool negative
    )
    {
        var records = new[]
        {
            new FractionalBinary
            {
                SignedDecimal = 2m,
                UnsignedDouble = 2d,
                SignedFloat = negative ? float.NegativeInfinity : float.PositiveInfinity,
            },
        };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<FractionalBinary>(ms, options: null);

        var ex = await Assert.ThrowsAsync<Exceptions.FieldConversionException>(async () =>
            await loader.LoadAsync(ToAsync(records), CancellationToken.None));

        Assert.IsType<OverflowException>(ex.InnerException);
        Assert.Equal(nameof(FractionalBinary.SignedFloat), ex.FieldName);
    }



    [Fact]
    public async Task LoadAsync_when_binary_integer_field_values_are_whole_numbers_round_trips_them()
    {
        var records = new[] { new FractionalBinary { SignedDecimal = -12m, UnsignedDouble = 7d, SignedFloat = 3f } };
        using var ms = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<FractionalBinary>(ms, options: null))
        {
            await loader.LoadAsync(ToAsync(records), CancellationToken.None);
        }

        ms.Position = 0;
        using var extractor = new FixedWidthBinaryExtractor<FractionalBinary>(ms, options: null);
        var read = new List<FractionalBinary>();
        await foreach (var record in extractor.ExtractAsync(CancellationToken.None))
        {
            read.Add(record);
        }

        var only = Assert.Single(read);
        Assert.Equal(-12m, only.SignedDecimal);
        Assert.Equal(7d, only.UnsignedDouble);
        Assert.Equal(3f, only.SignedFloat);
    }



    [ExcludeFromCodeCoverage]
    public sealed class TextAsInteger
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public string Code { get; set; } = string.Empty;
    }



    [Fact]
    public async Task LoadAsync_when_a_value_cannot_be_converted_for_a_binary_integer_throws_FieldConversionException()
    {
        var records = new[] { new TextAsInteger { Code = "ABC" } };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<TextAsInteger>(ms, options: null);

        var ex = await Assert.ThrowsAsync<Exceptions.FieldConversionException>(async () =>
            await loader.LoadAsync(ToAsync(records), CancellationToken.None));

        Assert.IsType<FormatException>(ex.InnerException);
        Assert.Equal(1, ex.LineNumber);
        Assert.Equal(nameof(TextAsInteger.Code), ex.FieldName);
        Assert.Equal("ABC", ex.RawValue);
        Assert.Equal(string.Empty, ex.LineContent);
    }



    [Fact]
    public void FieldConversionException_when_built_with_the_text_constructor_has_no_byte_offset()
    {
        var ex = new Exceptions.FieldConversionException("m", 1, "line", "Field", typeof(int), "x", new FormatException());

        Assert.Null(ex.ByteOffset);
    }



    private sealed class ReadOnlyStream : MemoryStream
    {
        public override bool CanWrite => false;
    }


    [Fact]
    public void Constructor_validates_the_stream()
    {
        Assert.Throws<ArgumentNullException>(() => new FixedWidthBinaryLoader<Account>(null!, options: null));
        Assert.Throws<ArgumentException>(() => new FixedWidthBinaryLoader<Account>(new ReadOnlyStream(), options: null));
    }


    [Fact]
    public async Task LoadAsync_rejects_a_null_source()
    {
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null);

        await Assert.ThrowsAsync<ArgumentNullException>(async () => await loader.LoadAsync(null!, CancellationToken.None));
    }


    [Fact]
    public async Task LoadAsync_when_token_already_cancelled_writes_nothing()
    {
        var accounts = new[] { new Account { AccountId = "A", TransactionCount = 1, Balance = 1m } };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null);
        using var cts = new CancellationTokenSource();
        cts.Cancel();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
            await loader.LoadAsync(ToAsync(accounts), cts.Token));

        Assert.Equal(0, ms.Length);
    }


    [Fact]
    public async Task LoadAsync_cancelled_mid_stream_stops_writing_the_next_record()
    {
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null);
        using var cts = new CancellationTokenSource();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
            await loader.LoadAsync(CancelAfterFirst(cts), cts.Token));

        Assert.Equal(17, ms.Length);   // only the first record was written before cancellation
    }


#pragma warning disable CS1998
    private static async IAsyncEnumerable<Account> CancelAfterFirst(CancellationTokenSource cts)
    {
        yield return new Account { AccountId = "A", TransactionCount = 1, Balance = 1m };
        cts.Cancel();
        yield return new Account { AccountId = "B", TransactionCount = 2, Balance = 2m };
    }
#pragma warning restore CS1998


    [Fact]
    public async Task A_multibyte_text_value_in_a_fixed_byte_field_throws()
    {
        // "€" is one char but three UTF-8 bytes; padded to 8 chars it encodes to more than 8 bytes.
        var accounts = new[] { new Account { AccountId = "€", TransactionCount = 1, Balance = 0m } };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, new FixedWidthBinaryLoaderOptions { Encoding = System.Text.Encoding.UTF8 });

        await Assert.ThrowsAsync<Exceptions.FieldOverflowException>(async () =>
            await loader.LoadAsync(ToAsync(accounts), CancellationToken.None));
    }


    [Fact]
    public async Task LoadAsync_when_ErrorPolicy_returns_Skip_skips_a_multibyte_text_value_in_a_fixed_byte_field()
    {
        var contexts = new List<Wolfgang.Etl.Abstractions.ItemErrorContext>();
        var accounts = new[]
        {
            new Account { AccountId = "A001", TransactionCount = 1, Balance = 0m },
            new Account { AccountId = "€", TransactionCount = 2, Balance = 0m },
            new Account { AccountId = "A003", TransactionCount = 3, Balance = 0m },
        };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>
        (
            ms,
            new FixedWidthBinaryLoaderOptions
            {
                Encoding = System.Text.Encoding.UTF8,
                ErrorPolicy = context =>
                {
                    contexts.Add(context);
                    return Wolfgang.Etl.Abstractions.ItemErrorAction.Skip;
                },
            }
        );

        await loader.LoadAsync(ToAsync(accounts), CancellationToken.None);

        Assert.Equal(2 * loader.RecordByteLength, ms.Length);
        var context = Assert.Single(contexts);
        Assert.Equal(2L, context.ItemNumber);
        Assert.IsType<Exceptions.FieldOverflowException>(context.Exception);
        Assert.Equal(1, loader.CurrentErrorItemCount);
        Assert.Equal(2, loader.CurrentItemCount);

        ms.Position = 0;
        using var extractor = new FixedWidthBinaryExtractor<Account>(ms, options: null);
        var ids = new List<string>();
        await foreach (var record in extractor.ExtractAsync(CancellationToken.None))
        {
            ids.Add(record.AccountId);
        }

        Assert.Equal(new[] { "A001", "A003" }, ids);
    }


    [Fact]
    public async Task LoadAsync_with_progress_and_no_injected_timer_uses_the_base_timer()
    {
        var accounts = new[] { new Account { AccountId = "A", TransactionCount = 1, Balance = 1m } };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null);
        var sink = new CollectingProgress();

        await loader.LoadAsync(ToAsync(accounts), sink, CancellationToken.None);

        Assert.Equal(17, ms.Length);

        // With no injected timer the base class's progress path still delivers the final report.
        Assert.Equal(1, Assert.IsType<FixedWidthReport>(sink.Reports.LastOrDefault()).CurrentItemCount);
    }


    [Fact]
    public async Task LoadAsync_reports_progress_via_the_injected_timer()
    {
        var accounts = new[]
        {
            new Account { AccountId = "A", TransactionCount = 1, Balance = 1m },
            new Account { AccountId = "B", TransactionCount = 2, Balance = 2m },
        };
        using var ms = new MemoryStream();
        var timer = new ManualProgressTimerCore();
        var sink = new CollectingProgress();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null);
        loader.WithManualProgressTimer(timer);

        // The loader consumes the sequence internally; fire the timer from the source as each item flows.
        await loader.LoadAsync(Fired(accounts, timer), sink, CancellationToken.None);

        Assert.NotEmpty(sink.Reports);
        Assert.Equal(2, (int)sink.Reports.Max(r => r.CurrentItemCount));
        Assert.Equal(2, (int)sink.Reports.Max(r => r.CurrentLineNumber));   // record counter advances per record
    }


#pragma warning disable CS1998
    private static async IAsyncEnumerable<Account> Fired(IEnumerable<Account> items, ManualProgressTimerCore timer)
    {
        foreach (var item in items)
        {
            yield return item;
            timer.Tick();
        }
    }
#pragma warning restore CS1998



    private static Account[] ThreeAccounts() => new[]
    {
        new Account { AccountId = "ACCT0001", TransactionCount = 1, Balance = 1m },
        new Account { AccountId = "ACCT0002", TransactionCount = 2, Balance = 2m },
        new Account { AccountId = "ACCT0003", TransactionCount = 3, Balance = 3m },
    };



    [Fact]
    public async Task LoadAsync_when_SkipItemCount_is_set_skips_the_leading_records()
    {
        using var ms = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<Account>(ms, new FixedWidthBinaryLoaderOptions { SkipItemCount = 2 }))
        {
            await loader.LoadAsync(ToAsync(ThreeAccounts()), CancellationToken.None);

            Assert.Equal(2, loader.CurrentSkippedItemCount);
            Assert.Equal(1, loader.CurrentItemCount);
        }

        ms.Position = 0;
        using var extractor = new FixedWidthBinaryExtractor<Account>(ms, options: null);
        var read = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal
        (
            new[] { "ACCT0003" },
            read.Select(a => a.AccountId).ToArray()
        );
    }



    [Fact]
    public async Task LoadAsync_when_MaximumItemCount_is_set_stops_after_that_many_records()
    {
        using var ms = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<Account>(ms, new FixedWidthBinaryLoaderOptions { MaximumItemCount = 2 }))
        {
            await loader.LoadAsync(ToAsync(ThreeAccounts()), CancellationToken.None);

            Assert.Equal(2, loader.CurrentItemCount);
        }

        ms.Position = 0;
        using var extractor = new FixedWidthBinaryExtractor<Account>(ms, options: null);
        var read = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal
        (
            new[] { "ACCT0001", "ACCT0002" },
            read.Select(a => a.AccountId).ToArray()
        );
    }



    [Fact]
    public async Task LoadAsync_when_a_record_is_null_throws_InvalidOperationException()
    {
        var accounts = new[] { new Account { AccountId = "ACCT0001" }, null! };
        var logger = new SpyLogger<FixedWidthBinaryLoader<Account>>();
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null, logger: logger);

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await loader.LoadAsync(ToAsync(accounts), CancellationToken.None)
        );

        Assert.Contains("item 2", ex.Message, StringComparison.Ordinal);
        Assert.Contains(logger.Entries, e => e.Level == LogLevel.Error);
    }



    [Fact]
    public void A_stream_that_cannot_be_written_is_rejected_with_its_reason()
    {
        using var readOnly = new MemoryStream(Array.Empty<byte>(), writable: false);

        var ex = Assert.Throws<ArgumentException>(() => new FixedWidthBinaryLoader<Account>(readOnly, options: null));

        Assert.Equal("stream", ex.ParamName);
        Assert.StartsWith("Stream must be writable.", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_null_record_message_says_where_it_was_and_why_it_is_rejected()
    {
        var accounts = new[] { new Account { AccountId = "ACCT0001" }, null! };
        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, options: null);

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await loader.LoadAsync(ToAsync(accounts), CancellationToken.None)
        );

        Assert.Equal
        (
            "A null record was encountered at item 2. The loader writes what it is given \u2014 null records are not permitted.",
            ex.Message
        );
    }



    [Fact]
    public async Task LoadAsync_flushes_the_stream_when_it_finishes()
    {
        using var ms = new MemoryStream();
        using var buffered = new BufferedStream(ms, 4096);
        using var loader = new FixedWidthBinaryLoader<Account>(buffered, options: null);

        await loader.LoadAsync(ToAsync(ThreeAccounts()), CancellationToken.None);

        Assert.Equal(3 * 17, ms.Length);
    }



    [Fact]
    public async Task MaximumItemCount_stops_pulling_from_the_source_once_the_cap_is_reached()
    {
        var pulled = 0;

        async IAsyncEnumerable<Account> Counting()
        {
            await Task.CompletedTask;
            foreach (var account in ThreeAccounts())
            {
                pulled++;
                yield return account;
            }
        }

        using var ms = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<Account>(ms, new FixedWidthBinaryLoaderOptions { MaximumItemCount = 1 });

        await loader.LoadAsync(Counting(), CancellationToken.None);

        Assert.Equal(1, pulled);
        Assert.Equal(17, ms.Length);
    }



    [Fact]
    public async Task A_record_skipped_by_the_error_policy_still_advances_the_record_number()
    {
        var accounts = new[]
        {
            new Account { AccountId = "ACCT0001", TransactionCount = 1, Balance = 1m },
            new Account { AccountId = "TOO-LONG-ID", TransactionCount = 2, Balance = 2m },
            new Account { AccountId = "ACCT0003", TransactionCount = 3, Balance = 3m },
        };
        using var ms = new MemoryStream();
        var timer = new ManualProgressTimerCore();
        var sink = new CollectingProgress();
        using var loader = new FixedWidthBinaryLoader<Account>
        (
            ms,
            new FixedWidthBinaryLoaderOptions { ErrorPolicy = _ => Wolfgang.Etl.Abstractions.ItemErrorAction.Skip }
        );
        loader.WithManualProgressTimer(timer);

        await loader.LoadAsync(Fired(accounts, timer), sink, CancellationToken.None);

        Assert.Equal(2, (int)sink.Reports.Max(r => r.CurrentItemCount));
        Assert.Equal(3, (int)sink.Reports.Max(r => r.CurrentLineNumber));
    }



    [Fact]
    public void Options_accept_the_smallest_valid_values()
    {
        var options = new FixedWidthBinaryLoaderOptions { ReportingInterval = 1, MaximumItemCount = 1, SkipItemCount = 0 };

        Assert.Equal(1, options.ReportingInterval);
        Assert.Equal(1, options.MaximumItemCount);
        Assert.Equal(0, options.SkipItemCount);
    }



    [Fact]
    public void Options_reject_out_of_range_values_with_a_message_that_names_the_limit()
    {
        Assert.StartsWith("ReportingInterval must be 1 or greater.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryLoaderOptions { ReportingInterval = 0 }).Message, StringComparison.Ordinal);
        Assert.StartsWith("MaximumItemCount must be 1 or greater.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryLoaderOptions { MaximumItemCount = 0 }).Message, StringComparison.Ordinal);
        Assert.StartsWith("SkipItemCount cannot be negative.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryLoaderOptions { SkipItemCount = -1 }).Message, StringComparison.Ordinal);
    }



    private sealed class CollectingProgress : IProgress<FixedWidthReport>
    {
        public List<FixedWidthReport> Reports { get; } = new();

        public void Report(FixedWidthReport value) => Reports.Add(value);
    }
}
