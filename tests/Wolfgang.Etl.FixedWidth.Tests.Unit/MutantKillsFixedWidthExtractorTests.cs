using System.Diagnostics.CodeAnalysis;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins behaviour of <see cref="FixedWidthExtractor{TRecord}"/> that the Stryker run on #920 showed no
/// test observed: exception and log message text, byte-order-mark handling on a checkpointed stream,
/// non-seekable streams and disposal.
/// </summary>
public sealed class MutantKillsFixedWidthExtractorTests
{
    private const string PersonLine = "John      Smith     042";



    private sealed class Rec
    {
        [FixedWidthField(0, 3)]
        public string Code { get; set; } = string.Empty;



        [FixedWidthField(1, 5)]
        public int Value { get; set; }
    }



    private static byte[] Ascii(string s) => Encoding.ASCII.GetBytes(s);



    private static List<string> MessagesAt<T>(SpyLogger<T> logger, LogLevel level)
        => logger.Entries
            .Where(e => e.Level == level)
            .Select(e => e.Message)
            .ToList();



    // ------------------------------------------------------------------
    // Exception messages
    // ------------------------------------------------------------------

#pragma warning disable CS0618 // the obsolete setter is still shipped and must keep its message
    [Fact]
    public void A_negative_StartByteOffset_through_the_obsolete_setter_explains_the_value_cannot_be_negative()
    {
        using var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(Ascii("ABC00001\n")));

        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => extractor.StartByteOffset = -1);

        Assert.StartsWith("StartByteOffset cannot be negative.", ex.Message, StringComparison.Ordinal);
    }
#pragma warning restore CS0618



    [Fact]
    public void Reading_CurrentByteOffset_without_tracking_explains_how_to_enable_it()
    {
        using var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(Ascii("ABC00001\n")));

        var ex = Assert.Throws<InvalidOperationException>(() => extractor.CurrentByteOffset);

        Assert.Equal
        (
            "Byte-offset tracking is not enabled. Set TrackByteOffset (or StartByteOffset) and " +
            "construct the extractor from a Stream before reading CurrentByteOffset.",
            ex.Message
        );
    }



    [Fact]
    public async Task Tracking_byte_offsets_over_a_TextReader_explains_that_a_Stream_is_required()
    {
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new StringReader("ABC00001\n"),
            new FixedWidthExtractorOptions<Rec> { TrackByteOffset = true }
        );

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal
        (
            "Byte-offset tracking requires the Stream constructor — a caller-owned TextReader has no " +
            "addressable byte stream. Construct the extractor from a Stream to use TrackByteOffset / StartByteOffset.",
            ex.Message
        );
    }



    [Fact]
    public async Task Resuming_from_a_non_seekable_stream_explains_that_the_stream_must_be_seekable()
    {
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new NonSeekableStream(Ascii("ABC00001\nDEF00002\n")),
            new FixedWidthExtractorStreamOptions<Rec> { StartByteOffset = 9 }
        );

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal
        (
            "StartByteOffset requires a seekable stream.",
            ex.Message
        );
    }



    [Fact]
    public async Task A_schema_for_another_record_type_names_both_types_in_the_exception()
    {
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new StringReader("ABC00001\n"),
            new FixedWidthExtractorOptions<Rec> { Schema = FixedWidthSchema.For<PersonRecord>() }
        );

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal
        (
            $"The supplied Schema describes '{typeof(PersonRecord).FullName}' but this extractor is " +
            $"typed for '{typeof(Rec).FullName}'.",
            ex.Message
        );
    }



    [Fact]
    public async Task A_blank_line_under_the_default_policy_reports_its_line_number_and_empty_content()
    {
        using var extractor = new FixedWidthExtractor<PersonRecord>(new StringReader(PersonLine + "\n\n" + PersonLine));

        var ex = await Assert.ThrowsAsync<LineTooShortException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal("Blank line encountered at line 2.", ex.Message);
        Assert.Equal(string.Empty, ex.LineContent);
    }



    // ------------------------------------------------------------------
    // Disposal
    // ------------------------------------------------------------------

    [Fact]
    public async Task A_disposed_extractor_refuses_to_extract_even_from_a_reader_it_does_not_own()
    {
        // A caller-owned reader stays open, so only the extractor's own disposed state can refuse the call.
        var extractor = new FixedWidthExtractor<Rec>(new StringReader("ABC00001\n"));

        extractor.Dispose();

        await Assert.ThrowsAsync<ObjectDisposedException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );
    }



    [Fact]
    public async Task Disposing_a_resumed_extractor_leaves_the_callers_stream_open()
    {
        var stream = new MemoryStream(Ascii("ABC00001\nDEF00002\n"));
        var extractor = new FixedWidthExtractor<Rec>
        (
            stream,
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true, StartByteOffset = 9 }
        );

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
        extractor.Dispose();

        Assert.Equal("DEF", record.Code);
        Assert.True(stream.CanRead);
    }



    // ------------------------------------------------------------------
    // Byte-offset tracking and byte-order marks
    // ------------------------------------------------------------------

    [Fact]
    public async Task Byte_offsets_are_tracked_over_a_non_seekable_stream()
    {
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new NonSeekableStream(Ascii("ABC00001\nDEF00002\n")),
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true }
        );

        var offsets = new List<long>();
        await foreach (var _ in extractor.ExtractAsync(CancellationToken.None))
        {
            offsets.Add(extractor.CurrentByteOffset);
        }

        Assert.Equal(new long[] { 9, 18 }, offsets);
    }



    [Fact]
    public async Task Resuming_does_not_treat_bytes_at_the_checkpoint_as_a_byte_order_mark()
    {
        // In Latin-1 "ÿþ" is FF FE, the UTF-16 LE byte-order mark. The resumed reader must decode the
        // bytes at the checkpoint in the configured encoding, not switch to UTF-16 because of them.
        var latin1 = Encoding.GetEncoding("ISO-8859-1");
        var bytes = latin1.GetBytes("ABC00001\n\u00FF\u00FEC00002\n");
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new MemoryStream(bytes),
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true, StartByteOffset = 9, Encoding = latin1 }
        );

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal("\u00FF\u00FEC", record.Code);
        Assert.Equal(2, record.Value);
    }



    [Fact]
    public async Task The_configured_encodings_own_byte_order_mark_wins_over_a_longer_mark_it_prefixes()
    {
        // FF FE 00 00 is both the UTF-16 LE mark followed by a NUL char and the UTF-32 LE mark. With UTF-16 LE
        // configured, the reader skips only its own 2-byte preamble, so offsets count 2 bytes per char after it.
        var bytes = Encoding.Unicode.GetPreamble()
            .Concat(Encoding.Unicode.GetBytes("\0BC00001\n"))
            .ToArray();
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new MemoryStream(bytes),
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true, Encoding = Encoding.Unicode }
        );

        var offsets = new List<long>();
        await foreach (var _ in extractor.ExtractAsync(CancellationToken.None))
        {
            offsets.Add(extractor.CurrentByteOffset);
        }

        Assert.Equal(new long[] { 20 }, offsets);
    }



    [Fact]
    public async Task Resuming_after_a_UTF8_mark_keeps_the_callers_encoding_and_its_decoder_fallback()
    {
        // The configured UTF-8 has no preamble but throws on invalid bytes. The stream's UTF-8 mark names the
        // same encoding, so the caller's instance (and its throwing fallback) must decode the resumed text
        // rather than the default replacement-fallback UTF-8.
        var configured = new UTF8Encoding(encoderShouldEmitUTF8Identifier: false, throwOnInvalidBytes: true);
        var bytes = new byte[] { 0xEF, 0xBB, 0xBF }
            .Concat(Ascii("ABC00001\nD"))
            .Concat(new byte[] { 0xFF })
            .Concat(Ascii("F00002\n"))
            .ToArray();
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new MemoryStream(bytes),
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true, StartByteOffset = 12, Encoding = configured }
        );

        await Assert.ThrowsAsync<DecoderFallbackException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );
    }



    [Fact]
    public async Task Resuming_after_a_UTF32_big_endian_mark_decodes_big_endian()
    {
        var data = new UTF32Encoding(bigEndian: true, byteOrderMark: true);
        var bytes = data.GetPreamble()
            .Concat(data.GetBytes("ABC00001\nDEF00002\n"))
            .ToArray();
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new MemoryStream(bytes),
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true, StartByteOffset = 40, Encoding = Encoding.UTF8 }
        );

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal("DEF", record.Code);
        Assert.Equal(2, record.Value);
    }



    // ------------------------------------------------------------------
    // Obsolete setters and unrecognized policies
    // ------------------------------------------------------------------

#pragma warning disable CS0618 // the obsolete setter is still shipped and must keep working
    [Fact]
    public void The_obsolete_HasHeader_setter_maps_true_to_one_header_line_and_false_to_none()
    {
        using var extractor = new FixedWidthExtractor<Rec>(new StringReader(string.Empty));

        extractor.HasHeader = true;
        var withHeader = extractor.HeaderLineCount;
        extractor.HasHeader = false;

        Assert.Equal(1, withHeader);
        Assert.Equal(0, extractor.HeaderLineCount);
    }
#pragma warning restore CS0618



    [Fact]
    public async Task An_unrecognized_MalformedLineHandling_value_is_named_in_the_exception()
    {
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new StringReader("ABCxxxxx\n"),
            new FixedWidthExtractorOptions<Rec> { MalformedLineHandling = (MalformedLineHandling)99 }
        );

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal("Unexpected MalformedLineHandling value: 99", ex.Message);
    }



    [Fact]
    public async Task An_unrecognized_BlankLineHandling_value_is_named_in_the_exception()
    {
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new StringReader("ABC00001\n\nDEF00002\n"),
            new FixedWidthExtractorOptions<Rec> { BlankLineHandling = (BlankLineHandling)99 }
        );

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal("Unexpected BlankLineHandling value: 99", ex.Message);
    }



    // ------------------------------------------------------------------
    // Log messages
    // ------------------------------------------------------------------

    [Fact]
    public async Task A_validator_skip_without_a_reason_is_logged_as_no_reason_given()
    {
        var logger = new SpyLogger<FixedWidthExtractor<Rec>>();
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new StringReader("ABC00001\n"),
            new FixedWidthExtractorOptions<Rec> { RecordValidator = _ => ValidationResult.Skip() },
            logger
        );

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Contains
        (
            "Record at line 1 skipped by validator: (no reason given)",
            MessagesAt(logger, LogLevel.Debug)
        );
    }



    [Fact]
    public async Task A_validator_stop_without_a_reason_is_logged_as_no_reason_given()
    {
        var logger = new SpyLogger<FixedWidthExtractor<Rec>>();
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new StringReader("ABC00001\n"),
            new FixedWidthExtractorOptions<Rec> { RecordValidator = _ => ValidationResult.Stop() },
            logger
        );

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Contains
        (
            "Extraction stopped by validator at line 1: (no reason given)",
            MessagesAt(logger, LogLevel.Debug)
        );
    }



    [Fact]
    public async Task A_blank_line_spent_on_the_skip_budget_is_logged_with_the_budget()
    {
        var logger = new SpyLogger<FixedWidthExtractor<PersonRecord>>();
        using var extractor = new FixedWidthExtractor<PersonRecord>
        (
            new StringReader("\n" + PersonLine),
            new FixedWidthExtractorOptions<PersonRecord>
            {
                BlankLineHandling = BlankLineHandling.ReturnDefault,
                SkipItemCount = 1,
            },
            logger
        );

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Contains
        (
            "Blank line at line 1 counted toward skip budget (1/1)",
            MessagesAt(logger, LogLevel.Debug)
        );
    }

    [Fact]
    public async Task The_start_log_names_the_configured_separator_and_delimiter()
    {
        var logger = new SpyLogger<FixedWidthExtractor<PersonRecord>>();
        using var extractor = new FixedWidthExtractor<PersonRecord>
        (
            new StringReader(string.Empty),
            new FixedWidthExtractorOptions<PersonRecord>
            {
                HeaderLineCount = 1,
                FieldSeparator = '-',
                FieldDelimiter = "|",
                SkipItemCount = 2,
                MaximumItemCount = 5,
            },
            logger
        );

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal
        (
            "Extraction started for PersonRecord. HeaderLineCount=1, FieldSeparator=-, FieldDelimiter=|, " +
            "SkipItemCount=2, MaximumItemCount=5",
            MessagesAt(logger, LogLevel.Information)[0]
        );
    }



    [Fact]
    public async Task The_start_log_says_none_when_no_separator_or_delimiter_is_configured()
    {
        var logger = new SpyLogger<FixedWidthExtractor<PersonRecord>>();
        using var extractor = new FixedWidthExtractor<PersonRecord>
        (
            new StringReader(string.Empty),
            new FixedWidthExtractorOptions<PersonRecord> { MaximumItemCount = 5 },
            logger
        );

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal
        (
            "Extraction started for PersonRecord. HeaderLineCount=0, FieldSeparator=(none), FieldDelimiter=(none), " +
            "SkipItemCount=0, MaximumItemCount=5",
            MessagesAt(logger, LogLevel.Information)[0]
        );
    }



    [Fact]
    public async Task The_completion_and_field_map_logs_report_their_counts()
    {
        var logger = new SpyLogger<FixedWidthExtractor<PersonRecord>>();
        using var extractor = new FixedWidthExtractor<PersonRecord>(new StringReader(PersonLine), logger);

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();
        var information = MessagesAt(logger, LogLevel.Information);

        Assert.Equal
        (
            "Extraction completed for PersonRecord: 1 items extracted, 0 skipped, 1 lines read",
            information[information.Count - 1]
        );
        Assert.Contains
        (
            "Field map resolved for PersonRecord: 3 fields, ExpectedLineWidth=23, TotalColumnCount=3",
            MessagesAt(logger, LogLevel.Debug)
        );
    }



    [Fact]
    public async Task A_parsed_record_is_logged_with_its_one_based_item_number()
    {
        var logger = new SpyLogger<FixedWidthExtractor<PersonRecord>>();
        using var extractor = new FixedWidthExtractor<PersonRecord>(new StringReader(PersonLine), logger);

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Contains
        (
            "Parsed record at line 1 (item #1)",
            MessagesAt(logger, LogLevel.Debug)
        );
    }



    [Fact]
    public async Task A_skipped_blank_line_is_logged_at_debug()
    {
        var logger = new SpyLogger<FixedWidthExtractor<PersonRecord>>();
        using var extractor = new FixedWidthExtractor<PersonRecord>
        (
            new StringReader(PersonLine + "\n\n" + PersonLine),
            new FixedWidthExtractorOptions<PersonRecord> { BlankLineHandling = BlankLineHandling.Skip },
            logger
        );

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Contains
        (
            "Blank line at line 2 skipped (BlankLineHandling=Skip)",
            MessagesAt(logger, LogLevel.Debug)
        );
    }



    [Fact]
    public async Task A_blank_line_returned_as_default_is_logged_with_its_one_based_item_number()
    {
        var logger = new SpyLogger<FixedWidthExtractor<PersonRecord>>();
        using var extractor = new FixedWidthExtractor<PersonRecord>
        (
            new StringReader("\n" + PersonLine),
            new FixedWidthExtractorOptions<PersonRecord> { BlankLineHandling = BlankLineHandling.ReturnDefault },
            logger
        );

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Contains
        (
            "Blank line at line 1 yielded as default PersonRecord (BlankLineHandling=ReturnDefault, item #1)",
            MessagesAt(logger, LogLevel.Debug)
        );
    }



    // ------------------------------------------------------------------
    // Helpers
    // ------------------------------------------------------------------

    /// <summary>A read-only stream that reports <see cref="Stream.CanSeek"/> as false.</summary>
    [ExcludeFromCodeCoverage] // test double: members the tests must never reach
    private sealed class NonSeekableStream : Stream
    {
        private readonly MemoryStream _inner;



        public NonSeekableStream(byte[] data)
        {
            _inner = new MemoryStream(data);
        }



        public override bool CanRead => true;



        public override bool CanSeek => false;



        public override bool CanWrite => false;



        public override long Length => throw new NotSupportedException();



        public override long Position
        {
            get => throw new NotSupportedException();
            set => throw new NotSupportedException();
        }



        public override void Flush()
        {
        }



        public override int Read(byte[] buffer, int offset, int count) => _inner.Read(buffer, offset, count);



        public override long Seek(long offset, SeekOrigin origin) => throw new NotSupportedException();



        public override void SetLength(long value) => throw new NotSupportedException();



        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();



        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                _inner.Dispose();
            }

            base.Dispose(disposing);
        }
    }
}
