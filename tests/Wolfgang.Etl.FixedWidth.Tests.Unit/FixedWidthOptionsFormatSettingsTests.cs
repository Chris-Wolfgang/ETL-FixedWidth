using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Covers the format settings #914 moved onto <see cref="FixedWidthMultiRecordExtractorOptions"/> and
/// <see cref="FixedWidthDataReaderOptions"/> (ADR-0009): each one is honoured when it arrives through the
/// options record, the records reject invalid values from their <c>init</c> accessors, and a value set
/// through the now-obsolete stage property still wins over the record so existing code keeps working.
/// </summary>
public sealed class FixedWidthOptionsFormatSettingsTests
{
    [ExcludeFromCodeCoverage]
    private sealed class DetailRecord
    {
        [FixedWidthField(0, 1)] public string Type { get; set; } = string.Empty;
        [FixedWidthField(1, 8)] public int Id { get; set; }
        [FixedWidthField(2, 10)] public string Name { get; set; } = string.Empty;
    }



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
    // FixedWidthMultiRecordExtractorOptions
    // ------------------------------------------------------------------

    [Fact]
    public async Task Multi_record_options_header_line_count_skips_the_banner_lines()
    {
        var options = new FixedWidthMultiRecordExtractorOptions { HeaderLineCount = 2 };
        using var extractor = new FixedWidthMultiRecordExtractor
        (
            new StringReader("BANNER ONE\nBANNER TWO\nD00000001John Smith\n"),
            options
        );
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsType<DetailRecord>(record);
        Assert.Equal(2, extractor.CurrentFilteredLineCount);
    }



    [Fact]
    public async Task Multi_record_options_unmatched_line_handling_skip_drops_lines_no_rule_matches()
    {
        var options = new FixedWidthMultiRecordExtractorOptions { UnmatchedLineHandling = UnmatchedLineHandling.Skip };
        using var extractor = new FixedWidthMultiRecordExtractor
        (
            new StringReader("X unknown\nD00000001John Smith\n"),
            options
        );
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Single(records);
        Assert.Equal(1, extractor.CurrentFilteredLineCount);
    }



    [Fact]
    public async Task Multi_record_options_skip_blank_lines_false_sends_a_blank_line_to_the_rules()
    {
        var options = new FixedWidthMultiRecordExtractorOptions
        {
            SkipBlankLines = false,
            UnmatchedLineHandling = UnmatchedLineHandling.Skip,
        };
        var predicateSawBlankLine = false;
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\n\n"), options);
        extractor.When
        (
            l =>
            {
                predicateSawBlankLine |= l.Length == 0;
                return l.Length > 0 && l[0] == 'D';
            },
            typeof(DetailRecord)
        );

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Single(records);
        Assert.True(predicateSawBlankLine);
    }



    [Fact]
    public async Task Multi_record_options_field_delimiter_is_honoured()
    {
        var options = new FixedWidthMultiRecordExtractorOptions { FieldDelimiter = "|" };
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D|00000001|John Smith\n"), options);
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var record = Assert.IsType<DetailRecord>(Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync()));

        Assert.Equal(1, record.Id);
        Assert.Equal("John Smith", record.Name);
    }



    [Fact]
    public async Task Multi_record_options_value_parser_is_used_for_every_field()
    {
        var parsedFields = new List<string>();
        var options = new FixedWidthMultiRecordExtractorOptions
        {
            ValueParser = (text, context) =>
            {
                parsedFields.Add(context.PropertyName);
                return FixedWidthConverter.DefaultParser(text, context);
            },
        };
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\n"), options);
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal
        (
            new[] { nameof(DetailRecord.Id), nameof(DetailRecord.Name), nameof(DetailRecord.Type) },
            parsedFields.OrderBy(name => name, StringComparer.Ordinal)
        );
    }



    [Fact]
    public async Task Multi_record_options_malformed_line_skip_reports_the_line_to_on_error()
    {
        var errors = new List<FixedWidthError>();
        var options = new FixedWidthMultiRecordExtractorOptions
        {
            MalformedLineHandling = MalformedLineHandling.Skip,
            OnError = errors.Add,
        };
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D001\nD00000002Jane Doe  \n"), options);
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Single(records);
        Assert.Equal("D001", Assert.Single(errors).RawContent);
    }



    [Fact]
    public async Task Multi_record_options_malformed_line_return_default_is_rejected_when_extraction_starts()
    {
        var options = new FixedWidthMultiRecordExtractorOptions { MalformedLineHandling = MalformedLineHandling.ReturnDefault };
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\n"), options);
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );
    }



    [Fact]
    public void Multi_record_options_reject_a_negative_header_line_count()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>
        (
            () => new FixedWidthMultiRecordExtractorOptions { HeaderLineCount = -1 }
        );

        Assert.Equal(-1, ex.ActualValue);
    }



    [Fact]
    public void Multi_record_options_reject_a_null_value_parser()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => new FixedWidthMultiRecordExtractorOptions { ValueParser = null! }
        );
    }



    [Fact]
    public void Multi_record_options_defaults_match_the_documented_values()
    {
        var options = new FixedWidthMultiRecordExtractorOptions();

        Assert.Equal(UnmatchedLineHandling.ThrowException, options.UnmatchedLineHandling);
        Assert.Equal(MalformedLineHandling.ThrowException, options.MalformedLineHandling);
        Assert.True(options.SkipBlankLines);
        Assert.Equal(0, options.HeaderLineCount);
        Assert.Null(options.FieldDelimiter);
        Assert.Same(FixedWidthConverter.DefaultParser, options.ValueParser);
        Assert.Null(options.OnError);
    }



#pragma warning disable CS0618 // the obsolete properties are what these tests pin

    [Fact]
    public void The_obsolete_multi_record_properties_read_back_the_options_record_values()
    {
        var errors = new List<FixedWidthError>();
        Action<FixedWidthError> onError = errors.Add;

        var options = new FixedWidthMultiRecordExtractorOptions
        {
            UnmatchedLineHandling = UnmatchedLineHandling.Skip,
            MalformedLineHandling = MalformedLineHandling.Skip,
            SkipBlankLines = false,
            HeaderLineCount = 3,
            FieldDelimiter = "|",
            OnError = onError,
        };

        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(string.Empty), options);

        Assert.Equal(UnmatchedLineHandling.Skip, extractor.UnmatchedLineHandling);
        Assert.Equal(MalformedLineHandling.Skip, extractor.MalformedLineHandling);
        Assert.False(extractor.SkipBlankLines);
        Assert.Equal(3, extractor.HeaderLineCount);
        Assert.True(extractor.HasHeader);
        Assert.Equal("|", extractor.FieldDelimiter);
        Assert.Same(options.ValueParser, extractor.ValueParser);
        Assert.Same(options.OnError, extractor.OnError);
    }



    [Fact]
    public async Task A_header_line_count_set_on_the_obsolete_property_wins_over_the_options_record()
    {
        // Existing code that passes options (for Encoding, say) and sets HeaderLineCount through the
        // object initializer must keep skipping its header, not fall back to the record's default 0.
        var options = new FixedWidthMultiRecordExtractorOptions { HeaderLineCount = 0 };
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("BANNER LINE\nD00000001John Smith\n"), options)
        {
            HeaderLineCount = 1,
        };
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsType<DetailRecord>(record);
        Assert.Equal(1, extractor.HeaderLineCount);
    }



    [Fact]
    public void A_null_field_delimiter_or_on_error_set_on_the_obsolete_property_wins_over_the_options_record()
    {
        var errors = new List<FixedWidthError>();
        var options = new FixedWidthMultiRecordExtractorOptions
        {
            FieldDelimiter = "|",
            OnError = errors.Add,
        };

        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(string.Empty), options)
        {
            FieldDelimiter = null,
            OnError = null,
        };

        Assert.Null(extractor.FieldDelimiter);
        Assert.Null(extractor.OnError);
    }

#pragma warning restore CS0618



    // ------------------------------------------------------------------
    // FixedWidthDataReaderOptions
    // ------------------------------------------------------------------

    [Fact]
    public void Data_reader_options_header_skip_and_maximum_counts_are_honoured()
    {
        var options = new FixedWidthDataReaderOptions
        {
            HeaderLineCount = 1,
            SkipItemCount = 1,
            MaximumItemCount = 2,
        };

        using var reader = new FixedWidthDataReader<Person>
        (
            Src("HEADER LINE  ", Line("A", 1), Line("B", 2), Line("C", 3), Line("D", 4)),
            options
        );

        Assert.True(reader.Read());
        Assert.Equal("B", reader.GetString(0));
        Assert.True(reader.Read());
        Assert.Equal("C", reader.GetString(0));
        Assert.False(reader.Read());
    }



    [Fact]
    public void Data_reader_options_blank_line_handling_skip_ignores_blank_lines()
    {
        var options = new FixedWidthDataReaderOptions { BlankLineHandling = BlankLineHandling.Skip };

        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1), string.Empty, Line("B", 2)), options);

        Assert.True(reader.Read());
        Assert.True(reader.Read());
        Assert.Equal("B", reader.GetString(0));
        Assert.False(reader.Read());
    }



    [Fact]
    public void Data_reader_options_malformed_line_handling_skip_drops_a_short_line()
    {
        var options = new FixedWidthDataReaderOptions { MalformedLineHandling = MalformedLineHandling.Skip };

        using var reader = new FixedWidthDataReader<Person>(Src("SHORT", Line("B", 2)), options);

        Assert.True(reader.Read());
        Assert.Equal("B", reader.GetString(0));
        Assert.False(reader.Read());
    }



    [Fact]
    public void Data_reader_options_field_delimiter_is_honoured()
    {
        var options = new FixedWidthDataReaderOptions { FieldDelimiter = "|" };

        using var reader = new FixedWidthDataReader<Person>(Src("Alice     |042"), options);

        Assert.True(reader.Read());
        Assert.Equal("Alice", reader.GetString(0));
        Assert.Equal(42, reader.GetInt32(1));
    }



    [Fact]
    public void Data_reader_stream_constructor_takes_the_format_settings_from_the_options_record()
    {
        var bytes = System.Text.Encoding.UTF8.GetBytes(string.Join("\n", "HEADER LINE  ", Line("A", 1)));
        using var stream = new MemoryStream(bytes);
        var options = new FixedWidthDataReaderOptions { HeaderLineCount = 1 };

        using var reader = new FixedWidthDataReader<Person>(stream, options);

        Assert.True(reader.Read());
        Assert.Equal("A", reader.GetString(0));
    }



    [Fact]
    public void Data_reader_text_reader_options_constructor_rejects_a_null_reader()
    {
        var ex = Assert.Throws<ArgumentNullException>
        (
            () => new FixedWidthDataReader<Person>((TextReader)null!, new FixedWidthDataReaderOptions())
        );

        Assert.Equal("reader", ex.ParamName);
    }



    [Fact]
    public void Data_reader_text_reader_options_constructor_accepts_null_options()
    {
        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1)), options: null);

        Assert.True(reader.Read());
        Assert.Equal("A", reader.GetString(0));
    }



    [Fact]
    public void Data_reader_options_reject_out_of_range_counts()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthDataReaderOptions { HeaderLineCount = -1 });
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthDataReaderOptions { SkipItemCount = -1 });
        Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthDataReaderOptions { MaximumItemCount = 0 });
    }



    [Fact]
    public void Data_reader_options_defaults_match_the_documented_values()
    {
        var options = new FixedWidthDataReaderOptions();

        Assert.Equal(0, options.HeaderLineCount);
        Assert.Equal(0, options.SkipItemCount);
        Assert.Equal(long.MaxValue, options.MaximumItemCount);
        Assert.Equal(BlankLineHandling.ThrowException, options.BlankLineHandling);
        Assert.Equal(MalformedLineHandling.ThrowException, options.MalformedLineHandling);
        Assert.Null(options.FieldDelimiter);
    }



#pragma warning disable CS0618 // the obsolete properties are what these tests pin

    [Fact]
    public void The_obsolete_data_reader_properties_read_back_the_options_record_values()
    {
        var options = new FixedWidthDataReaderOptions
        {
            HeaderLineCount = 2,
            SkipItemCount = 3,
            MaximumItemCount = 4,
            BlankLineHandling = BlankLineHandling.Skip,
            MalformedLineHandling = MalformedLineHandling.Skip,
            FieldDelimiter = "|",
        };

        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1)), options);

        Assert.Equal(2, reader.HeaderLineCount);
        Assert.Equal(3, reader.SkipItemCount);
        Assert.Equal(4, reader.MaximumItemCount);
        Assert.Equal(BlankLineHandling.Skip, reader.BlankLineHandling);
        Assert.Equal(MalformedLineHandling.Skip, reader.MalformedLineHandling);
        Assert.Equal("|", reader.FieldDelimiter);
    }



    [Fact]
    public void A_skip_item_count_set_on_the_obsolete_property_wins_over_the_options_record()
    {
        var options = new FixedWidthDataReaderOptions { SkipItemCount = 0 };

        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1), Line("B", 2)), options)
        {
            SkipItemCount = 1,
        };

        Assert.True(reader.Read());
        Assert.Equal("B", reader.GetString(0));
    }



    [Fact]
    public void A_null_field_delimiter_set_on_the_obsolete_property_wins_over_the_options_record()
    {
        var options = new FixedWidthDataReaderOptions { FieldDelimiter = "|" };

        using var reader = new FixedWidthDataReader<Person>(Src(Line("A", 1)), options)
        {
            FieldDelimiter = null,
        };

        Assert.True(reader.Read());
        Assert.Equal("A", reader.GetString(0));
        Assert.Null(reader.FieldDelimiter);
    }

#pragma warning restore CS0618
}
