using System;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

public class FixedWidthFieldAttributeTests
{
    [Fact]
    public void Constructor_when_index_is_negative_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthFieldAttribute(-1, 10));
    }



    [Fact]
    public void Constructor_when_length_is_zero_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthFieldAttribute(0, 0));
    }



    [Fact]
    public void Constructor_when_length_is_negative_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthFieldAttribute(0, -1));
    }



    [Fact]
    public void Constructor_when_index_and_length_given_sets_Index_and_Length()
    {
        var attr = new FixedWidthFieldAttribute
        (
            2,
            10
        );

        Assert.Equal
        (
            2,
            attr.Index
        );
        Assert.Equal
        (
            10,
            attr.Length
        );
    }



    [Fact]
    public void Header_Alignment_Pad_Format_TrimValue_have_expected_defaults()
    {
        var attr = new FixedWidthFieldAttribute
        (
            0,
            5
        );

        Assert.Null(attr.Header);
        Assert.Equal
        (
            FieldAlignment.Left,
            attr.Alignment
        );
        Assert.Equal
        (
            ' ',
            attr.Pad
        );
        Assert.Null(attr.Format);
        Assert.True(attr.TrimValue);
    }



    [Fact]
    public void Header_Alignment_Pad_Format_TrimValue_can_be_set()
    {
        var attr = new FixedWidthFieldAttribute
        (
            0,
            5
        )
        {
            Header = "MyHeader",
            Alignment = FieldAlignment.Right,
            Pad = '0',
            Format = "D5",
            TrimValue = false,
        };

        Assert.Equal
        (
            "MyHeader",
            attr.Header
        );
        Assert.Equal
        (
            FieldAlignment.Right,
            attr.Alignment
        );
        Assert.Equal
        (
            '0',
            attr.Pad
        );
        Assert.Equal
        (
            "D5",
            attr.Format
        );
        Assert.False(attr.TrimValue);
    }
}



public class FixedWidthSkipAttributeTests
{
    [Fact]
    public void Constructor_when_index_is_negative_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthSkipAttribute(-1, 5));
    }



    [Fact]
    public void Constructor_when_length_is_zero_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthSkipAttribute(0, 0));
    }



    [Fact]
    public void Constructor_when_length_is_negative_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthSkipAttribute(0, -1));
    }



    [Fact]
    public void Constructor_when_index_and_length_given_sets_Index_and_Length()
    {
        var attr = new FixedWidthSkipAttribute
        (
            1,
            8
        );

        Assert.Equal
        (
            1,
            attr.Index
        );
        Assert.Equal
        (
            8,
            attr.Length
        );
    }



    [Fact]
    public void Message_when_set_returns_the_assigned_value()
    {
        var attr = new FixedWidthSkipAttribute
        (
            0,
            5
        ) { Message = "DOB" };

        Assert.Equal
        (
            "DOB",
            attr.Message
        );
    }
}



public class AttributeGuardMessageTests
{
    [Fact]
    public void FixedWidthFieldAttribute_guards_say_what_is_wrong()
    {
        var index = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthFieldAttribute(-1, 10));
        var length = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthFieldAttribute(0, 0));

        Assert.StartsWith("Index must be zero or greater.", index.Message, StringComparison.Ordinal);
        Assert.StartsWith("Length must be greater than zero. Got 0.", length.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void FixedWidthSkipAttribute_guards_say_what_is_wrong()
    {
        var index = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthSkipAttribute(-1, 5));
        var length = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthSkipAttribute(0, -3));

        Assert.StartsWith("Index must be zero or greater.", index.Message, StringComparison.Ordinal);
        Assert.StartsWith("Length must be greater than zero. Got -3.", length.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void FixedWidthBinaryFieldAttribute_guards_say_what_is_wrong()
    {
        var index = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryFieldAttribute(-1, 4, BinaryFieldType.Binary));
        var length = Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthBinaryFieldAttribute(0, 0, BinaryFieldType.Binary));

        Assert.StartsWith("Index cannot be negative.", index.Message, StringComparison.Ordinal);
        Assert.StartsWith("Byte length must be greater than zero.", length.Message, StringComparison.Ordinal);
    }
}
