using System;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.IO;
using System.Linq;
using Microsoft.Extensions.Logging;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins the messages, bounds and log text of <see cref="FixedWidthDataReader{TRecord}"/> that the
/// Stryker run in #920 showed no existing test observed.
/// </summary>
public sealed class MutantKillsDataReaderTests
{
    [ExcludeFromCodeCoverage]
    private sealed record Person
    {
        [FixedWidthField(0, 10)]
        public string FirstName { get; set; } = string.Empty;

        [FixedWidthField(1, 3, Alignment = FieldAlignment.Right, Pad = '0')]
        public int Age { get; set; }
    }



    // 10 + 3 = 13 chars/line.
    private static string Line(string first, int age)
        => string.Format(CultureInfo.InvariantCulture, "{0,-10}{1:000}", first, age);



    private static StringReader Src(params string[] lines)
        => new(string.Join("\n", lines));



    // ------------------------------------------------------------------
    // Exception messages
    // ------------------------------------------------------------------

    [Fact]
    public void Reading_after_close_says_the_data_reader_is_closed()
    {
        var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1)));
        reader.Close();

        var ex = Assert.Throws<InvalidOperationException>(() => reader.Read());

        Assert.Equal("The data reader is closed.", ex.Message);
    }



    [Fact]
    public void A_blank_line_names_its_line_number_and_reports_empty_content()
    {
        var options = new FixedWidthDataReaderOptions { BlankLineHandling = BlankLineHandling.ThrowException };
        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1), string.Empty, Line("B", 2)), options);
        Assert.True(reader.Read());

        var ex = Assert.Throws<LineTooShortException>(() => reader.Read());

        Assert.Equal("Blank line encountered at line 2.", ex.Message);
        Assert.Equal(string.Empty, ex.LineContent);
        Assert.Equal(13, ex.ExpectedWidth);
        Assert.Equal(0, ex.ActualWidth);
    }



    [Fact]
    public void A_short_line_states_the_expected_and_actual_widths()
    {
        using var reader = new FixedWidthDataReader<Person>(Src("SHORT"));

        var ex = Assert.Throws<LineTooShortException>(() => reader.Read());

        Assert.Equal("Line 1 is too short. Expected 13 characters but found 5.", ex.Message);
    }



    [Fact]
    public void A_value_that_does_not_convert_names_the_value_type_and_field()
    {
        using var reader = new FixedWidthDataReader<Person>(Src("Alice     abc"));

        var ex = Assert.Throws<FieldConversionException>(() => reader.Read());

        Assert.Equal
        (
            "Line 1: could not convert value 'abc' to type 'Int32' for field 'Age'.",
            ex.Message
        );
    }



    [Fact]
    public void GetOrdinal_for_an_unknown_name_throws_index_out_of_range_naming_the_field()
    {
        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1)));

        var ex = Assert.Throws<IndexOutOfRangeException>(() => reader.GetOrdinal("Missing"));

        Assert.Equal("No field named 'Missing'.", ex.Message);
    }



    [Fact]
    public void GetBytes_and_GetData_explain_they_are_not_supported()
    {
        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1)));

        var bytes = Assert.Throws<NotSupportedException>(() => reader.GetBytes(0, 0, null, 0, 0));
        var data = Assert.Throws<NotSupportedException>(() => reader.GetData(0));

        Assert.Equal("Binary field access is not supported by the fixed-width data reader.", bytes.Message);
        Assert.Equal("Nested data readers are not supported by the fixed-width data reader.", data.Message);
    }



#pragma warning disable CS0618 // the obsolete init accessors still ship and must keep their messages

    [Fact]
    public void The_obsolete_count_setters_explain_why_a_value_is_rejected()
    {
        var skip = Assert.Throws<ArgumentOutOfRangeException>
        (
            () => new FixedWidthDataReader<Person>(Src(Line("A", 1))) { SkipItemCount = -1 }
        );
        var max = Assert.Throws<ArgumentOutOfRangeException>
        (
            () => new FixedWidthDataReader<Person>(Src(Line("A", 1))) { MaximumItemCount = 0 }
        );

        Assert.StartsWith("SkipItemCount cannot be negative.", skip.Message, StringComparison.Ordinal);
        Assert.StartsWith("MaximumItemCount must be at least 1.", max.Message, StringComparison.Ordinal);
    }

#pragma warning restore CS0618



    // ------------------------------------------------------------------
    // GetChars bounds
    // ------------------------------------------------------------------

    [Theory]
    [InlineData(-1)]
    [InlineData(6)]
    public void GetChars_rejects_a_field_offset_outside_the_value(long fieldOffset)
    {
        using var reader = new FixedWidthDataReader<Person>(Src(Line("Alice", 1)));
        Assert.True(reader.Read());

        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => reader.GetChars(0, fieldOffset, new char[8], 0, 1));

        Assert.Equal("fieldoffset", ex.ParamName);
    }



    [Fact]
    public void GetChars_at_the_end_of_the_value_copies_nothing()
    {
        using var reader = new FixedWidthDataReader<Person>(Src(Line("Alice", 1)));
        Assert.True(reader.Read());

        Assert.Equal(0, reader.GetChars(0, 5, new char[8], 0, 4));
    }



    [Theory]
    [InlineData(-1)]
    [InlineData(9)]
    public void GetChars_rejects_a_buffer_offset_outside_the_buffer(int bufferOffset)
    {
        using var reader = new FixedWidthDataReader<Person>(Src(Line("Alice", 1)));
        Assert.True(reader.Read());

        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => reader.GetChars(0, 0, new char[8], bufferOffset, 1));

        Assert.Equal("bufferoffset", ex.ParamName);
    }



    [Fact]
    public void GetChars_at_the_end_of_the_buffer_copies_nothing()
    {
        using var reader = new FixedWidthDataReader<Person>(Src(Line("Alice", 1)));
        Assert.True(reader.Read());

        Assert.Equal(0, reader.GetChars(0, 0, new char[8], 8, 0));
    }



    // ------------------------------------------------------------------
    // Schema and logging
    // ------------------------------------------------------------------

    [Fact]
    public void The_schema_table_is_named_SchemaTable()
    {
        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1)));

        using var table = reader.GetSchemaTable();

        Assert.Equal("SchemaTable", table.TableName);
    }



    [Fact]
    public void The_start_log_line_lists_the_header_skip_and_maximum_settings()
    {
        var logger = new SpyLogger<FixedWidthDataReader<Person>>();
        var options = new FixedWidthDataReaderOptions
        {
            HeaderLineCount = 1,
            SkipItemCount = 2,
            MaximumItemCount = 5,
        };

        using var reader = new FixedWidthDataReader<Person>(Src("HEADER", Line("A", 1)), options, logger);
        reader.Read();

        Assert.Contains
        (
            "FixedWidthDataReader started for Person: HeaderLineCount=1, SkipItemCount=2, MaximumItemCount=5",
            logger.Entries
                .Where(e => e.Level == LogLevel.Information)
                .Select(e => e.Message)
        );
    }
}
