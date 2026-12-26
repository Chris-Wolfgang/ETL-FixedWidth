using System;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Binary;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;
using Wolfgang.Etl.TestKit;
using Wolfgang.Etl.TestKit.Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Covers <see cref="FixedWidthBinaryExtractor{TRecord}"/> (#21) — reading fixed-length binary
/// (mainframe) records with text, COMP (binary integer), and COMP-3 (packed decimal) fields.
/// </summary>
public sealed class FixedWidthBinaryExtractorTests
{
    private sealed class Account
    {
        [FixedWidthBinaryField(0, 8, BinaryFieldType.Text)]
        public string AccountId { get; set; } = string.Empty;

        [FixedWidthBinaryField(1, 4, BinaryFieldType.Binary)]
        public int TransactionCount { get; set; }

        [FixedWidthBinaryField(2, 5, BinaryFieldType.PackedDecimal, Scale = 2)]
        public decimal Balance { get; set; }
    }


    private static byte[] Record(string accountId, int txnCount, byte[] packedBalance)
    {
        var bytes = new byte[17];
        Encoding.ASCII.GetBytes(accountId.PadRight(8)).CopyTo(bytes, 0);
        bytes[8] = (byte)(txnCount >> 24);
        bytes[9] = (byte)(txnCount >> 16);
        bytes[10] = (byte)(txnCount >> 8);
        bytes[11] = (byte)txnCount;
        packedBalance.CopyTo(bytes, 12);
        return bytes;
    }

    private static byte[] Concat(params byte[][] parts)
    {
        using var ms = new MemoryStream();
        foreach (var p in parts)
        {
            ms.Write(p, 0, p.Length);
        }

        return ms.ToArray();
    }

    private static readonly byte[] Balance1234_56 = { 0x00, 0x01, 0x23, 0x45, 0x6C };   // +1234.56
    private static readonly byte[] BalanceNeg0_05 = { 0x00, 0x00, 0x00, 0x00, 0x5D };   // -0.05 (digit 5 in the final byte's high nibble, sign D)


    [Fact]
    public async Task Extract_decodes_text_binary_and_packed_decimal_fields()
    {
        var data = Concat(Record("ACCT0001", 42, Balance1234_56), Record("ACCT0002", 7, BalanceNeg0_05));
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null);

        Assert.Equal(17, extractor.RecordByteLength);

        var accounts = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(2, accounts.Count);
        Assert.Equal("ACCT0001", accounts[0].AccountId);
        Assert.Equal(42, accounts[0].TransactionCount);
        Assert.Equal(1234.56m, accounts[0].Balance);
        Assert.Equal("ACCT0002", accounts[1].AccountId);
        Assert.Equal(7, accounts[1].TransactionCount);
        Assert.Equal(-0.05m, accounts[1].Balance);
    }


    [Fact]
    public async Task Empty_stream_yields_no_records()
    {
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(Array.Empty<byte>()), options: null);

        Assert.Empty(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
    }



    [Fact]
    public async Task Extract_with_a_logger_writes_the_start_information_log()
    {
        var data = Concat(Record("ACCT0001", 42, Balance1234_56));
        var logger = new SpyLogger<FixedWidthBinaryExtractor<Account>>();
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null, logger: logger);

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Contains
        (
            logger.Entries,
            e => e.Level == LogLevel.Information
                && e.Message.Contains("Binary extraction started", StringComparison.Ordinal)
                && e.Message.Contains("Account", StringComparison.Ordinal)
        );
    }


    [Fact]
    public async Task Skip_and_Maximum_item_counts_are_honored()
    {
        var data = Concat(
            Record("A", 1, Balance1234_56),
            Record("B", 2, Balance1234_56),
            Record("C", 3, Balance1234_56),
            Record("D", 4, Balance1234_56));
        using var extractor = new FixedWidthBinaryExtractor<Account>
        (
            new MemoryStream(data),
            new FixedWidthBinaryExtractorOptions
            {
                SkipItemCount = 1,
                MaximumItemCount = 2,
            }
        );

        var accounts = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "B", "C" }, accounts.Select(a => a.AccountId));
    }


    [Fact]
    public async Task A_partial_trailing_record_throws_EndOfStreamException()
    {
        var data = Concat(Record("ACCT0001", 42, Balance1234_56), new byte[] { 0x01, 0x02, 0x03 });   // 3 stray bytes
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null);

        await Assert.ThrowsAsync<EndOfStreamException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
    }


    [Fact]
    public async Task ExtractAsync_when_token_already_cancelled_throws_OperationCanceledException()
    {
        var data = Record("ACCT0001", 42, Balance1234_56);
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null);
        using var cts = new CancellationTokenSource();
        cts.Cancel();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
            await extractor.ExtractAsync(cts.Token).ToListAsync());
    }


    [Fact]
    public async Task ExtractAsync_cancelled_after_the_first_record_stops_iterating()
    {
        var data = Concat(Record("A", 1, Balance1234_56), Record("B", 2, Balance1234_56));
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null);
        using var cts = new CancellationTokenSource();
        var seen = 0;

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
        {
            await foreach (var _ in extractor.ExtractAsync(cts.Token))
            {
                seen++;
                cts.Cancel();   // the next iteration's in-loop guard must observe this
            }
        });

        Assert.Equal(1, seen);
    }


    [Fact]
    public async Task Extract_uses_the_supplied_encoding_for_text_fields()
    {
        // 0xE9 is 'é' in Latin-1 but decodes to '?' under the default ASCII encoding.
        var record = new byte[17];
        record[0] = 0xE9;
        for (var i = 1; i < 8; i++)
        {
            record[i] = (byte)' ';
        }

        Balance1234_56.CopyTo(record, 12);   // a valid packed value so decoding the record succeeds
        var latin1 = Encoding.GetEncoding("ISO-8859-1");
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(record), new FixedWidthBinaryExtractorOptions { Encoding = latin1 });

        var account = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal("é", account.AccountId);   // ASCII would have produced "?"
    }


    // The Encoding property is [Obsolete] in 0.11.0 but still honoured, so that 0.10.x source
    // keeps working. These pin the resolution rule: options win when supplied, the property is the
    // fallback when they are not, and the property must be read AFTER the object initializer runs
    // rather than captured in the constructor.
#pragma warning disable CS0618 // Type or member is obsolete

    private static byte[] AccentedRecord()
    {
        var record = new byte[17];
        record[0] = 0xE9;
        for (var i = 1; i < 8; i++)
        {
            record[i] = (byte)' ';
        }

        Balance1234_56.CopyTo(record, 12);
        return record;
    }



    [Fact]
    public async Task Obsolete_Encoding_property_is_honoured_when_no_options_are_supplied()
    {
        var latin1 = Encoding.GetEncoding("ISO-8859-1");
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(AccentedRecord()))
        {
            Encoding = latin1,
        };

        var account = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal("é", account.AccountId);
    }



    [Fact]
    public async Task Options_win_over_the_obsolete_Encoding_property()
    {
        var latin1 = Encoding.GetEncoding("ISO-8859-1");
        using var extractor = new FixedWidthBinaryExtractor<Account>
        (
            new MemoryStream(AccentedRecord()),
            new FixedWidthBinaryExtractorOptions { Encoding = latin1 }
        )
        {
            Encoding = Encoding.ASCII,   // ignored: the constructor was given options
        };

        var account = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal("é", account.AccountId);
    }



    [Fact]
    public async Task With_neither_options_nor_the_property_the_documented_default_applies()
    {
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(AccentedRecord()), options: null);

        var account = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal("?", account.AccountId);   // ASCII, the default for the binary types
    }

#pragma warning restore CS0618


    private sealed class WriteOnlyStream : MemoryStream
    {
        public override bool CanRead => false;
    }


    [Fact]
    public void Constructor_validates_stream_and_layout()
    {
        Assert.Throws<ArgumentNullException>(() => new FixedWidthBinaryExtractor<Account>(null!, options: null));
        Assert.Throws<ArgumentException>(() => new FixedWidthBinaryExtractor<Account>(new WriteOnlyStream(), options: null));
    }


    private sealed class NoBinaryFields
    {
        public string Name { get; set; } = string.Empty;
    }


    [Fact]
    public void A_record_type_without_binary_fields_throws()
    {
        Assert.Throws<InvalidOperationException>(() => new FixedWidthBinaryExtractor<NoBinaryFields>(new MemoryStream(), options: null));
    }


    private sealed class NullableAccount
    {
        [FixedWidthBinaryField(0, 5, BinaryFieldType.PackedDecimal, Scale = 2)]
        public decimal? Balance { get; set; }

        [FixedWidthBinaryField(1, 4, BinaryFieldType.Binary)]
        public long? Count { get; set; }
    }


    [Fact]
    public async Task Nullable_numeric_fields_are_decoded()
    {
        var data = Concat(new byte[] { 0x00, 0x01, 0x23, 0x45, 0x6C, 0x00, 0x00, 0x00, 0x2A });   // 1234.56 + 42
        using var extractor = new FixedWidthBinaryExtractor<NullableAccount>(new MemoryStream(data), options: null);

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal(1234.56m, record.Balance);
        Assert.Equal(42L, record.Count);
    }


    private sealed class DuplicateIndex
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public int A { get; set; }

        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public int B { get; set; }
    }


    [Fact]
    public void Duplicate_field_index_throws()
        => Assert.Throws<InvalidOperationException>(() => new FixedWidthBinaryExtractor<DuplicateIndex>(new MemoryStream(), options: null));



    [ExcludeFromCodeCoverage]
    private sealed class NullableTextDateWithoutFormat
    {
        [FixedWidthBinaryField(0, 20, BinaryFieldType.Text)]
        public DateTime? When { get; set; }
    }


    [ExcludeFromCodeCoverage]
    private sealed class OneByteInteger
    {
        [FixedWidthBinaryField(0, 1, BinaryFieldType.Binary)]
        public byte Value { get; set; }
    }


    [ExcludeFromCodeCoverage]
    private sealed class TooWideInteger
    {
        [FixedWidthBinaryField(0, 9, BinaryFieldType.Binary)]
        public long Value { get; set; }
    }


    [ExcludeFromCodeCoverage]
    private sealed class NegativeScale
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.PackedDecimal, Scale = -1)]
        public decimal Value { get; set; }
    }


    [ExcludeFromCodeCoverage]
    private sealed class GetOnly
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Text)]
        public string Value { get; } = string.Empty;
    }


    [ExcludeFromCodeCoverage]
    private sealed class SetOnly
    {
        private string _value = string.Empty;

        [FixedWidthBinaryField(0, 4, BinaryFieldType.Text)]
        public string Value { private get => _value; set => _value = value; }
    }


    [ExcludeFromCodeCoverage]
    private sealed class NoParameterlessCtor
    {
        public NoParameterlessCtor(int ignored) => Id = ignored;

        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public int Id { get; set; }
    }


    private sealed class TextDates
    {
        [FixedWidthBinaryField(0, 8, BinaryFieldType.Text, Format = "yyyyMMdd")]
        public DateTime Day { get; set; }

        [FixedWidthBinaryField(1, 6, BinaryFieldType.Text, Format = "hhmmss")]
        public TimeSpan Elapsed { get; set; }

        [FixedWidthBinaryField(2, 8, BinaryFieldType.Text, Format = "yyyyMMdd")]
        public DateTime? OptionalDay { get; set; }
    }


    [ExcludeFromCodeCoverage]
    private sealed class TextDateWithoutFormat
    {
        [FixedWidthBinaryField(0, 20, BinaryFieldType.Text)]
        public DateTime When { get; set; }
    }


    [Fact]
    public async Task Text_fields_with_a_Format_round_trip_dates_and_times()
    {
        var original = new TextDates
        {
            Day = new DateTime(2026, 11, 16),
            Elapsed = new TimeSpan(13, 5, 9),
            OptionalDay = new DateTime(2027, 1, 2),
        };

        using var stream = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<TextDates>(stream, options: null))
        {
            await loader.LoadAsync(new[] { original }.ToAsyncEnumerable(), CancellationToken.None);
        }

        Assert.Equal("202611161305092027010" + "2", Encoding.ASCII.GetString(stream.ToArray()));

        using var readStream = new MemoryStream(stream.ToArray());
        using var extractor = new FixedWidthBinaryExtractor<TextDates>(readStream, options: null);
        var read = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal(original.Day, read.Day);
        Assert.Equal(original.Elapsed, read.Elapsed);
        Assert.Equal(original.OptionalDay, read.OptionalDay);
    }


    [Fact]
    public void GetResult_when_a_date_text_field_has_no_Format_throws_naming_the_property_and_attribute()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => BinaryFieldMap.GetResult<TextDateWithoutFormat>());

        Assert.Contains(nameof(TextDateWithoutFormat.When), ex.Message, StringComparison.Ordinal);
        Assert.Contains("[FixedWidthBinaryField]", ex.Message, StringComparison.Ordinal);
        Assert.Contains("Format", ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public void GetResult_when_a_nullable_date_text_field_has_no_Format_throws_like_the_non_nullable_one()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => BinaryFieldMap.GetResult<NullableTextDateWithoutFormat>());

        Assert.Contains("Format", ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public void GetResult_accepts_a_one_byte_binary_integer()
    {
        var map = BinaryFieldMap.GetResult<OneByteInteger>();

        Assert.NotNull(map);
    }


    [Fact]
    public void GetResult_when_a_binary_integer_is_wider_than_8_bytes_throws_naming_the_property()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => BinaryFieldMap.GetResult<TooWideInteger>());

        Assert.Contains(nameof(TooWideInteger.Value), ex.Message, StringComparison.Ordinal);
        Assert.Contains(nameof(TooWideInteger), ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public void GetResult_when_Scale_is_negative_throws_naming_the_property()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => BinaryFieldMap.GetResult<NegativeScale>());

        Assert.Contains("Scale", ex.Message, StringComparison.Ordinal);
        Assert.Contains(nameof(NegativeScale.Value), ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public void GetResult_when_a_property_has_no_public_setter_throws_naming_the_property()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => BinaryFieldMap.GetResult<GetOnly>());

        Assert.Contains("setter", ex.Message, StringComparison.Ordinal);
        Assert.Contains(nameof(GetOnly.Value), ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public void GetResult_when_a_property_has_no_public_getter_throws_naming_the_property()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => BinaryFieldMap.GetResult<SetOnly>());

        Assert.Contains("getter", ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public async Task Loader_writes_a_type_without_a_parameterless_constructor()
    {
        using var stream = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<NoParameterlessCtor>(stream, options: null);

        await loader.LoadAsync(new[] { new NoParameterlessCtor(7) }.ToAsyncEnumerable(), CancellationToken.None);

        Assert.Equal(new byte[] { 0, 0, 0, 7 }, stream.ToArray());
    }


    [Fact]
    public void Factory_for_a_type_without_a_parameterless_constructor_throws_when_invoked()
    {
        var map = BinaryFieldMap.GetResult<NoParameterlessCtor>();

        var ex = Assert.Throws<InvalidOperationException>(() => map.Factory());

        Assert.Contains("parameterless constructor", ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public void GetResult_when_called_again_for_the_same_type_returns_the_cached_map()
    {
        var first = BinaryFieldMap.GetResult<Account>();
        var second = BinaryFieldMap.GetResult(typeof(Account));

        Assert.Same(first, second);
    }


    [Fact]
    public void GetResult_when_the_layout_is_invalid_throws_on_every_call()
    {
        // An invalid layout throws from the build and is never cached.
        Assert.Throws<InvalidOperationException>(() => BinaryFieldMap.GetResult<DuplicateIndex>());
        Assert.Throws<InvalidOperationException>(() => BinaryFieldMap.GetResult<DuplicateIndex>());
    }


    [Fact]
    public void Descriptor_with_an_unknown_field_type_throws_on_decode_and_encode()
    {
        var prop = typeof(Account).GetProperty(nameof(Account.TransactionCount))!;
        var attribute = new FixedWidthBinaryFieldAttribute(0, 4, (BinaryFieldType)99);
        var descriptor = new BinaryFieldDescriptor(prop, attribute, 0, (_, _) => { }, _ => 0);

        Assert.Throws<InvalidOperationException>(() => descriptor.Decode(new byte[4], Encoding.ASCII));
        Assert.Throws<InvalidOperationException>(() => descriptor.Encode(new Account(), new byte[4], Encoding.ASCII));
    }


    [Fact]
    public async Task ExtractAsync_with_progress_and_no_injected_timer_uses_the_base_timer()
    {
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(Record("A", 1, Balance1234_56)), options: null);
        var sink = new CollectingProgress();

        var result = await extractor.ExtractAsync(sink, CancellationToken.None).ToListAsync();

        Assert.Single(result);

        // With no injected timer the base class's progress path still delivers the final report.
        Assert.Equal(1, Assert.IsType<FixedWidthReport>(sink.Reports.LastOrDefault()).CurrentItemCount);
    }


    [Fact]
    public async Task ExtractAsync_reports_progress_via_the_injected_timer()
    {
        var data = Concat(Record("A", 1, Balance1234_56), Record("B", 2, Balance1234_56));
        var timer = new ManualProgressTimerCore();
        var sink = new CollectingProgress();
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null);
        extractor.WithManualProgressTimer(timer);

        await foreach (var _ in extractor.ExtractAsync(sink, CancellationToken.None))
        {
            timer.Tick();
        }

        Assert.NotEmpty(sink.Reports);
        Assert.Equal(2, (int)sink.Reports.Max(r => r.CurrentItemCount));
        Assert.Equal(2, (int)sink.Reports.Max(r => r.CurrentLineNumber));   // record counter advances per record
    }


    [Fact]
    public void Attribute_validates_arguments_and_defaults_signed_to_true()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryFieldAttribute(-1, 4, BinaryFieldType.Binary));
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryFieldAttribute(0, 0, BinaryFieldType.Binary));

        var attribute = new FixedWidthBinaryFieldAttribute(2, 4, BinaryFieldType.Binary);

        Assert.True(attribute.Signed);   // signed defaults to true
        Assert.Equal(2, attribute.Index);
        Assert.Equal(4, attribute.ByteLength);
    }


    private sealed class UnsignedBig
    {
        [FixedWidthBinaryField(0, 8, BinaryFieldType.Binary, Signed = false)]
        public ulong Value { get; set; }
    }


    private sealed class SignedBig
    {
        [FixedWidthBinaryField(0, 8, BinaryFieldType.Binary, Signed = false)]
        public long Value { get; set; }
    }


#pragma warning disable CS1998 // synchronous sample sequence
    private static async System.Collections.Generic.IAsyncEnumerable<T> ToAsync<T>(System.Collections.Generic.IEnumerable<T> items)
    {
        foreach (var item in items)
        {
            yield return item;
        }
    }
#pragma warning restore CS1998


    [Fact]
    public async Task Eight_byte_unsigned_field_maps_its_full_range_to_a_ulong_property()
    {
        var data = new byte[] { 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF };   // ulong.MaxValue
        using var extractor = new FixedWidthBinaryExtractor<UnsignedBig>(new MemoryStream(data), options: null);

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal(ulong.MaxValue, record.Value);
    }


    [Fact]
    public async Task Eight_byte_unsigned_value_above_Int64_max_throws_for_a_long_property()
    {
        var data = new byte[] { 0x80, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 };   // 2^63, one past long.MaxValue

        using var extractor = new FixedWidthBinaryExtractor<SignedBig>(new MemoryStream(data), options: null);

        var ex = await Assert.ThrowsAsync<FieldConversionException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsAssignableFrom<OverflowException>(ex.InnerException);
        Assert.Equal(1, ex.LineNumber);
        Assert.Equal(nameof(SignedBig.Value), ex.FieldName);
    }


    [Fact]
    public async Task Unsigned_binary_value_round_trips_through_the_loader()
    {
        using var ms = new MemoryStream();
        using (var loader = new FixedWidthBinaryLoader<UnsignedBig>(ms, options: null))
        {
            await loader.LoadAsync(ToAsync(new[] { new UnsignedBig { Value = ulong.MaxValue } }), CancellationToken.None);
        }

        ms.Position = 0;
        using var extractor = new FixedWidthBinaryExtractor<UnsignedBig>(ms, options: null);
        var read = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal(ulong.MaxValue, read.Value);
    }


    private sealed class FractionalToInt
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.PackedDecimal, Scale = 2)]
        public int Amount { get; set; }
    }


    private sealed class WholeToInt
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.PackedDecimal, Scale = 0)]
        public int Amount { get; set; }
    }


    private sealed class FractionalToDouble
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.PackedDecimal, Scale = 2)]
        public double Amount { get; set; }
    }


    [Fact]
    public async Task Fractional_packed_decimal_into_an_integer_property_throws()
    {
        var data = new byte[] { 0x01, 0x23, 0x45, 0x6C };   // 0123456 @ Scale 2 = 1234.56 (fractional)
        using var extractor = new FixedWidthBinaryExtractor<FractionalToInt>(new MemoryStream(data), options: null);

        var ex = await Assert.ThrowsAsync<FieldConversionException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsType<OverflowException>(ex.InnerException);
        Assert.Equal(1, ex.LineNumber);
        Assert.Equal(nameof(FractionalToInt.Amount), ex.FieldName);
    }



    [Fact]
    public async Task ExtractAsync_when_a_packed_decimal_digit_nibble_is_corrupt_throws_FieldConversionException_with_record_context()
    {
        var corrupt = new byte[] { 0x00, 0x01, 0x23, 0x4F, 0x6C };   // 0xF is not a digit nibble
        var data = Concat(Record("ACCT0001", 1, Balance1234_56), Record("ACCT0002", 2, corrupt));
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null);

        var ex = await Assert.ThrowsAsync<FieldConversionException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsType<FormatException>(ex.InnerException);
        Assert.Equal(2, ex.LineNumber);
        Assert.Equal(nameof(Account.Balance), ex.FieldName);
        Assert.Equal(12L, ex.ByteOffset);
        Assert.Equal(typeof(decimal), ex.ExpectedType);
        Assert.Equal("00-01-23-4F-6C", ex.RawValue);
        Assert.Equal(BitConverter.ToString(data, 17, 17), ex.LineContent);
        Assert.Contains("Record 2", ex.Message, StringComparison.Ordinal);
        Assert.Contains("byte offset 12", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task ExtractAsync_when_ErrorPolicy_returns_Skip_drops_the_corrupt_record_and_continues()
    {
        var corrupt = new byte[] { 0x00, 0x01, 0x23, 0x4F, 0x6C };   // 0xF is not a digit nibble
        var data = Concat(Record("ACCT0001", 1, Balance1234_56), Record("ACCT0002", 2, corrupt), Record("ACCT0003", 3, Balance1234_56));
        var contexts = new System.Collections.Generic.List<ItemErrorContext>();
        using var extractor = new FixedWidthBinaryExtractor<Account>
        (
            new MemoryStream(data),
            new FixedWidthBinaryExtractorOptions
            {
                ErrorPolicy = context =>
                {
                    contexts.Add(context);
                    return ItemErrorAction.Skip;
                },
            }
        );

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "ACCT0001", "ACCT0003" }, records.Select(r => r.AccountId).ToArray());
        var context = Assert.Single(contexts);
        Assert.Equal(2L, context.ItemNumber);
        Assert.IsType<FieldConversionException>(context.Exception);
        Assert.Equal(BitConverter.ToString(data, 17, 17), context.RawContent!());
        Assert.Equal(1, extractor.CurrentErrorItemCount);
        Assert.Equal(2, extractor.CurrentItemCount);
    }



    [Fact]
    public async Task ExtractAsync_when_ErrorPolicy_returns_Abort_rethrows_the_FieldConversionException()
    {
        var corrupt = new byte[] { 0x00, 0x01, 0x23, 0x4F, 0x6C };
        var data = Concat(Record("ACCT0001", 1, corrupt));
        var calls = 0;
        using var extractor = new FixedWidthBinaryExtractor<Account>
        (
            new MemoryStream(data),
            new FixedWidthBinaryExtractorOptions
            {
                ErrorPolicy = _ =>
                {
                    calls++;
                    return ItemErrorAction.Abort;
                },
            }
        );

        await Assert.ThrowsAsync<FieldConversionException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal(1, calls);
        Assert.Equal(0, extractor.CurrentErrorItemCount);
    }



    [Fact]
    public async Task ExtractAsync_when_a_skipped_record_precedes_the_corrupt_one_reports_the_record_number_in_the_file()
    {
        var corrupt = new byte[] { 0x00, 0x01, 0x23, 0x45, 0x67 };   // 0x7 is not a sign nibble
        var data = Concat(Record("ACCT0001", 1, Balance1234_56), Record("ACCT0002", 2, corrupt));
        using var extractor = new FixedWidthBinaryExtractor<Account>
        (
            new MemoryStream(data),
            new FixedWidthBinaryExtractorOptions { SkipItemCount = 1 }
        );

        var ex = await Assert.ThrowsAsync<FieldConversionException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsType<FormatException>(ex.InnerException);
        Assert.Equal(2, ex.LineNumber);
        Assert.Equal(nameof(Account.Balance), ex.FieldName);
    }



    [ExcludeFromCodeCoverage]
    private sealed class TextNumber
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Text)]
        public int Code { get; set; }
    }



    [Fact]
    public async Task ExtractAsync_when_a_text_field_does_not_parse_throws_FieldConversionException()
    {
        var data = Encoding.ASCII.GetBytes("ABCD");
        using var extractor = new FixedWidthBinaryExtractor<TextNumber>(new MemoryStream(data), options: null);

        var ex = await Assert.ThrowsAsync<FieldConversionException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsType<FormatException>(ex.InnerException);
        Assert.Equal(1, ex.LineNumber);
        Assert.Equal(nameof(TextNumber.Code), ex.FieldName);
        Assert.Equal(0L, ex.ByteOffset);
    }



    [Theory]
    [InlineData(typeof(FormatException), true)]
    [InlineData(typeof(OverflowException), true)]
    [InlineData(typeof(ArgumentException), true)]
    [InlineData(typeof(ArgumentOutOfRangeException), true)]
    [InlineData(typeof(InvalidOperationException), false)]
    public void IsCodecFailure_when_exception_type_varies_wraps_only_data_and_value_errors(Type exceptionType, bool expected)
    {
        var ex = (Exception)Activator.CreateInstance(exceptionType)!;

        Assert.Equal(expected, BinaryFieldDescriptor.IsCodecFailure(ex));
    }


    [Fact]
    public async Task Whole_packed_decimal_into_an_integer_property_succeeds()
    {
        var data = new byte[] { 0x00, 0x01, 0x23, 0x4C };   // 0001234 @ Scale 0 = 1234 (exact)
        using var extractor = new FixedWidthBinaryExtractor<WholeToInt>(new MemoryStream(data), options: null);

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal(1234, record.Amount);
    }


    [Fact]
    public async Task Fractional_packed_decimal_into_a_floating_point_property_is_allowed()
    {
        var data = new byte[] { 0x01, 0x23, 0x45, 0x6C };   // 1234.56
        using var extractor = new FixedWidthBinaryExtractor<FractionalToDouble>(new MemoryStream(data), options: null);

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal(1234.56, record.Amount, 2);
    }



    private sealed class CollectingProgress : IProgress<FixedWidthReport>
    {
        public System.Collections.Generic.List<FixedWidthReport> Reports { get; } = new();

        public void Report(FixedWidthReport value) => Reports.Add(value);
    }



    [Fact]
    public void Test_record_members_round_trip()
    {
        // These records are only handed to the extractor's validation (which rejects
        // them before reading a value); this pins the shape those tests rely on.
        var noBinaryFields = new NoBinaryFields { Name = "a" };
        var duplicate = new DuplicateIndex { A = 1, B = 2 };
        var signedBig = new SignedBig { Value = 3 };
        var fractionalToInt = new FractionalToInt { Amount = 4 };

        Assert.Equal("a", noBinaryFields.Name);
        Assert.Equal((1, 2), (duplicate.A, duplicate.B));
        Assert.Equal(3L, signedBig.Value);
        Assert.Equal(4, fractionalToInt.Amount);
    }


    [Fact]
    public void A_stream_that_cannot_be_read_is_rejected_with_its_reason()
    {
        using var writeOnly = new WriteOnlyStream();

        var ex = Assert.Throws<ArgumentException>(() => new FixedWidthBinaryExtractor<Account>(writeOnly, options: null));

        Assert.Equal("stream", ex.ParamName);
        Assert.StartsWith("Stream must be readable.", ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public async Task A_partial_last_record_message_gives_the_bytes_read_and_expected()
    {
        var data = Concat(Record("ACCT0001", 42, Balance1234_56), new byte[] { 0x41, 0x42, 0x43 });
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null);

        var ex = await Assert.ThrowsAsync<EndOfStreamException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal("Unexpected end of stream: a partial record of 3 bytes was read but 17 were expected.", ex.Message);
    }


    [Fact]
    public async Task Cancelling_between_records_stops_the_extraction()
    {
        var data = Concat(Record("ACCT0001", 1, Balance1234_56), Record("ACCT0002", 2, Balance1234_56), Record("ACCT0003", 3, Balance1234_56));
        using var extractor = new FixedWidthBinaryExtractor<Account>(new MemoryStream(data), options: null);
        using var cts = new CancellationTokenSource();
        var read = new System.Collections.Generic.List<string>();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
        {
            await foreach (var account in extractor.ExtractAsync(cts.Token))
            {
                read.Add(account.AccountId);
                cts.Cancel();
            }
        });

        Assert.Equal(new[] { "ACCT0001" }, read);
    }


    [Fact]
    public void Options_accept_the_smallest_valid_values()
    {
        var options = new FixedWidthBinaryExtractorOptions { ReportingInterval = 1, MaximumItemCount = 1, SkipItemCount = 0 };

        Assert.Equal(1, options.ReportingInterval);
        Assert.Equal(1, options.MaximumItemCount);
        Assert.Equal(0, options.SkipItemCount);
    }


    [Fact]
    public void Options_reject_out_of_range_values_with_a_message_that_names_the_limit()
    {
        Assert.StartsWith("ReportingInterval must be 1 or greater.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryExtractorOptions { ReportingInterval = 0 }).Message, StringComparison.Ordinal);
        Assert.StartsWith("MaximumItemCount must be 1 or greater.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryExtractorOptions { MaximumItemCount = 0 }).Message, StringComparison.Ordinal);
        Assert.StartsWith("SkipItemCount cannot be negative.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryExtractorOptions { SkipItemCount = -1 }).Message, StringComparison.Ordinal);
    }
}
