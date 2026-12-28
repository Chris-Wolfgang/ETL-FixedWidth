using System;
using Wolfgang.Etl.FixedWidth.Binary;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins the exact error messages of the COMP-3 (<see cref="PackedDecimal"/>) and COMP
/// (<see cref="BinaryInteger"/>) codecs, which surviving string mutants showed were not asserted (#920).
/// </summary>
public sealed class MutantKillsBinaryCodecTests
{
    [Fact]
    public void Decoding_an_empty_packed_decimal_says_a_byte_is_needed_and_names_bytes()
    {
        var ex = Assert.Throws<ArgumentException>(() => PackedDecimal.Decode(Array.Empty<byte>()));

        Assert.Equal("bytes", ex.ParamName);
        Assert.StartsWith
        (
            "A packed-decimal field needs at least one byte.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void Decoding_a_packed_decimal_with_a_negative_scale_says_scale_cannot_be_negative()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => PackedDecimal.Decode(new byte[] { 0x1C }, -1));

        Assert.Equal("scale", ex.ParamName);
        Assert.StartsWith
        (
            "Scale cannot be negative.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void An_invalid_high_digit_nibble_is_reported_with_its_value_and_byte()
    {
        var ex = Assert.Throws<FormatException>(() => PackedDecimal.Decode(new byte[] { 0x12, 0xB3, 0x4C }));

        Assert.Equal
        (
            "Invalid packed-decimal digit nibble 0xB at byte 1.",
            ex.Message
        );
    }



    [Fact]
    public void An_invalid_low_digit_nibble_is_reported_with_its_value_and_byte()
    {
        var ex = Assert.Throws<FormatException>(() => PackedDecimal.Decode(new byte[] { 0x1E, 0x2C }));

        Assert.Equal
        (
            "Invalid packed-decimal digit nibble 0xE at byte 0.",
            ex.Message
        );
    }



    [Fact]
    public void An_invalid_sign_nibble_is_reported_with_its_value_and_byte()
    {
        var ex = Assert.Throws<FormatException>(() => PackedDecimal.Decode(new byte[] { 0x12, 0x35 }));

        Assert.Equal
        (
            "Invalid packed-decimal sign nibble 0x5 at byte 1.",
            ex.Message
        );
    }



    [Fact]
    public void A_packed_decimal_decodes_every_digit_nibble_in_order()
    {
        Assert.Equal
        (
            -12345.678m,
            PackedDecimal.Decode(new byte[] { 0x01, 0x23, 0x45, 0x67, 0x8D }, 3)
        );
    }



    [Fact]
    public void Encoding_into_an_empty_packed_decimal_destination_says_a_byte_is_needed_and_names_destination()
    {
        var ex = Assert.Throws<ArgumentException>(() => PackedDecimal.Encode(1m, 0, Span<byte>.Empty));

        Assert.Equal("destination", ex.ParamName);
        Assert.StartsWith
        (
            "A packed-decimal field needs at least one byte.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void Encoding_a_packed_decimal_with_a_negative_scale_says_scale_cannot_be_negative()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => PackedDecimal.Encode(1m, -1, new byte[2]));

        Assert.Equal("scale", ex.ParamName);
        Assert.StartsWith
        (
            "Scale cannot be negative.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void Encoding_a_value_with_too_many_decimal_places_tells_the_caller_to_round_it()
    {
        var ex = Assert.Throws<OverflowException>(() => PackedDecimal.Encode(1.234m, 2, new byte[3]));

        Assert.Equal
        (
            "Value '1.234' has more decimal places than the packed-decimal field's Scale of 2; round the value before loading it.",
            ex.Message
        );
    }



    [Fact]
    public void Encoding_a_value_too_wide_for_the_field_reports_the_digits_needed_and_held()
    {
        var ex = Assert.Throws<OverflowException>(() => PackedDecimal.Encode(12345m, 0, new byte[2]));

        Assert.Equal
        (
            "Value '12345' needs 5 digits but the 2-byte packed-decimal field holds only 3.",
            ex.Message
        );
    }



    [Fact]
    public void Decoding_an_empty_binary_integer_says_it_must_be_one_to_eight_bytes_and_names_bytes()
    {
        var ex = Assert.Throws<ArgumentException>(() => BinaryInteger.DecodeUnsigned(Array.Empty<byte>()));

        Assert.Equal("bytes", ex.ParamName);
        Assert.StartsWith
        (
            "A binary integer field must be 1\u20138 bytes.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void Encoding_a_signed_binary_integer_into_nine_bytes_says_it_must_be_one_to_eight_bytes()
    {
        var ex = Assert.Throws<ArgumentException>(() => BinaryInteger.Encode(1, signed: true, new byte[9]));

        Assert.Equal("destination", ex.ParamName);
        Assert.StartsWith
        (
            "A binary integer field must be 1\u20138 bytes.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void Encoding_an_unsigned_binary_integer_into_nine_bytes_says_it_must_be_one_to_eight_bytes()
    {
        var ex = Assert.Throws<ArgumentException>(() => BinaryInteger.EncodeUnsigned(1, new byte[9]));

        Assert.Equal("destination", ex.ParamName);
        Assert.StartsWith
        (
            "A binary integer field must be 1\u20138 bytes.",
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void Encoding_an_unsigned_value_too_large_for_the_field_reports_the_value_and_width()
    {
        var ex = Assert.Throws<OverflowException>(() => BinaryInteger.EncodeUnsigned(256, new byte[1]));

        Assert.Equal
        (
            "Value 256 does not fit in a 1-byte unsigned binary field.",
            ex.Message
        );
    }
}
