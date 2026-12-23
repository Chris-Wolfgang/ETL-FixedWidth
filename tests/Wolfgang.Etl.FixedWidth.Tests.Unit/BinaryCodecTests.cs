using System;
using System.Globalization;
using Wolfgang.Etl.FixedWidth.Binary;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Covers the COBOL binary-field decoders (#21): <see cref="PackedDecimal"/> (COMP-3) and
/// <see cref="BinaryInteger"/> (COMP).
/// </summary>
public sealed class BinaryCodecTests
{
    private static byte[] Hex(string hex)
    {
        var bytes = new byte[hex.Length / 2];
        for (var i = 0; i < bytes.Length; i++)
        {
            bytes[i] = byte.Parse(hex.Substring(i * 2, 2), NumberStyles.HexNumber, CultureInfo.InvariantCulture);
        }

        return bytes;
    }


    // -------------------- COMP-3 packed decimal --------------------

    [Theory]
    [InlineData("123C", 0, "123")]     // positive sign nibble C
    [InlineData("123F", 0, "123")]     // unsigned nibble F -> positive
    [InlineData("123D", 0, "-123")]    // negative sign nibble D
    [InlineData("123B", 0, "-123")]    // negative sign nibble B
    [InlineData("123A", 0, "123")]     // 0xA is the lowest sign nibble, and positive
    [InlineData("123E", 0, "123")]     // positive sign nibble E
    [InlineData("0123456C", 2, "1234.56")]   // PIC S9(5)V99, 4 bytes, scale 2
    [InlineData("0C", 0, "0")]
    [InlineData("5C", 0, "5")]          // single byte: one digit + sign
    [InlineData("5D", 0, "-5")]
    [InlineData("00000C", 3, "0.000")]
    [InlineData("9999999C", 0, "9999999")]   // 4 bytes -> 7 digits
    public void PackedDecimal_decodes_value_sign_and_scale(string hex, int scale, string expected)
    {
        _ = hex ?? throw new ArgumentNullException(nameof(hex));

        var actual = PackedDecimal.Decode(Hex(hex), scale);

        Assert.Equal(decimal.Parse(expected, CultureInfo.InvariantCulture), actual);
    }


    [Fact]
    public void PackedDecimalDecode_when_value_exceeds_long_range_decodes_it()
    {
        // 10 bytes -> 19 digits: 1234567890123456789 (fits in decimal, exceeds int)
        var actual = PackedDecimal.Decode(Hex("1234567890123456789C"), 0);

        Assert.Equal(1234567890123456789m, actual);
    }


    [Fact]
    public void PackedDecimal_when_input_is_empty_or_scale_is_negative_or_a_nibble_is_invalid_throws()
    {
        Assert.Throws<ArgumentException>(() => PackedDecimal.Decode(ReadOnlySpan<byte>.Empty));
        Assert.Throws<ArgumentOutOfRangeException>(() => PackedDecimal.Decode(Hex("123C"), -1));
        Assert.Throws<FormatException>(() => PackedDecimal.Decode(Hex("A23C")));   // high nibble A is not a digit
        Assert.Throws<FormatException>(() => PackedDecimal.Decode(Hex("1A3C")));   // low nibble A is not a digit
    }


    [Theory]
    [InlineData("1230")]   // sign nibble 0x0 is a digit, not a sign
    [InlineData("1239")]   // sign nibble 0x9
    [InlineData("0005")]
    public void PackedDecimalDecode_when_the_sign_nibble_is_a_digit_throws(string hex)
    {
        _ = hex ?? throw new ArgumentNullException(nameof(hex));

        Assert.Throws<FormatException>(() => PackedDecimal.Decode(Hex(hex), 0));
    }



    [Theory]
    [InlineData("-0.0", "00-00-0C")]
    [InlineData("-0.000", "00-00-0C")]   // zero fraction digits beyond the scale are allowed
    [InlineData("-0.01", "00-00-1D")]    // non-zero magnitude keeps its sign
    public void PackedDecimalEncode_never_writes_negative_zero(string value, string expectedHex)
    {
        _ = value ?? throw new ArgumentNullException(nameof(value));

        var buffer = new byte[3];
        PackedDecimal.Encode(decimal.Parse(value, CultureInfo.InvariantCulture), 2, buffer);

        Assert.Equal(expectedHex, BitConverter.ToString(buffer));
    }



    // -------------------- COMP big-endian integer --------------------

    [Theory]
    [InlineData("7B", true, 123L)]
    [InlineData("85", true, -123L)]                 // 1-byte two's complement
    [InlineData("007B", true, 123L)]
    [InlineData("FF85", true, -123L)]               // 2-byte two's complement
    [InlineData("0100", true, 256L)]                // big-endian order
    [InlineData("FF85", false, 65413L)]             // unsigned magnitude
    [InlineData("0000007B", true, 123L)]
    [InlineData("FFFFFF85", true, -123L)]           // 4-byte two's complement
    [InlineData("FFFFFFFFFFFFFF85", true, -123L)]   // 8-byte two's complement
    [InlineData("0000000000000100", true, 256L)]
    public void BinaryInteger_decodes_big_endian_two_complement(string hex, bool signed, long expected)
    {
        _ = hex ?? throw new ArgumentNullException(nameof(hex));

        Assert.Equal(expected, BinaryInteger.Decode(Hex(hex), signed));
    }


    [Fact]
    public void BinaryInteger_rejects_empty_and_oversized()
    {
        Assert.Throws<ArgumentException>(() => BinaryInteger.Decode(ReadOnlySpan<byte>.Empty));
        Assert.Throws<ArgumentException>(() => BinaryInteger.Decode(new byte[9]));
    }


    // -------------------- COMP unsigned (full 0..2^64-1 range) --------------------

    [Theory]
    [InlineData("FFFFFFFFFFFFFFFF", 18446744073709551615UL)]   // ulong.MaxValue — 8 bytes, high bit set
    [InlineData("8000000000000000", 9223372036854775808UL)]    // 2^63 exactly (one past long.MaxValue)
    [InlineData("00000000000000FF", 255UL)]
    [InlineData("0100", 256UL)]                                  // big-endian
    public void BinaryInteger_DecodeUnsigned_reads_the_full_ulong_range(string hex, ulong expected)
    {
        _ = hex ?? throw new ArgumentNullException(nameof(hex));

        Assert.Equal(expected, BinaryInteger.DecodeUnsigned(Hex(hex)));
    }


    [Theory]
    [InlineData(18446744073709551615UL, 8)]   // ulong.MaxValue
    [InlineData(9223372036854775808UL, 8)]    // 2^63
    [InlineData(65413UL, 2)]
    [InlineData(255UL, 1)]
    public void BinaryInteger_EncodeUnsigned_round_trips(ulong value, int byteLength)
    {
        var buffer = new byte[byteLength];
        BinaryInteger.EncodeUnsigned(value, buffer);

        Assert.Equal(value, BinaryInteger.DecodeUnsigned(buffer));
    }


    [Fact]
    public void BinaryInteger_EncodeUnsigned_overflows_when_too_wide_for_the_field()
    {
        Assert.Throws<OverflowException>(() => BinaryInteger.EncodeUnsigned(256, new byte[1]));   // max 255
        Assert.Throws<ArgumentException>(() => BinaryInteger.EncodeUnsigned(1, new byte[9]));
    }


    // -------------------- encode round-trips --------------------

    [Theory]
    [InlineData("1234.56", 2, 4)]
    [InlineData("-0.05", 2, 5)]
    [InlineData("0", 0, 1)]
    [InlineData("9999999", 0, 4)]
    [InlineData("-123", 0, 2)]
    [InlineData("1234.560", 2, 4)]   // trailing zero beyond the scale is not a lost digit
    public void PackedDecimal_encode_round_trips(string value, int scale, int byteLength)
    {
        var v = decimal.Parse(value, CultureInfo.InvariantCulture);
        var expected = Math.Truncate(Math.Abs(v) * Pow10(scale)) / Pow10(scale) * Math.Sign(v == 0 ? 1 : v);

        var buffer = new byte[byteLength];
        PackedDecimal.Encode(v, scale, buffer);

        Assert.Equal(expected, PackedDecimal.Decode(buffer, scale));
    }


    [Theory]
    [InlineData("1234.567", 2)]
    [InlineData("0.004", 2)]
    [InlineData("-0.004", 2)]
    [InlineData("0.5", 0)]
    public void PackedDecimalEncode_when_the_value_has_more_decimal_places_than_Scale_throws_OverflowException(string value, int scale)
    {
        _ = value ?? throw new ArgumentNullException(nameof(value));

        var ex = Assert.Throws<OverflowException>
        (
            () => PackedDecimal.Encode(decimal.Parse(value, CultureInfo.InvariantCulture), scale, new byte[4])
        );

        Assert.Contains($"'{value}'", ex.Message, StringComparison.Ordinal);
        Assert.Contains($"Scale of {scale}", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void PackedDecimal_encode_overflows_when_too_many_digits()
    {
        Assert.Throws<OverflowException>(() => PackedDecimal.Encode(12345m, 0, new byte[2]));   // 2 bytes -> 3 digits max
    }


    [Theory]
    [InlineData(123L, true, 2)]
    [InlineData(-123L, true, 2)]
    [InlineData(256L, true, 4)]
    [InlineData(65413L, false, 4)]
    [InlineData(-1L, true, 8)]
    [InlineData(127L, true, 1)]      // max signed, 1 byte
    [InlineData(-128L, true, 1)]     // min signed, 1 byte
    [InlineData(255L, false, 1)]     // max unsigned, 1 byte
    [InlineData(0L, false, 1)]       // min unsigned
    [InlineData(32767L, true, 2)]
    [InlineData(-32768L, true, 2)]
    public void BinaryInteger_encode_round_trips(long value, bool signed, int byteLength)
    {
        var buffer = new byte[byteLength];
        BinaryInteger.Encode(value, signed, buffer);

        Assert.Equal(value, BinaryInteger.Decode(buffer, signed));
    }


    [Fact]
    public void BinaryInteger_encode_overflows_when_out_of_range()
    {
        Assert.Throws<OverflowException>(() => BinaryInteger.Encode(300, signed: true, new byte[1]));   // max 127
        Assert.Throws<OverflowException>(() => BinaryInteger.Encode(-1, signed: false, new byte[2]));   // unsigned
    }


    [Fact]
    public void Encode_rejects_bad_destinations_and_scale()
    {
        Assert.Throws<ArgumentException>(() => PackedDecimal.Encode(1m, 0, Array.Empty<byte>()));
        Assert.Throws<ArgumentOutOfRangeException>(() => PackedDecimal.Encode(1m, -1, new byte[4]));
        Assert.Throws<ArgumentException>(() => BinaryInteger.Encode(1, signed: true, Array.Empty<byte>()));
        Assert.Throws<ArgumentException>(() => BinaryInteger.Encode(1, signed: true, new byte[9]));
    }

    // -------------------- range boundaries (mutation-hardening) --------------------

    [Fact]
    public void BinaryInteger_encode_8_byte_extremes_round_trip()
    {
        foreach (var value in new[] { long.MaxValue, long.MinValue, 0L, -1L })
        {
            var buffer = new byte[8];
            BinaryInteger.Encode(value, signed: true, buffer);
            Assert.Equal(value, BinaryInteger.Decode(buffer, signed: true));
        }
    }


    [Theory]
    [InlineData(128L, true, 1)]      // one past signed max
    [InlineData(-129L, true, 1)]     // one past signed min
    [InlineData(256L, false, 1)]     // one past unsigned max
    [InlineData(-1L, false, 1)]      // negative into unsigned
    public void BinaryInteger_encode_just_out_of_range_throws(long value, bool signed, int byteLength)
        => Assert.Throws<OverflowException>(() => BinaryInteger.Encode(value, signed, new byte[byteLength]));


    [Fact]
    public void An_8_byte_unsigned_field_takes_any_non_negative_long_and_rejects_a_negative_one()
    {
        foreach (var value in new[] { 0L, 5L, long.MaxValue })
        {
            var buffer = new byte[8];
            BinaryInteger.Encode(value, signed: false, buffer);

            Assert.Equal((ulong)value, BinaryInteger.DecodeUnsigned(buffer));
        }
        Assert.Throws<OverflowException>(() => BinaryInteger.Encode(-1L, signed: false, new byte[8]));
    }


    [Theory]
    [InlineData(true, "2-byte signed")]
    [InlineData(false, "2-byte unsigned")]
    public void The_overflow_message_names_the_field_width_and_signedness(bool signed, string expected)
    {
        var ex = Assert.Throws<OverflowException>(() => BinaryInteger.Encode(70000L, signed, new byte[2]));

        Assert.Contains(expected, ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public void PackedDecimalEncode_when_buffer_holds_stale_bytes_clears_them()
    {
        var buffer = new byte[] { 0xFF, 0xFF, 0xFF };   // pre-dirtied
        PackedDecimal.Encode(123m, 0, buffer);          // 3 bytes -> 5 digits "00123", sign C

        Assert.Equal(new byte[] { 0x00, 0x12, 0x3C }, buffer);
    }


    [Fact]
    public void PackedDecimalEncode_when_value_is_signed_sets_the_correct_sign_nibble()
    {
        var pos = new byte[1];
        PackedDecimal.Encode(0m, 0, pos);
        Assert.Equal(new byte[] { 0x0C }, pos);     // zero is positive (sign C), not D

        var neg = new byte[2];
        PackedDecimal.Encode(-12m, 0, neg);
        Assert.Equal(new byte[] { 0x01, 0x2D }, neg);   // 3 digits "012", sign D
    }

    private static decimal Pow10(int scale)
    {
        decimal r = 1m;
        for (var i = 0; i < scale; i++)
        {
            r *= 10m;
        }

        return r;
    }
}
