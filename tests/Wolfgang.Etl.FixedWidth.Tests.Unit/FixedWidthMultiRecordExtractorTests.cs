using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Xunit;
using Wolfgang.Etl.TestKit;
using Wolfgang.Etl.TestKit.Xunit;

// Several tests here configure the stage through the init properties that #914 marked [Obsolete]
// in favour of the options records. They keep covering that path until the removal wave (#373)
// deletes it; the options-record path has its own tests in FixedWidthOptionsFormatSettingsTests.
#pragma warning disable CS0618 // Type or member is obsolete

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Covers <see cref="FixedWidthMultiRecordExtractor"/> (#19) — routing a file of interleaved record
/// types to different POCOs via discriminator predicates.
/// </summary>
public sealed class FixedWidthMultiRecordExtractorTests
{
    private sealed class HeaderRecord
    {
        [FixedWidthField(0, 1)] public string Type { get; set; } = string.Empty;
        [FixedWidthField(1, 8)] public string BatchDate { get; set; } = string.Empty;
    }


    private sealed class DetailRecord
    {
        [FixedWidthField(0, 1)] public string Type { get; set; } = string.Empty;
        [FixedWidthField(1, 8)] public int Id { get; set; }
        [FixedWidthField(2, 10)] public string Name { get; set; } = string.Empty;
    }


    private sealed class TrailerRecord
    {
        [FixedWidthField(0, 1)] public string Type { get; set; } = string.Empty;
        [FixedWidthField(1, 8)] public int Count { get; set; }
    }


    // "John Smith" and "Jane Doe  " are each exactly 10 chars wide.
    private const string SampleFile =
        "H20260320\n" +
        "D00000001John Smith\n" +
        "D00000002Jane Doe  \n" +
        "T00000002\n";


    private static FixedWidthMultiRecordExtractor NewExtractor(string content, FixedWidthMultiRecordExtractorOptions? options = null)
        => new FixedWidthMultiRecordExtractor(new StringReader(content), options)
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .When(l => l[0] == 'T', typeof(TrailerRecord));


    [Fact]
    public async Task Routes_each_line_to_its_registered_record_type()
    {
        using var extractor = NewExtractor(SampleFile);

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Collection
        (
            records,
            r => Assert.Equal("20260320", Assert.IsType<HeaderRecord>(r).BatchDate),
            r => { var d = Assert.IsType<DetailRecord>(r); Assert.Equal(1, d.Id); Assert.Equal("John Smith", d.Name); },
            r => { var d = Assert.IsType<DetailRecord>(r); Assert.Equal(2, d.Id); Assert.Equal("Jane Doe", d.Name); },
            r => Assert.Equal(2, Assert.IsType<TrailerRecord>(r).Count)
        );

        Assert.Equal(4, extractor.CurrentLineNumber);
    }


    [Fact]
    public async Task First_matching_rule_wins()
    {
        // Both rules match a 'D' line; the first registered rule (HeaderRecord) must win.
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\n"))
            .When(l => l[0] == 'D', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord));

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsType<HeaderRecord>(record);
    }


    [Fact]
    public async Task Otherwise_routes_unmatched_lines_to_the_fallback_type()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\nX........ ........\n"))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .Otherwise(typeof(HeaderRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.IsType<DetailRecord>(records[0]);
        Assert.IsType<HeaderRecord>(records[1]);   // the 'X' line fell through to the fallback
    }


    [Fact]
    public async Task Unmatched_line_throws_InvalidDataException_by_default()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("Z-unknown\n"))
            .When(l => l[0] == 'D', typeof(DetailRecord));

        await Assert.ThrowsAsync<InvalidDataException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
    }


    [Fact]
    public async Task An_unmatched_line_is_kept_out_of_the_message_and_carried_in_Data()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("Z-unknown\n"))
            .When(l => l[0] == 'D', typeof(DetailRecord));

        var ex = await Assert.ThrowsAsync<InvalidDataException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.DoesNotContain("Z-unknown", ex.Message, StringComparison.Ordinal);
        Assert.Equal("Z-unknown", ex.Data["LineContent"]);
    }


    [Fact]
    public async Task Unmatched_line_skipped_when_configured()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\nZ-unknown\n"))
        {
            UnmatchedLineHandling = UnmatchedLineHandling.Skip,
        };
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Single(records);
        Assert.Equal(1, extractor.CurrentFilteredLineCount);   // the 'Z' line was filtered
    }


    [Fact]
    public async Task Blank_lines_are_skipped_by_default_without_calling_predicates()
    {
        // The predicates index line[0]; if a blank line reached them it would throw.
        using var extractor = NewExtractor("H20260320\n\nT00000002\n");

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(2, records.Count);
        Assert.Equal(1, extractor.CurrentFilteredLineCount);
    }


    [Fact]
    public async Task Blank_line_is_unmatched_when_SkipBlankLines_is_false()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\n\n"))
        {
            SkipBlankLines = false,
            UnmatchedLineHandling = UnmatchedLineHandling.Skip,
        };
        // Guard the predicate against the empty line that now reaches it.
        extractor.When(l => l.Length > 0 && l[0] == 'D', typeof(DetailRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Single(records);
        Assert.Equal(1, extractor.CurrentFilteredLineCount);
    }


    [Fact]
    public async Task Header_lines_are_skipped()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("BANNER LINE\nD00000001John Smith\n"))
        {
            HasHeader = true,
        };
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.IsType<DetailRecord>(record);
        Assert.Equal(1, extractor.CurrentFilteredLineCount);
        Assert.True(extractor.HasHeader);
    }


    [Fact]
    public async Task FieldDelimiter_is_honored()
    {
        // Detail with a "|" delimiter between the three columns.
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D|00000001|John Smith\n"))
        {
            FieldDelimiter = "|",
        };
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var record = Assert.IsType<DetailRecord>(Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync()));

        Assert.Equal(1, record.Id);
        Assert.Equal("John Smith", record.Name);
    }


    [Fact]
    public async Task Malformed_matched_line_is_skipped_and_reported()
    {
        var errors = new List<FixedWidthError>();
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D001\nD00000002Jane Doe  \n"))
        {
            MalformedLineHandling = MalformedLineHandling.Skip,
            OnError = errors.Add,
        };
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Single(records);                       // the good detail line
        Assert.Equal(1, extractor.CurrentRejectedItemCount);
        var error = Assert.Single(errors);
        Assert.Equal(1, error.ItemNumber);
        Assert.Equal("D001", error.RawContent);
    }


    [Fact]
    public async Task Malformed_matched_line_throws_but_still_reports()
    {
        var errors = new List<FixedWidthError>();
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D001\n"))
        {
            OnError = errors.Add,   // MalformedLineHandling defaults to ThrowException
        };
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        await Assert.ThrowsAnyAsync<Exceptions.MalformedLineException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Single(errors);   // reported before the re-throw
    }


    [Fact]
    public async Task ErrorPolicy_is_consulted_when_MalformedLineHandling_is_ThrowException()
    {
        var calls = 0;
        using var extractor = new FixedWidthMultiRecordExtractor
        (
            new StringReader("D001\nD00000002Jane Doe  \n"),
            new FixedWidthMultiRecordExtractorOptions
            {
                ErrorPolicy = _ =>
                {
                    calls++;
                    return Wolfgang.Etl.Abstractions.ItemErrorAction.Skip;
                },
            }
        );
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Single(records);
        Assert.Equal(1, calls);
    }


    [Fact]
    public async Task ReturnDefault_malformed_handling_is_not_supported()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D001\n"))
        {
            MalformedLineHandling = MalformedLineHandling.ReturnDefault,
        };
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
    }


    [Fact]
    public async Task No_rules_registered_throws()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\n"));

        await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
    }


    [Fact]
    public async Task Skip_and_Maximum_item_counts_apply_across_record_types()
    {
        using var extractor = NewExtractor(SampleFile, new FixedWidthMultiRecordExtractorOptions
        {
            SkipItemCount = 1,      // skip the header
            MaximumItemCount = 2,   // then take two
        });

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(2, records.Count);
        Assert.IsType<DetailRecord>(records[0]);
        Assert.IsType<DetailRecord>(records[1]);
        Assert.Equal(1, (int)extractor.CurrentSkippedItemCount);
    }


    [Fact]
    public async Task MaximumItemCount_leaves_the_next_line_unread_in_a_caller_owned_reader()
    {
        using var reader = new StringReader(SampleFile);
        using var extractor = new FixedWidthMultiRecordExtractor(reader, new FixedWidthMultiRecordExtractorOptions { MaximumItemCount = 1 })
            .When(l => l[0] == 'H', typeof(HeaderRecord));

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal("D00000001John Smith", reader.ReadLine());
    }


    [Fact]
    public void Constructor_validates_arguments()
    {
        Assert.Throws<ArgumentNullException>(() => new FixedWidthMultiRecordExtractor((TextReader)null!));
        Assert.Throws<ArgumentNullException>(() => new FixedWidthMultiRecordExtractor((Stream)null!, options: null));

        // The logger is optional — a null logger is tolerated (defaults to NullLogger), not rejected.
        using var withNullReaderLogger = new FixedWidthMultiRecordExtractor(new StringReader(""), logger: null);
        using var withNullStreamLogger = new FixedWidthMultiRecordExtractor(new MemoryStream(), options: null, logger: null);
    }


    [Fact]
    public void WhenAndOtherwise_when_arguments_are_invalid_throw()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(""));

        Assert.Throws<ArgumentNullException>(() => extractor.When(null!, typeof(DetailRecord)));
        Assert.Throws<ArgumentNullException>(() => extractor.When(_ => true, null!));
        Assert.Throws<ArgumentNullException>(() => extractor.Otherwise(null!));
    }


    [Fact]
    public void Registering_a_type_with_a_duplicate_index_throws()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(""));

        Assert.Throws<InvalidOperationException>(() => extractor.When(_ => true, typeof(DuplicateIndex)));
    }


    private sealed class DuplicateIndex
    {
        [FixedWidthField(0, 4)] public string A { get; set; } = string.Empty;
        [FixedWidthField(0, 4)] public string B { get; set; } = string.Empty;
    }


    [Fact]
    public async Task Stream_constructor_reads_records_and_dispose_releases_internal_reader()
    {
        var bytes = Encoding.UTF8.GetBytes(SampleFile);
        using var stream = new MemoryStream(bytes);
        var extractor = new FixedWidthMultiRecordExtractor(stream, options: null)
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .When(l => l[0] == 'T', typeof(TrailerRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();
        extractor.Dispose();

        Assert.Equal(4, records.Count);
        Assert.True(stream.CanRead);   // caller retains the stream; only the internal reader is released
    }


    [Fact]
    public async Task Custom_ValueParser_is_applied()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\n"))
        {
            ValueParser = (text, ctx) => string.Equals(ctx.PropertyName, nameof(DetailRecord.Name), StringComparison.Ordinal)
                ? "OVERRIDDEN"
                : FixedWidthConverter.DefaultParser(text, ctx),
        };
        extractor.When(l => l[0] == 'D', typeof(DetailRecord));

        var record = Assert.IsType<DetailRecord>(Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync()));

        Assert.Equal("OVERRIDDEN", record.Name);
    }


    [Fact]
    public async Task ExtractAsync_reports_progress_via_the_injected_timer()
    {
        var timer = new ManualProgressTimerCore();
        var sink = new CollectingProgress();
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(SampleFile))
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .When(l => l[0] == 'T', typeof(TrailerRecord));
        extractor.WithManualProgressTimer(timer);

        await foreach (var _ in extractor.ExtractAsync(sink, CancellationToken.None))
        {
            timer.Tick();
        }

        Assert.NotEmpty(sink.Reports);
        Assert.Equal(4, (int)sink.Reports.Max(r => r.CurrentItemCount));
        Assert.Equal(4, (int)sink.Reports.Max(r => r.CurrentLineNumber));
    }


    [Fact]
    public async Task ExtractAsync_from_Stream_reports_progress_via_the_injected_timer()
    {
        var timer = new ManualProgressTimerCore();
        var sink = new CollectingProgress();
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(SampleFile));
        using var extractor = new FixedWidthMultiRecordExtractor(stream, options: null)
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .When(l => l[0] == 'T', typeof(TrailerRecord));
        extractor.WithManualProgressTimer(timer);

        await foreach (var _ in extractor.ExtractAsync(sink, CancellationToken.None))
        {
            timer.Tick();
        }

        Assert.NotEmpty(sink.Reports);
        Assert.Equal(4, (int)sink.Reports.Max(r => r.CurrentItemCount));
    }


    [Fact]
    public async Task ExtractAsync_with_no_injected_timer_uses_the_base_timer()
    {
        using var extractor = NewExtractor(SampleFile);
        var sink = new CollectingProgress();

        var records = await extractor.ExtractAsync(sink, CancellationToken.None).ToListAsync();

        Assert.Equal(4, records.Count);

        // With no injected timer the base class's progress path still delivers the final report.
        Assert.Equal(4, Assert.IsType<FixedWidthReport>(sink.Reports.LastOrDefault()).CurrentItemCount);
    }


    [Fact]
    public async Task ExtractAsync_when_token_already_cancelled_reads_nothing()
    {
        using var extractor = NewExtractor(SampleFile);
        using var cts = new CancellationTokenSource();
        cts.Cancel();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
            await extractor.ExtractAsync(cts.Token).ToListAsync());
    }


    [Fact]
    public async Task ExtractAsync_cancelled_after_the_first_record_stops()
    {
        using var extractor = NewExtractor(SampleFile);
        using var cts = new CancellationTokenSource();
        var seen = 0;

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
        {
            await foreach (var _ in extractor.ExtractAsync(cts.Token))
            {
                seen++;
                cts.Cancel();
            }
        });

        Assert.Equal(1, seen);
    }


    [Fact]
    public async Task Logging_constructor_emits_start_and_completion_logs()
    {
        var logger = new CapturingLogger<FixedWidthMultiRecordExtractor>();
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(SampleFile), logger: logger)
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .Otherwise(typeof(TrailerRecord));   // fallback name is included in the start log

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(4, records.Count);
        Assert.Contains(logger.Messages, m => m.Contains("started", StringComparison.OrdinalIgnoreCase));
        Assert.Contains(logger.Messages, m => m.Contains("completed", StringComparison.OrdinalIgnoreCase));
    }


    [Fact]
    public async Task Stream_logging_constructor_reads_records()
    {
        var logger = new CapturingLogger<FixedWidthMultiRecordExtractor>();
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(SampleFile));
        using var extractor = new FixedWidthMultiRecordExtractor(stream, options: null, logger: logger)
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .When(l => l[0] == 'T', typeof(TrailerRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(4, records.Count);
    }


    private sealed class EncodedRecord
    {
        [FixedWidthField(0, 3)] public string Value { get; set; } = string.Empty;
    }


    [Fact]
    public async Task The_Encoding_option_decodes_the_stream_with_a_non_default_encoding()
    {
        // 0xE9 is 'é' in Latin-1 but an invalid lead byte under the default UTF-8.
        var latin1 = Encoding.GetEncoding("ISO-8859-1");
        var data = latin1.GetBytes("éXY\n");
        using var extractor = new FixedWidthMultiRecordExtractor(new MemoryStream(data), new FixedWidthMultiRecordExtractorOptions { Encoding = latin1 });
        extractor.Otherwise(typeof(EncodedRecord));

        var record = Assert.IsType<EncodedRecord>(Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync()));

        Assert.Equal("éXY", record.Value);   // UTF-8 (the default) would have produced a replacement char
    }


    [Fact]
    public async Task A_stream_with_a_UTF16_byte_order_mark_is_decoded_as_UTF16()
    {
        var bom = Encoding.Unicode.GetPreamble();
        var data = bom.Concat(Encoding.Unicode.GetBytes(SampleFile)).ToArray();
        using var extractor = new FixedWidthMultiRecordExtractor(new MemoryStream(data))
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .When(l => l[0] == 'T', typeof(TrailerRecord));

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(4, records.Count);
        Assert.Equal("John Smith", Assert.IsType<DetailRecord>(records[1]).Name);
    }


    [Fact]
    public void When_and_Otherwise_name_recordType_when_it_is_null()
    {
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(""));

        Assert.Equal("recordType", Assert.Throws<ArgumentNullException>(() => extractor.When(_ => true, null!)).ParamName);
        Assert.Equal("recordType", Assert.Throws<ArgumentNullException>(() => extractor.Otherwise(null!)).ParamName);
    }


    [Fact]
    public void Disposing_an_extractor_built_on_a_TextReader_leaves_that_reader_open()
    {
        using var reader = new StringReader(SampleFile);
        var extractor = new FixedWidthMultiRecordExtractor(reader);

        extractor.Dispose();

        Assert.Equal("H20260320", reader.ReadLine());
    }


    [Fact]
    public async Task A_disposed_extractor_cannot_be_enumerated()
    {
        var extractor = NewExtractor(SampleFile);

        extractor.Dispose();

        await Assert.ThrowsAsync<ObjectDisposedException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
    }


    [Fact]
    public void HasHeader_reflects_and_sets_HeaderLineCount()
    {
        using var none = new FixedWidthMultiRecordExtractor(new StringReader(""));
        using var two = new FixedWidthMultiRecordExtractor(new StringReader("")) { HeaderLineCount = 2 };
        using var off = new FixedWidthMultiRecordExtractor(new StringReader("")) { HasHeader = false };

        Assert.False(none.HasHeader);
        Assert.True(two.HasHeader);
        Assert.Equal(0, off.HeaderLineCount);
    }


    [Fact]
    public async Task Start_and_completion_logs_carry_the_configuration_and_the_counts()
    {
        var logger = new CapturingLogger<FixedWidthMultiRecordExtractor>();
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(SampleFile), logger: logger)
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .When(l => l[0] == 'T', typeof(TrailerRecord));

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal
        (
            new[]
            {
                "Multi-record extraction started. Rules=3, Fallback=(none), HeaderLineCount=0, UnmatchedLineHandling=ThrowException",
                "Multi-record extraction completed: 4 extracted, 0 skipped, 0 rejected, 4 lines read",
            },
            logger.Messages
        );
    }


    [Fact]
    public async Task Start_log_names_the_fallback_type_when_one_is_registered()
    {
        var logger = new CapturingLogger<FixedWidthMultiRecordExtractor>();
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader(SampleFile), logger: logger)
            .When(l => l[0] == 'H', typeof(HeaderRecord))
            .When(l => l[0] == 'D', typeof(DetailRecord))
            .Otherwise(typeof(TrailerRecord));

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Contains("Fallback=TrailerRecord,", logger.Messages[0], StringComparison.Ordinal);
    }


    [Fact]
    public void Options_accept_the_smallest_valid_values()
    {
        var options = new FixedWidthMultiRecordExtractorOptions { ReportingInterval = 1, MaximumItemCount = 1, SkipItemCount = 0 };

        Assert.Equal(1, options.ReportingInterval);
        Assert.Equal(1, options.MaximumItemCount);
        Assert.Equal(0, options.SkipItemCount);
    }


    [Fact]
    public void Options_reject_out_of_range_values_with_a_message_that_names_the_limit()
    {
        Assert.StartsWith("ReportingInterval must be 1 or greater.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthMultiRecordExtractorOptions { ReportingInterval = 0 }).Message, StringComparison.Ordinal);
        Assert.StartsWith("MaximumItemCount must be 1 or greater.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthMultiRecordExtractorOptions { MaximumItemCount = 0 }).Message, StringComparison.Ordinal);
        Assert.StartsWith("SkipItemCount cannot be negative.", Assert.Throws<ArgumentOutOfRangeException>(() => new FixedWidthMultiRecordExtractorOptions { SkipItemCount = -1 }).Message, StringComparison.Ordinal);
    }


    private sealed class CapturingLogger<T> : Microsoft.Extensions.Logging.ILogger<T>
    {
        public List<string> Messages { get; } = new();

        public IDisposable BeginScope<TState>(TState state)
            where TState : notnull => NoopScope.Instance;

        public bool IsEnabled(Microsoft.Extensions.Logging.LogLevel logLevel) => true;

        public void Log<TState>
        (
            Microsoft.Extensions.Logging.LogLevel logLevel,
            Microsoft.Extensions.Logging.EventId eventId,
            TState state,
            Exception? exception,
            Func<TState, Exception?, string> formatter
        ) => Messages.Add(formatter(state, exception));

        private sealed class NoopScope : IDisposable
        {
            public static readonly NoopScope Instance = new();

            public void Dispose()
            {
            }
        }
    }



    private sealed class CollectingProgress : IProgress<FixedWidthReport>
    {
        public List<FixedWidthReport> Reports { get; } = new();

        public void Report(FixedWidthReport value) => Reports.Add(value);
    }



    [Fact]
    public void DuplicateIndex_members_round_trip()
    {
        var record = new DuplicateIndex { A = "a", B = "b" };

        Assert.Equal(("a", "b"), (record.A, record.B));
    }



    [Fact]
    public void CapturingLogger_is_always_enabled_and_hands_out_a_disposable_scope()
    {
        // Pins the parts of the logger double the logging tests above never call.
        var logger = new CapturingLogger<FixedWidthMultiRecordExtractor>();

        using (logger.BeginScope("scope"))
        {
            Assert.True(logger.IsEnabled(Microsoft.Extensions.Logging.LogLevel.Trace));
        }

        Assert.Empty(logger.Messages);
    }
}
