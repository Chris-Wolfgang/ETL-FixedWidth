using System;
using System.Diagnostics.CodeAnalysis;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Wolfgang.Etl.FixedWidth.Parsing;
using Wolfgang.Etl.FixedWidth.Tests.Unit.Globalization;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

public class FixedWidthLineParserTests
{
    // ------------------------------------------------------------------
    // Test POCOs
    // ------------------------------------------------------------------

    private class SimpleRecord
    {
        [FixedWidthField(0, 10)]
        public string FirstName { get; set; } = string.Empty;



        [FixedWidthField(1, 10)]
        public string LastName { get; set; } = string.Empty;



        [FixedWidthField(2, 5, Alignment = FieldAlignment.Right, Pad = '0')]
        public int Age { get; set; }
    }



    private class DateRecord
    {
        [FixedWidthField(0, 8, Format = "yyyyMMdd")]
        public DateTime BirthDate { get; set; }
    }



    private class NullableRecord
    {
        [FixedWidthField(0, 10)]
        public string Name { get; set; } = string.Empty;



        [FixedWidthField(1, 5)]
        public int? OptionalValue { get; set; }
    }



    private class TrimRecord
    {
        [FixedWidthField(0, 10, TrimValue = false)]
        public string? RawValue { get; set; }



        [FixedWidthField(1, 10, TrimValue = true)]
        public string? TrimmedValue { get; set; }
    }



    // ------------------------------------------------------------------
    // ParseLine — happy path
    // ------------------------------------------------------------------

    [Fact]
    public void ParseLine_with_a_valid_line_populates_all_fields()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var line = "John      Smith     00042";

        var result = FixedWidthLineParser.ParseLine<SimpleRecord>
        (
            line,
            1,
            fieldMap
        );

        Assert.Equal
        (
            "John",
            result.FirstName
        );
        Assert.Equal
        (
            "Smith",
            result.LastName
        );
        Assert.Equal
        (
            42,
            result.Age
        );
    }



    [Fact]
    public void ParseLine_when_TrimValue_is_true_trims_field_values()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var line = "John      Smith     00042";

        var result = FixedWidthLineParser.ParseLine<SimpleRecord>
        (
            line,
            1,
            fieldMap
        );

        Assert.Equal
        (
            "John",
            result.FirstName
        ); // not "John      "
        Assert.Equal
        (
            "Smith",
            result.LastName
        ); // not "Smith     "
    }



    [Fact]
    public void ParseLine_when_TrimValue_is_false_preserves_whitespace_in_field_values()
    {
        var fieldMap = FieldMap.GetResult<TrimRecord>();
        var line = "  spaces    trimmed   ";

        var result = FixedWidthLineParser.ParseLine<TrimRecord>
        (
            line,
            1,
            fieldMap
        );

        Assert.Equal
        (
            "  spaces  ",
            result.RawValue
        );
        Assert.Equal
        (
            "trimmed",
            result.TrimmedValue
        );
    }



    [Fact]
    public void ParseLine_when_field_has_a_Format_string_parses_date_correctly()
    {
        var fieldMap = FieldMap.GetResult<DateRecord>();
        var line = "19900115";

        var result = FixedWidthLineParser.ParseLine<DateRecord>
        (
            line,
            1,
            fieldMap
        );

        Assert.Equal
        (
            new DateTime
            (
                1990,
                1,
                15
            ),
            result.BirthDate
        );
    }



    [Fact]
    public void ParseLine_when_nullable_field_is_empty_returns_null()
    {
        var fieldMap = FieldMap.GetResult<NullableRecord>();
        var line = "Jane           ";

        var result = FixedWidthLineParser.ParseLine<NullableRecord>
        (
            line,
            1,
            fieldMap
        );

        Assert.Null(result.OptionalValue);
    }



    [Fact]
    public void ParseLine_when_nullable_field_has_a_value_parses_correctly()
    {
        var fieldMap = FieldMap.GetResult<NullableRecord>();
        var line = "Jane      00099";

        var result = FixedWidthLineParser.ParseLine<NullableRecord>
        (
            line,
            1,
            fieldMap
        );

        Assert.Equal
        (
            99,
            result.OptionalValue
        );
    }



    // ------------------------------------------------------------------
    // ParseLine — error cases
    // ------------------------------------------------------------------

    [Fact]
    public void ParseLine_when_line_is_too_short_throws_LineTooShortException()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var line = "Jo"; // Way too short

        var ex = Assert.Throws<LineTooShortException>( () => FixedWidthLineParser.ParseLine<SimpleRecord>(line, 5, fieldMap));

        Assert.Equal
        (
            5,
            ex.LineNumber
        );
        Assert.Equal
        (
            line,
            ex.LineContent
        );
        Assert.Equal
        (
            25,
            ex.ExpectedWidth
        ); // 10 + 10 + 5
        Assert.Equal
        (
            line.Length,
            ex.ActualWidth
        );
    }



    [Fact]
    public void ParseLine_when_a_field_value_cannot_be_converted_throws_FieldConversionException()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        const string line = "John      Smith     NOTANUMBER"; // Age field is not a number

        var ex = Assert.Throws<FieldConversionException>( () => FixedWidthLineParser.ParseLine<SimpleRecord>(line, 3, fieldMap));

        Assert.Equal
        (
            3,
            ex.LineNumber
        );
        Assert.Equal
        (
            line,
            ex.LineContent
        );
        Assert.Equal
        (
            "Age",
            ex.FieldName
        );
        Assert.Equal
        (
            typeof(int),
            ex.ExpectedType
        );
        Assert.Equal
        (
            "NOTAN",
            ex.RawValue
        ); // Age field is length 5, starts at 20 → "NOTAN"
        Assert.NotNull(ex.InnerException);
    }



    // ------------------------------------------------------------------
    // WriteRecord — direct TextWriter output
    // ------------------------------------------------------------------

    [Fact]
    public void WriteRecord_when_called_writes_formatted_record_to_writer()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var record = new SimpleRecord { FirstName = "Alice", LastName = "Jones", Age = 30 };
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteRecord(writer, record, fieldMap, FixedWidthConverter.Strict, fieldDelimiter: null);

        Assert.Equal
        (
            "Alice     Jones     00030",
            writer.ToString()
        );
    }



    [Fact]
    public void WriteRecord_when_field_delimiter_is_set_inserts_delimiter_between_fields()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var record = new SimpleRecord { FirstName = "Alice", LastName = "Jones", Age = 30 };
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteRecord(writer, record, fieldMap, FixedWidthConverter.Strict, fieldDelimiter: "|");

        Assert.Contains("|", writer.ToString());
    }



    // ------------------------------------------------------------------
    // WriteHeader — direct TextWriter output
    // ------------------------------------------------------------------

    [Fact]
    public void WriteHeader_when_called_writes_header_labels_to_writer()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteHeader(writer, fieldMap, FixedWidthConverter.StrictHeader, fieldDelimiter: null);

        var header = writer.ToString();
        Assert.Contains("FirstName", header);
        Assert.Contains("LastName", header);
        Assert.Contains("Age", header);
    }



    // ------------------------------------------------------------------
    // WriteSeparator — direct TextWriter output
    // ------------------------------------------------------------------

    [Fact]
    public void WriteSeparator_when_called_writes_separator_chars_to_writer()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteSeparator(writer, fieldMap, '-', fieldDelimiter: null);

        Assert.Equal
        (
            "-------------------------",
            writer.ToString()
        );
    }



    [Fact]
    public void WriteRecord_when_custom_converter_returns_string_longer_than_field_width_throws_FieldOverflowException()
    {
        // Covers the safety-net throw inside WriteFieldSegment — fires when a
        // custom value converter bypasses length validation and returns an
        // overlong string on the direct-write path.
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var record = new SimpleRecord { FirstName = "John", LastName = "Smith", Age = 1 };
        var writer = new System.IO.StringWriter();

        Func<object, FieldContext, string> badConverter = (_, _) => "This string is far too long";

        var ex = Assert.Throws<FieldOverflowException>
        (
            () => FixedWidthLineParser.WriteRecord(writer, record, fieldMap, badConverter, fieldDelimiter: null)
        );

        Assert.Equal
        (
            "FirstName",
            ex.PropertyName
        );
        Assert.Equal
        (
            10,
            ex.FieldLength
        );
        Assert.True(ex.ActualLength > 10);
    }



    [Fact]
    public void WriteHeader_when_custom_header_converter_returns_string_longer_than_field_width_throws_FieldOverflowException()
    {
        // Covers the overflow throw inside WriteHeaderSegmentTo — fires when a
        // custom header converter returns an overlong label on the direct-write path.
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var writer = new System.IO.StringWriter();

        Func<string, FieldContext, string> badConverter = (_, _) => "This header is way too long for the field";

        var ex = Assert.Throws<FieldOverflowException>
        (
            () => FixedWidthLineParser.WriteHeader(writer, fieldMap, badConverter, fieldDelimiter: null)
        );

        Assert.Equal
        (
            "FirstName",
            ex.PropertyName
        );
        Assert.Equal
        (
            10,
            ex.FieldLength
        );
        Assert.True(ex.ActualLength > 10);
    }



    private class WideFieldRecord
    {
        // Exceeds the (currently 256-char) stackalloc threshold in
        // WriteFieldSegment so the pooled-buffer / per-WritePadding fallback
        // path is exercised. 1024 leaves comfortable headroom; if the
        // stackalloc limit is ever raised above 1024, this width must grow too.
        [FixedWidthField(0, 1024)]
        public string Wide { get; set; } = string.Empty;
    }



    /// <summary>
    /// Minimal <see cref="System.IO.TextWriter"/> that counts Write* invocations
    /// while delegating to an inner writer. Used to distinguish the
    /// single-call stackalloc path of <c>WriteFieldSegment</c> from its
    /// multi-call fallback (one Write for the value + one or more for padding).
    /// </summary>
    private sealed class CountingTextWriter : System.IO.TextWriter
    {
        private readonly System.IO.TextWriter _inner = new System.IO.StringWriter();

        public int WriteCallCount { get; private set; }

        public override System.Text.Encoding Encoding => _inner.Encoding;

        public override string ToString() => _inner.ToString()!;

        public override void Write(char value)
        {
            WriteCallCount++;
            _inner.Write(value);
        }

        public override void Write(string? value)
        {
            WriteCallCount++;
            _inner.Write(value);
        }

        public override void Write(char[] buffer, int index, int count)
        {
            WriteCallCount++;
            _inner.Write(buffer, index, count);
        }

#if NET6_0_OR_GREATER
        public override void Write(ReadOnlySpan<char> buffer)
        {
            WriteCallCount++;
            _inner.Write(buffer);
        }
#endif
    }



    [Fact]
    public void CountingTextWriter_counts_every_write_overload_and_keeps_the_text()
    {
        // The WriteFieldSegment tests above only reach the overloads their code path
        // calls; this pins the remaining ones of the counting double.
        var writer = new CountingTextWriter();

        writer.Write('a');
        writer.Write("bc");
        writer.Write(new[] { 'd', 'e' }, 0, 2);

#if NET6_0_OR_GREATER
        // Not every net6.0+ build of the library writes through the span overload,
        // so call it here to keep the double fully covered on every framework.
        writer.Write("f".AsSpan());

        Assert.Equal(4, writer.WriteCallCount);
        Assert.Equal("abcdef", writer.ToString());
#else
        Assert.Equal(3, writer.WriteCallCount);
        Assert.Equal("abcde", writer.ToString());
#endif
        Assert.NotNull(writer.Encoding);
    }



    [Fact]
    public void WriteRecord_when_field_width_exceeds_stackalloc_threshold_uses_writepadding_fallback_left_aligned()
    {
        // Covers the non-stackalloc branch of WriteFieldSegment: when attr.Length
        // is greater than the stackalloc cap, the writer falls back to a direct
        // value Write + WritePadding writes. The counting writer asserts the
        // fallback branch executed (>=2 Write calls vs the single Write of the
        // stackalloc path). The 1024 field width is well above the current
        // 256-char threshold; if that threshold ever moves above 1024, the
        // record's FixedWidthField length must be raised to keep this assertion
        // meaningful.
        var fieldMap = FieldMap.GetResult<WideFieldRecord>();
        var record = new WideFieldRecord { Wide = "value" };
        var writer = new CountingTextWriter();

        FixedWidthLineParser.WriteRecord(writer, record, fieldMap, FixedWidthConverter.Strict, fieldDelimiter: null);

        var output = writer.ToString();
        Assert.Equal(1024, output.Length);
        Assert.StartsWith("value", output);
        Assert.Equal(new string(' ', 1019), output.Substring(5));
        Assert.True
        (
            writer.WriteCallCount >= 2,
            $"Expected fallback path (>=2 Write calls); observed {writer.WriteCallCount}."
        );
    }



    private class WideRightAlignedRecord
    {
        // See WideFieldRecord for the rationale on the 1024 width.
        [FixedWidthField(0, 1024, Alignment = FieldAlignment.Right, Pad = '0')]
        public string Wide { get; set; } = string.Empty;
    }



    [Fact]
    public void WriteRecord_when_field_width_exceeds_stackalloc_threshold_uses_writepadding_fallback_right_aligned()
    {
        // Right-aligned companion to the left-aligned variant. WritePadding fires
        // before the value is written; the counting writer asserts the fallback
        // branch executed (>=2 Write calls). Same threshold caveat as the
        // left-aligned test — keep the field width above the stackalloc cap.
        var fieldMap = FieldMap.GetResult<WideRightAlignedRecord>();
        var record = new WideRightAlignedRecord { Wide = "42" };
        var writer = new CountingTextWriter();

        FixedWidthLineParser.WriteRecord(writer, record, fieldMap, FixedWidthConverter.Strict, fieldDelimiter: null);

        var output = writer.ToString();
        Assert.Equal(1024, output.Length);
        Assert.EndsWith("42", output);
        Assert.Equal(new string('0', 1022), output.Substring(0, 1022));
        Assert.True
        (
            writer.WriteCallCount >= 2,
            $"Expected fallback path (>=2 Write calls); observed {writer.WriteCallCount}."
        );
    }



    [Fact]
    public void WriteSeparator_when_field_delimiter_is_set_inserts_delimiter_between_separators()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteSeparator(writer, fieldMap, '-', fieldDelimiter: "|");

        Assert.Contains("|", writer.ToString());
    }



    // ------------------------------------------------------------------
    // WriteRecord with skip columns — gap and trailing delimiters
    // ------------------------------------------------------------------

    [Fact]
    public void WriteRecord_when_skip_columns_present_pads_gaps_with_spaces()
    {
        var fieldMap = FieldMap.GetResult<WriteSkipRecord>();
        var record = new WriteSkipRecord { Name = "Test", Value = 1 };
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteRecord(writer, record, fieldMap, FixedWidthConverter.Strict, fieldDelimiter: null);

        Assert.Equal
        (
            fieldMap.ExpectedLineWidth,
            writer.ToString().Length
        );
    }



    [Fact]
    public void WriteRecord_when_skip_columns_and_delimiter_present_emits_gap_delimiters()
    {
        var fieldMap = FieldMap.GetResult<WriteSkipRecord>();
        var record = new WriteSkipRecord { Name = "Test", Value = 1 };
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteRecord(writer, record, fieldMap, FixedWidthConverter.Strict, fieldDelimiter: "|");

        var output = writer.ToString();
        var delimiterCount = output.Split('|').Length - 1;
        var expectedDelimiters = Math.Max(0, fieldMap.TotalColumnCount - 1);
        Assert.Equal(expectedDelimiters, delimiterCount);
    }



    // ------------------------------------------------------------------
    // WriteHeader with skip columns and delimiters
    // ------------------------------------------------------------------

    [Fact]
    public void WriteHeader_when_skip_columns_and_delimiter_present_emits_gap_delimiters()
    {
        var fieldMap = FieldMap.GetResult<WriteSkipRecord>();
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteHeader(writer, fieldMap, FixedWidthConverter.StrictHeader, fieldDelimiter: "|");

        var output = writer.ToString();
        var delimiterCount = output.Split('|').Length - 1;
        var expectedDelimiters = Math.Max(0, fieldMap.TotalColumnCount - 1);
        Assert.Equal(expectedDelimiters, delimiterCount);
    }



    // ------------------------------------------------------------------
    // WriteSeparator with skip columns and delimiters
    // ------------------------------------------------------------------

    [Fact]
    public void WriteSeparator_when_skip_columns_and_delimiter_present_emits_gap_delimiters()
    {
        var fieldMap = FieldMap.GetResult<WriteSkipRecord>();
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteSeparator(writer, fieldMap, '-', fieldDelimiter: "|");

        var output = writer.ToString();
        var delimiterCount = output.Split('|').Length - 1;
        var expectedDelimiters = Math.Max(0, fieldMap.TotalColumnCount - 1);
        Assert.Equal(expectedDelimiters, delimiterCount);
    }



    // ------------------------------------------------------------------
    // WriteTrailingDelimiters — trailing skip columns
    // ------------------------------------------------------------------

    [Fact]
    public void WriteRecord_when_trailing_skip_columns_and_delimiter_emits_trailing_delimiters()
    {
        var fieldMap = FieldMap.GetResult<TrailingSkipRecord>();
        var record = new TrailingSkipRecord { Name = "Test" };
        var writer = new System.IO.StringWriter();

        FixedWidthLineParser.WriteRecord(writer, record, fieldMap, FixedWidthConverter.Strict, fieldDelimiter: "|");

        var output = writer.ToString();
        var delimiterCount = output.Split('|').Length - 1;
        var expectedDelimiters = Math.Max(0, fieldMap.TotalColumnCount - 1);
        Assert.Equal(expectedDelimiters, delimiterCount);
    }



    // ------------------------------------------------------------------
    // ParseLine with custom ValueParser
    // ------------------------------------------------------------------

    [Fact]
    public void ParseLine_when_custom_valueParser_is_provided_uses_custom_parser()
    {
        var fieldMap = FieldMap.GetResult<SimpleRecord>();
        var line = "John      Smith     00042";

        var record = FixedWidthLineParser.ParseLine<SimpleRecord>
        (
            line,
            lineNumber: 1,
            fieldMap,
            fieldDelimiter: null,
            valueParser: (value, context) => FixedWidthConverter.ParseValue
            (
                value,
                context.PropertyType,
                context.Format,
                null
            )!
        );

        Assert.Equal("John", record.FirstName);
        Assert.Equal(42, record.Age);
    }



    // ------------------------------------------------------------------
    // Test POCOs
    // ------------------------------------------------------------------

    private class WriteSkipRecord
    {
        [FixedWidthField(0, 10)]
        public string Name { get; set; } = string.Empty;



        [FixedWidthSkip(1, 5)]
        [FixedWidthField(2, 5, Alignment = FieldAlignment.Right, Pad = '0')]
        public int Value { get; set; }
    }



    private class TrailingSkipRecord
    {
        [FixedWidthField(0, 10)]
        public string Name { get; set; } = string.Empty;



        [FixedWidthSkip(1, 5)]
        public string Unused { get; set; } = string.Empty;
    }
}



public class FixedWidthConverterTests
{
    // ------------------------------------------------------------------
    // Helpers
    // ------------------------------------------------------------------

    private static FieldContext MakeContext
    (
        string propertyName,
        int fieldLength,
        string? format = null
    )
        => new FieldContext
        (
            propertyName,
            typeof(object),
            fieldLength,
            ' ',
            FieldAlignment.Left,
            format,
            propertyName
        );


    private sealed class TrailingSkip
    {
        [FixedWidthField(0, 5)]
        [FixedWidthSkip(1, 3)]
        public string Code { get; set; } = string.Empty;
    }


    [Fact]
    public async System.Threading.Tasks.Task A_trailing_skip_column_is_written_in_the_header_the_separator_and_each_row()
    {
        using var writer = new System.IO.StringWriter { NewLine = "\n" };

        using (var loader = new FixedWidthLoader<TrailingSkip>(writer, new FixedWidthLoaderOptions { WriteHeader = true, FieldSeparator = '-', FieldDelimiter = "|" }))
        {
            await loader.LoadAsync(System.Linq.AsyncEnumerable.ToAsyncEnumerable(new[] { new TrailingSkip { Code = "AB" } }), System.Threading.CancellationToken.None);
        }

        Assert.Equal("Code |   \n-----|---\nAB   |   \n", writer.ToString());
    }


    private sealed class Signed
    {
        [FixedWidthField(0, 5, Alignment = FieldAlignment.Left, Pad = '0')]
        public int LeftZero { get; set; }

        [FixedWidthField(1, 5, Alignment = FieldAlignment.Right)]
        public int RightSpace { get; set; }
    }


    [Fact]
    public async System.Threading.Tasks.Task Only_a_right_aligned_zero_pad_goes_after_the_sign()
    {
        using var writer = new System.IO.StringWriter { NewLine = "\n" };

        using (var loader = new FixedWidthLoader<Signed>(writer))
        {
            await loader.LoadAsync(System.Linq.AsyncEnumerable.ToAsyncEnumerable(new[] { new Signed { LeftZero = -42, RightSpace = -42 } }), System.Threading.CancellationToken.None);
        }

        Assert.Equal("-4200  -42\n", writer.ToString());
    }


    private sealed record Triple
    {
        [FixedWidthField(0, 4)]
        public string A { get; set; } = string.Empty;

        [FixedWidthField(1, 4)]
        public string B { get; set; } = string.Empty;

        [FixedWidthField(2, 4)]
        public string C { get; set; } = string.Empty;
    }


    [Fact]
    public async System.Threading.Tasks.Task A_short_delimited_line_names_the_field_and_delimiter_widths()
    {
        using var extractor = new FixedWidthExtractor<Triple>(new System.IO.StringReader("AAAABBBBCCCC\n"), new FixedWidthExtractorOptions<Triple> { FieldDelimiter = " | " });

        var ex = await Assert.ThrowsAsync<LineTooShortException>(async () => await System.Linq.AsyncEnumerable.ToListAsync(extractor.ExtractAsync(System.Threading.CancellationToken.None)));

        Assert.Contains("Expected 18 characters (12 field/skip width 6 delimiter width) but found 12.", ex.Message, StringComparison.Ordinal);
    }


    [Fact]
    public async System.Threading.Tasks.Task A_delimited_line_of_exactly_the_expected_width_fills_every_field()
    {
        using var extractor = new FixedWidthExtractor<Triple>(new System.IO.StringReader("AAAA | BBBB | CCCC\n"), new FixedWidthExtractorOptions<Triple> { FieldDelimiter = " | " });

        var record = Assert.Single(await System.Linq.AsyncEnumerable.ToListAsync(extractor.ExtractAsync(System.Threading.CancellationToken.None)));

        Assert.Equal("AAAA", record.A);
        Assert.Equal("BBBB", record.B);
        Assert.Equal("CCCC", record.C);
    }


    [Fact]
    public async System.Threading.Tasks.Task A_short_undelimited_line_gives_no_width_breakdown()
    {
        using var extractor = new FixedWidthExtractor<Triple>(new System.IO.StringReader("AAAA\n"));

        var ex = await Assert.ThrowsAsync<LineTooShortException>(async () => await System.Linq.AsyncEnumerable.ToListAsync(extractor.ExtractAsync(System.Threading.CancellationToken.None)));

        Assert.Contains("Expected 12 characters but found 4.", ex.Message, StringComparison.Ordinal);
    }


    private static FieldContext ContextFor(Type type, int fieldLength = 10)
        => new FieldContext("Value", type, fieldLength, ' ', FieldAlignment.Left, format: null, "Value");


    [Fact]
    public void DefaultParser_reads_an_empty_field_into_a_reference_type_as_null()
    {
        Assert.Null(FixedWidthConverter.DefaultParser(ReadOnlyMemory<char>.Empty, ContextFor(typeof(Version))));
    }


    [Fact]
    public void DefaultParser_rejects_a_thousands_separator_in_an_integer_field_by_default()
    {
        Assert.ThrowsAny<FormatException>(() => FixedWidthConverter.DefaultParser("1,234".AsMemory(), ContextFor(typeof(int))));
        Assert.Equal(1234.5m, FixedWidthConverter.DefaultParser("1,234.5".AsMemory(), ContextFor(typeof(decimal))));
    }


    [Fact]
    public void Strict_and_StrictHeader_throw_when_the_text_is_wider_than_the_field()
    {
        Assert.Throws<FieldOverflowException>(() => FixedWidthConverter.Strict("ABCDEF", ContextFor(typeof(string), 5)));
        Assert.Throws<FieldOverflowException>(() => FixedWidthConverter.StrictHeader("ABCDEF", ContextFor(typeof(string), 5)));
        Assert.Equal("ABCDE", FixedWidthConverter.Strict("ABCDE", ContextFor(typeof(string), 5)));
    }


    // ------------------------------------------------------------------
    // ConvertToString — format required for date/time types
    // ------------------------------------------------------------------

    [Fact]
    public void ConvertToString_when_value_is_DateTime_and_Format_is_null_throws_InvalidOperationException()
    {
        var ex = Assert.Throws<InvalidOperationException>( () => FixedWidthConverter.ConvertToString(new DateTime(1990, 1, 15), MakeContext("BirthDate", 8)));

        Assert.Contains
        (
            "Format",
            ex.Message
        );
    }



    [Fact]
    public void ConvertToString_when_value_is_DateTimeOffset_and_Format_is_null_throws_InvalidOperationException()
    {
        Assert.Throws<InvalidOperationException>( () => FixedWidthConverter.ConvertToString(DateTimeOffset.UtcNow, MakeContext("Timestamp", 20)));
    }



    [Fact]
    public void ConvertToString_when_value_is_TimeSpan_and_Format_is_null_throws_InvalidOperationException()
    {
        Assert.Throws<InvalidOperationException>( () => FixedWidthConverter.ConvertToString(TimeSpan.FromHours(1.5), MakeContext("Duration", 6)));
    }



    [Fact]
    public void ConvertToString_when_value_is_DateTime_and_Format_is_set_uses_InvariantCulture()
    {
        // ar-SA's default calendar is not Gregorian, so formatting with the current culture
        // would not print the year as 1990.
        using var _ = new CultureSwapper("ar-SA");

        var dt = new DateTime
        (
            1990,
            1,
            15
        );
        var result = FixedWidthConverter.ConvertToString
        (
            dt,
            MakeContext
            (
                "BirthDate",
                8,
                "yyyyMMdd"
            )
        );

        Assert.Equal
        (
            "19900115",
            result
        );
    }



    [Fact]
    public void ConvertToString_when_value_is_decimal_and_Format_is_null_uses_InvariantCulture()
    {
        // de-DE writes the decimal separator as a comma.
        using var _ = new CultureSwapper("de-DE");

        var result = FixedWidthConverter.ConvertToString
        (
            1234.56m,
            MakeContext
            (
                "Amount",
                10
            )
        );

        Assert.Equal
        (
            "1234.56",
            result
        );
    }



    [Fact]
    public void ConvertToString_when_value_is_decimal_and_Format_is_set_applies_the_Format()
    {
        var result = FixedWidthConverter.ConvertToString
        (
            1234.5m,
            MakeContext
            (
                "Amount",
                10,
                "F2"
            )
        );

        Assert.Equal
        (
            "1234.50",
            result
        );
    }



    [Fact]
    public void ConvertToString_when_value_is_int_converts_to_string()
    {
        var result = FixedWidthConverter.ConvertToString
        (
            42,
            MakeContext
            (
                "Age",
                3
            )
        );

        Assert.Equal
        (
            "42",
            result
        );
    }



    [Fact]
    public void ConvertToString_when_value_is_null_returns_empty_string()
    {
        var result = FixedWidthConverter.ConvertToString
        (
            value: null,
            MakeContext
            (
                "Name",
                10
            )
        );

        Assert.Equal
        (
            string.Empty,
            result
        );
    }



    // ------------------------------------------------------------------
    // ParseValue — format required for date/time types (symmetric with ConvertToString)
    // ------------------------------------------------------------------

    [Fact]
    public void ParseValue_when_targetType_is_DateTime_and_format_is_null_throws_InvalidOperationException()
    {
        var ex = Assert.Throws<InvalidOperationException>( () => FixedWidthConverter.ParseValue("19900115".AsMemory(), typeof(DateTime), format: null));

        Assert.Contains
        (
            "Format",
            ex.Message
        );
    }



    [Fact]
    public void ParseValue_when_targetType_is_DateTimeOffset_and_format_is_null_throws_InvalidOperationException()
    {
        Assert.Throws<InvalidOperationException>( () => FixedWidthConverter.ParseValue("20260101T120000".AsMemory(), typeof(DateTimeOffset), format: null));
    }



    [Fact]
    public void ParseValue_when_targetType_is_TimeSpan_and_format_is_null_throws_InvalidOperationException()
    {
        Assert.Throws<InvalidOperationException>( () => FixedWidthConverter.ParseValue("01:30:00".AsMemory(), typeof(TimeSpan), format: null));
    }



    [Fact]
    public void ParseValue_when_targetType_is_DateTime_and_format_is_set_parses_correctly()
    {
        var result = FixedWidthConverter.ParseValue
        (
            "19900115".AsMemory(),
            typeof(DateTime),
            "yyyyMMdd"
        );

        Assert.Equal
        (
            new DateTime
            (
                1990,
                1,
                15
            ),
            result
        );
    }



    [Fact]
    public void ParseValue_when_targetType_is_DateTimeOffset_and_format_is_set_parses_correctly()
    {
        var result = (DateTimeOffset)FixedWidthConverter.ParseValue
        (
            "20260101T1200".AsMemory(),
            typeof(DateTimeOffset),
            "yyyyMMddTHHmm"
        )!;

        Assert.Equal
        (
            2026,
            result.Year
        );
        Assert.Equal
        (
            1,
            result.Month
        );
        Assert.Equal
        (
            1,
            result.Day
        );
        Assert.Equal
        (
            12,
            result.Hour
        );
        Assert.Equal
        (
            0,
            result.Minute
        );
    }



    [Fact]
    public void ParseValue_when_targetType_is_TimeSpan_and_format_is_set_parses_correctly()
    {
        var result = FixedWidthConverter.ParseValue
        (
            "013000".AsMemory(),
            typeof(TimeSpan),
            "hhmmss"
        );

        Assert.Equal
        (
            new TimeSpan
            (
                1,
                30,
                0
            ),
            result
        );
    }



    [Fact]
    public void Truncate_when_value_fits_within_field_width_returns_value_unchanged()
    {
        var ctx = new FieldContext
        (
            "Name",
            typeof(string),
            10,
            ' ',
            FieldAlignment.Left,
            format: null,
            "Name"
        );
        var result = FixedWidthConverter.Truncate
        (
            "John",
            ctx
        );

        Assert.Equal
        (
            "John",
            result
        );
    }



    [Fact]
    public void TruncateHeader_when_label_fits_within_field_width_returns_label_unchanged()
    {
        var ctx = new FieldContext
        (
            "Name",
            typeof(string),
            10,
            ' ',
            FieldAlignment.Left,
            format: null,
            "Name"
        );
        var result = FixedWidthConverter.TruncateHeader
        (
            "Name",
            ctx
        );

        Assert.Equal
        (
            "Name",
            result
        );
    }



    [Fact]
    public void TruncateHeader_when_label_exceeds_field_width_truncates_to_field_width()
    {
        var ctx = new FieldContext
        (
            "Name",
            typeof(string),
            4,
            ' ',
            FieldAlignment.Left,
            format: null,
            "Name"
        );
        var result = FixedWidthConverter.TruncateHeader
        (
            "FirstName",
            ctx
        );

        Assert.Equal
        (
            "Firs",
            result
        );
    }



    [Fact]
    public void ParseValue_when_targetType_is_not_a_known_type_uses_TypeConverter()
    {
        // char is not handled by the date/time or string branches —
        // falls through to TypeDescriptor.GetConverter path.
        var result = FixedWidthConverter.ParseValue
        (
            "A".AsMemory(),
            typeof(char),
            format: null
        );

        Assert.Equal
        (
            'A',
            result
        );
    }



    // ------------------------------------------------------------------
    // ParseValue — numeric and bool round-trip
    //
    // On net8+ these cases exercise the span-based fast path in
    // ParseNumericSpan; on older TFMs they exercise the TypeDescriptor
    // fallback. Either way, the observable behavior is the same and the
    // tests describe parsing behavior rather than which internal branch ran.
    // ------------------------------------------------------------------

    [Theory]
    [InlineData(typeof(long),    "9000000000",   9000000000L)]
    [InlineData(typeof(short),   "12345",        (short)12345)]
    [InlineData(typeof(byte),    "200",          (byte)200)]
    [InlineData(typeof(uint),    "4000000000",   4000000000u)]
    [InlineData(typeof(ulong),   "18000000000",  18000000000ul)]
    [InlineData(typeof(ushort),  "60000",        (ushort)60000)]
    [InlineData(typeof(sbyte),   "-100",         (sbyte)-100)]
    [InlineData(typeof(bool),    "true",         true)]
    public void ParseValue_when_targetType_is_integer_or_bool_returns_parsed_value
    (
        Type targetType,
        string text,
        object expected
    )
    {
        var result = FixedWidthConverter.ParseValue(text.AsMemory(), targetType, format: null);

        Assert.Equal(expected, result);
        Assert.Equal(targetType, result!.GetType());
    }



    [Fact]
    public void ParseValue_when_targetType_is_decimal_returns_parsed_decimal()
    {
        var result = FixedWidthConverter.ParseValue("123.45".AsMemory(), typeof(decimal), format: null);

        Assert.Equal(123.45m, result);
        Assert.IsType<decimal>(result);
    }



    [Fact]
    public void ParseValue_when_targetType_is_double_returns_parsed_double()
    {
        var result = FixedWidthConverter.ParseValue("3.14159".AsMemory(), typeof(double), format: null);

        Assert.Equal(3.14159, (double)result!, precision: 5);
    }



    [Fact]
    public void ParseValue_when_targetType_is_float_returns_parsed_float()
    {
        var result = FixedWidthConverter.ParseValue("2.5".AsMemory(), typeof(float), format: null);

        Assert.Equal(2.5f, (float)result!);
    }



    [Fact]
    public void ParseValue_when_value_type_text_is_empty_returns_default()
    {
        // Covers the empty-span branch for non-nullable value types — should
        // return Activator.CreateInstance(targetType), i.e. default(int) == 0.
        var result = FixedWidthConverter.ParseValue("".AsMemory(), typeof(int), format: null);

        Assert.Equal(0, result);
    }



    [Fact]
    public void ConvertToString_when_value_is_not_IFormattable_uses_object_ToString()
    {
        // Covers the non-IFormattable fallback at the bottom of ConvertToString.
        // System.Version is not IFormattable but has a sensible ToString().
        var version = new Version(1, 2, 3);

        var result = FixedWidthConverter.ConvertToString(version, MakeContext("Version", 10));

        Assert.Equal("1.2.3", result);
    }
}



public class NullableParsingTests
{
    // ------------------------------------------------------------------
    // Test POCO
    // ------------------------------------------------------------------

    private class NullableRecord
    {
        [FixedWidthField(0, 5)]
        public int? NullableInt { get; set; }



        [FixedWidthField(1, 10)]
        public string NullableString { get; set; } = string.Empty;



        [FixedWidthField(2, 8, Format = "yyyyMMdd")]
        public DateTime? NullableDateTime { get; set; }



        [FixedWidthField(3, 20, Format = "yyyy-MM-ddTHH:mm:ss")]
        public DateTimeOffset? NullableDateTimeOffset { get; set; }



        [FixedWidthField(4, 8, Format = @"hh\:mm\:ss")]
        public TimeSpan? NullableTimeSpan { get; set; }



        [FixedWidthField(5, 10)]
        public decimal? NullableDecimal { get; set; }



        [FixedWidthField(6, 5)]
        public bool? NullableBool { get; set; }
    }



    // ------------------------------------------------------------------
    // Helpers
    // ------------------------------------------------------------------

    private static FieldMapResult Descriptors
        => FieldMap.GetResult<NullableRecord>();


    private static NullableRecord Parse(string line)
        => FixedWidthLineParser.ParseLine<NullableRecord>
        (
            line,
            1,
            Descriptors
        );


    // ------------------------------------------------------------------
    // Empty fields → null
    // ------------------------------------------------------------------

    [Fact]
    public void ParseLine_when_nullable_int_field_is_empty_returns_null()
    {
        var record = Parse("     " + new string(' ', 10 + 8 + 20 + 8 + 10 + 5));

        Assert.Null(record.NullableInt);
    }



    [Fact]
    public void ParseLine_when_nullable_string_field_is_empty_returns_empty_string()
    {
        // string with TrimValue=true trims to empty string (not null).
        var record = Parse("     " + new string(' ', 10 + 8 + 20 + 8 + 10 + 5));

        Assert.Equal
        (
            string.Empty,
            record.NullableString
        );
    }



    [Fact]
    public void ParseLine_when_nullable_DateTime_field_is_empty_returns_null()
    {
        var record = Parse("     " + new string(' ', 10 + 8 + 20 + 8 + 10 + 5));

        Assert.Null(record.NullableDateTime);
    }



    [Fact]
    public void ParseLine_when_nullable_DateTimeOffset_field_is_empty_returns_null()
    {
        var record = Parse("     " + new string(' ', 10 + 8 + 20 + 8 + 10 + 5));

        Assert.Null(record.NullableDateTimeOffset);
    }



    [Fact]
    public void ParseLine_when_nullable_TimeSpan_field_is_empty_returns_null()
    {
        var record = Parse("     " + new string(' ', 10 + 8 + 20 + 8 + 10 + 5));

        Assert.Null(record.NullableTimeSpan);
    }



    [Fact]
    public void ParseLine_when_nullable_decimal_field_is_empty_returns_null()
    {
        var record = Parse("     " + new string(' ', 10 + 8 + 20 + 8 + 10 + 5));

        Assert.Null(record.NullableDecimal);
    }



    [Fact]
    public void ParseLine_when_nullable_bool_field_is_empty_returns_null()
    {
        var record = Parse("     " + new string(' ', 10 + 8 + 20 + 8 + 10 + 5));

        Assert.Null(record.NullableBool);
    }



    // ------------------------------------------------------------------
    // Non-empty fields → correct value
    // ------------------------------------------------------------------

    [Fact]
    public void ParseLine_when_nullable_int_field_has_a_value_parses_correctly()
    {
        var line = "42   " + new string
        (
            ' ',
            10 + 8 + 20 + 8 + 10 + 5
        );
        var record = Parse(line);

        Assert.Equal
        (
            42,
            record.NullableInt
        );
    }



    [Fact]
    public void ParseLine_when_nullable_DateTime_field_has_a_value_parses_correctly()
    {
        var line =
            "     " + // NullableInt
            "          " + // NullableString
            "19900115" + // NullableDateTime
            new string
            (
                ' ',
                20 + 8 + 10 + 5
            );
        var record = Parse(line);

        Assert.Equal
        (
            new DateTime
            (
                1990,
                1,
                15
            ),
            record.NullableDateTime
        );
    }



    [Fact]
    public void ParseLine_when_nullable_TimeSpan_field_has_a_value_parses_correctly()
    {
        var line =
            "     " + // NullableInt
            "          " + // NullableString
            "        " + // NullableDateTime (empty)
            "                    " + // NullableDateTimeOffset (empty)
            "13:45:00" + // NullableTimeSpan
            new string
            (
                ' ',
                10 + 5
            );
        var record = Parse(line);

        Assert.Equal
        (
            new TimeSpan
            (
                13,
                45,
                0
            ),
            record.NullableTimeSpan
        );
    }



    [Fact]
    public void ParseLine_when_nullable_decimal_field_has_a_value_parses_correctly()
    {
        var line =
            "     " + // NullableInt
            "          " + // NullableString
            "        " + // NullableDateTime (empty)
            "                    " + // NullableDateTimeOffset (empty)
            "        " + // NullableTimeSpan (empty)
            "1234.56   " + // NullableDecimal
            "     "; // NullableBool
        var record = Parse(line);

        Assert.Equal
        (
            1234.56m,
            record.NullableDecimal
        );
    }



    [Fact]
    public void ParseLine_when_nullable_bool_field_has_a_value_parses_correctly()
    {
        var line =
            "     " + // NullableInt
            "          " + // NullableString
            "        " + // NullableDateTime (empty)
            "                    " + // NullableDateTimeOffset (empty)
            "        " + // NullableTimeSpan (empty)
            "          " + // NullableDecimal (empty)
            "True "; // NullableBool
        var record = Parse(line);

        Assert.Equal
        (
            true,
            record.NullableBool
        );
    }
}



public class LineLengthValidationTests
{
    // ------------------------------------------------------------------
    // Helpers
    // ------------------------------------------------------------------

    // PersonRecord: FirstName(10) + LastName(10) + Age(3) = 23 chars expected
    private static FieldMapResult FieldMap => Parsing.FieldMap.GetResult<PersonRecord>();



    // ------------------------------------------------------------------
    // No delimiter
    // ------------------------------------------------------------------

    [Fact]
    public void ParseLine_when_line_is_the_exact_expected_length_succeeds()
    {
        var line = "John      Smith     042";
        var record = FixedWidthLineParser.ParseLine<PersonRecord>
        (
            line,
            1,
            FieldMap
        );

        Assert.Equal
        (
            "John",
            record.FirstName
        );
        Assert.Equal
        (
            "Smith",
            record.LastName
        );
        Assert.Equal
        (
            42,
            record.Age
        );
    }



    [Fact]
    public void ParseLine_when_line_is_longer_than_expected_ignores_trailing_characters()
    {
        // Extra trailing characters should be silently ignored.
        const string line = "John      Smith     042EXTRAGARBAGE";
        var record = FixedWidthLineParser.ParseLine<PersonRecord>
        (
            line,
            1,
            FieldMap
        );

        Assert.Equal
        (
            "John",
            record.FirstName
        );
        Assert.Equal
        (
            42,
            record.Age
        );
    }



    [Fact]
    public void ParseLine_when_line_is_too_short_throws_LineTooShortException()
    {
        var line = "John      Smith"; // only 15 chars, need 23

        var ex = Assert.Throws<LineTooShortException>( () => FixedWidthLineParser.ParseLine<PersonRecord>(line, 7, FieldMap));

        Assert.Equal
        (
            7,
            ex.LineNumber
        );
        Assert.Equal
        (
            line,
            ex.LineContent
        );
        Assert.Equal
        (
            23,
            ex.ExpectedWidth
        );
        Assert.Equal
        (
            15,
            ex.ActualWidth
        );
    }



    [Fact]
    public void ParseLine_when_line_is_empty_throws_LineTooShortException()
    {
        var ex = Assert.Throws<LineTooShortException>( () => FixedWidthLineParser.ParseLine<PersonRecord>(string.Empty, 1, FieldMap));

        Assert.Equal
        (
            23,
            ex.ExpectedWidth
        );
        Assert.Equal
        (
            0,
            ex.ActualWidth
        );
    }



    // ------------------------------------------------------------------
    // With delimiter
    // ------------------------------------------------------------------

    [Fact]
    public void ParseLine_when_FieldDelimiter_is_set_and_line_is_the_exact_expected_length_succeeds()
    {
        // PersonRecord with " | " delimiter:
        // 10 + 3 + 10 + 3 + 3 = 29 chars  (2 delimiters of 3 chars each)
        var line = "John       | Smith      | 042";
        var record = FixedWidthLineParser.ParseLine<PersonRecord>
        (
            line,
            1,
            FieldMap,
            " | "
        );

        Assert.Equal
        (
            "John",
            record.FirstName
        );
        Assert.Equal
        (
            "Smith",
            record.LastName
        );
        Assert.Equal
        (
            42,
            record.Age
        );
    }



    [Fact]
    public void ParseLine_when_FieldDelimiter_is_set_and_line_is_too_short_throws_LineTooShortException()
    {
        // Line missing the Age field entirely
        var line = "John       | Smith     ";

        var ex = Assert.Throws<LineTooShortException>( () => FixedWidthLineParser.ParseLine<PersonRecord>(line, 2, FieldMap, " | "));

        Assert.Equal
        (
            29,
            ex.ExpectedWidth
        ); // 23 + 6 delimiter
        Assert.Equal
        (
            line.Length,
            ex.ActualWidth
        );
    }



    [Fact]
    public void ParseLine_when_FieldDelimiter_is_set_and_line_is_longer_than_expected_ignores_trailing_characters()
    {
        var line = "John       | Smith      | 042EXTRA";
        var record = FixedWidthLineParser.ParseLine<PersonRecord>
        (
            line,
            1,
            FieldMap,
            " | "
        );

        Assert.Equal
        (
            "John",
            record.FirstName
        );
        Assert.Equal
        (
            42,
            record.Age
        );
    }
}
