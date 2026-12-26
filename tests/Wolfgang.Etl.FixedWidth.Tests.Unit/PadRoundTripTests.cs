using System;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Parsing;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// A file written with a non-space <see cref="FixedWidthFieldAttribute.Pad"/> reads back to
/// the values that were written (#783): a right-aligned zero pad goes after the sign, and
/// reading removes the pad character from the padded side again.
/// </summary>
public class PadRoundTripTests
{
    [ExcludeFromCodeCoverage]
    private sealed class ZeroPadRecord
    {
        [FixedWidthField(0, 5, Alignment = FieldAlignment.Right, Pad = '0')]
        public int Amount { get; set; }
    }



    [ExcludeFromCodeCoverage]
    private sealed class StarPadRecord
    {
        [FixedWidthField(0, 5, Pad = '*')]
        public string Code { get; set; } = string.Empty;



        [FixedWidthField(1, 5, Alignment = FieldAlignment.Right, Pad = '*')]
        public string Tag { get; set; } = string.Empty;
    }



    private static string Write<T>(T record)
    {
        using var writer = new StringWriter();
        FixedWidthLineParser.WriteRecord
        (
            writer,
            record,
            FieldMap.GetResult<T>(),
            FixedWidthConverter.ConvertToString,
            fieldDelimiter: null
        );
        return writer.ToString();
    }



    private static T Read<T>(string line) => FixedWidthLineParser.ParseLine<T>(line, 1, FieldMap.GetResult<T>());



    [Theory]
    [InlineData(-42, "-0042")]
    [InlineData(42, "00042")]
    [InlineData(0, "00000")]
    [InlineData(-1234, "-1234")]
    public void A_right_aligned_zero_padded_int_is_written_sign_first_and_reads_back(int amount, string expected)
    {
        var line = Write(new ZeroPadRecord { Amount = amount });

        Assert.Equal(expected, line);
        Assert.Equal(amount, Read<ZeroPadRecord>(line).Amount);
    }



    [Fact]
    public void A_star_padded_string_reads_back_without_its_pad_on_either_side()
    {
        var line = Write(new StarPadRecord { Code = "abc", Tag = "xy" });

        Assert.Equal("abc*****xy", line);

        var read = Read<StarPadRecord>(line);
        Assert.Equal("abc", read.Code);
        Assert.Equal("xy", read.Tag);
    }



    [Fact]
    public void A_field_made_only_of_a_non_digit_pad_reads_as_an_empty_string()
    {
        var read = Read<StarPadRecord>("**********");

        Assert.Equal(string.Empty, read.Code);
        Assert.Equal(string.Empty, read.Tag);
    }



    [Theory]
    [InlineData(FieldAlignment.Right)]
    [InlineData(FieldAlignment.Left)]
    public void A_field_made_only_of_a_digit_pad_keeps_one_digit(FieldAlignment alignment)
    {
        var attribute = new FixedWidthFieldAttribute(0, 5) { Alignment = alignment, Pad = '0' };

        Assert.Equal("0", "00000".AsMemory().TrimField(attribute).ToString());
    }


    [Fact]
    public void A_field_made_only_of_a_non_digit_pad_reads_as_empty()
    {
        var attribute = new FixedWidthFieldAttribute(0, 5) { Alignment = FieldAlignment.Right, Pad = '*' };

        Assert.Equal(string.Empty, "*****".AsMemory().TrimField(attribute).ToString());
    }
}
