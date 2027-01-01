using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Enums;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Tests for the class-named <see cref="EtlPipelineFixedWidthExtensions"/> source factories and sink
/// terminators that hang fixed-width extraction/loading off the generic <see cref="EtlPipeline"/> chain
/// (issue #253). Pipeline operators are supplied as inline <c>Through</c> stages so the tests take no
/// dependency on the LINQ-flavored operators shipped by <c>Wolfgang.Etl.Transformers</c>. Assertions are
/// newline-agnostic (records are round-tripped, or text is normalized) so they hold on every platform.
/// </summary>
public sealed class EtlPipelineFixedWidthExtensionsTests : IDisposable
{
    private readonly string _tempDir;


    public EtlPipelineFixedWidthExtensionsTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "etl-fixedwidth-pipeline-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
    }


    public void Dispose()
    {
        try
        {
            Directory.Delete(_tempDir, recursive: true);
        }
        catch (IOException)
        {
            // Best-effort cleanup only. A leaked handle is caught by the exclusive-open checks in the
            // file-handle release tests (AssertReleased), not here: this catch would swallow it.
        }
    }


    [Fact]
    public async Task Extractor_from_path_through_two_stages_to_Loader_path_round_trips_records()
    {
        var source = WriteTempFile
        (
            "source.txt",
            Content(("Alice", "Smith", 30), ("Bob", "Jones", 25), ("Carol", "White", 35))
        );
        var target = Path.Combine(_tempDir, "target.txt");

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .Through(FilterAdults)
            .Through(UppercaseLastNames)
            .FixedWidthLoader<PersonRecord>(target)
            .RunAsync();

        var written = await ExtractAllAsync(target);

        Assert.Equal
        (
            new[]
            {
                new PersonRecord { FirstName = "Alice", LastName = "SMITH", Age = 30 },
                new PersonRecord { FirstName = "Carol", LastName = "WHITE", Age = 35 },
            },
            written
        );
    }


    [Fact]
    public async Task Extractor_from_stream_and_Loader_to_writer_leave_caller_resources_open()
    {
        using var sourceStream = StreamOver(Content(("Alice", "Smith", 30)));
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(sourceStream)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        Assert.Equal("Alice     Smith     030", Normalize(targetWriter.ToString()).TrimEnd('\n'));

        // Caller-owned resources are left open — the stream is still readable and the writer still writable.
        Assert.True(sourceStream.CanRead);
        targetWriter.Write("still-open");
    }


    [Fact]
    public async Task Extractor_from_reader_and_Loader_to_stream_round_trips_and_leaves_stream_open()
    {
        using var reader = ReaderOver(Content(("Alice", "Smith", 30), ("Bob", "Jones", 25)));
        using var targetStream = new MemoryStream();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(reader)
            .FixedWidthLoader<PersonRecord>(targetStream)
            .Encoding(Utf8NoBom)
            .RunAsync();

        Assert.True(targetStream.CanWrite, "the loader must leave the caller-owned stream open");
        Assert.Equal
        (
            "Alice     Smith     030\nBob       Jones     025",
            Normalize(Utf8NoBom.GetString(targetStream.ToArray())).TrimEnd('\n')
        );
    }


    [Fact]
    public async Task Extractor_from_existing_instance_runs_and_is_not_disposed_by_the_pipeline()
    {
        using var reader = ReaderOver(Content(("Alice", "Smith", 30)));
        using var extractor = new FixedWidthExtractor<PersonRecord>(reader);
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(extractor)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        Assert.Equal("Alice     Smith     030", Normalize(targetWriter.ToString()).TrimEnd('\n'));

        // The caller still owns the extractor: running it again must not throw ObjectDisposedException.
        // (The reader is already at its end, so the second run yields nothing.)
        var secondRun = await ToListAsync(extractor.ExtractAsync(System.Threading.CancellationToken.None));

        Assert.Empty(secondRun);
    }




    [Fact]
    public async Task Extractor_from_existing_instance_configured_through_the_builder_keeps_the_callers_own_settings()
    {
        // A caller-supplied extractor is already configured (MalformedLineHandling); the builder must copy only the
        // members configured through it (HeaderLineCount) rather than apply a whole record over the caller's settings.
        using var reader = ReaderOver("HEADER LINE\n" + Content(("Alice", "Smith", 30)));
        var extractor = new FixedWidthExtractor<PersonRecord>
        (
            reader,
            new FixedWidthExtractorOptions<PersonRecord> { MalformedLineHandling = MalformedLineHandling.Skip }
        );
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(extractor)
            .HeaderLineCount(1)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        Assert.Equal(1, extractor.HeaderLineCount);
        Assert.Equal(MalformedLineHandling.Skip, extractor.MalformedLineHandling);
        Assert.Equal("Alice     Smith     030", Normalize(targetWriter.ToString()).TrimEnd('\n'));
    }


    [Fact]
    public async Task Header_separator_and_delimiter_setters_round_trip_through_a_file()
    {
        // Start from a plain fixed-width source; the loader emits the header/separator/delimited form and
        // the second extractor reads it back with matching configuration — no hand-authored layout.
        var source = WriteTempFile("plain.txt", Content(("Alice", "Smith", 30), ("Bob", "Jones", 25)));
        var target = Path.Combine(_tempDir, "delimited-out.txt");

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .FixedWidthLoader<PersonRecord>(target)
            .WriteHeader(true)
            .FieldSeparator('-')
            .FieldDelimiter(" | ")
            .RunAsync();

        // Read the output back with the matching header/separator/delimiter configuration.
        var records = await ToListAsync
        (
            EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(target)
                .HasHeader(true)
                .FieldSeparator('-')
                .FieldDelimiter(" | ")
                .AsAsyncEnumerable()
        );

        Assert.Equal
        (
            new[]
            {
                new PersonRecord { FirstName = "Alice", LastName = "Smith", Age = 30 },
                new PersonRecord { FirstName = "Bob", LastName = "Jones", Age = 25 },
            },
            records
        );
    }


    [Fact]
    public async Task Extractor_MalformedLineHandling_Skip_and_BlankLineHandling_Skip_drop_bad_lines()
    {
        // A too-short line and a blank line sit among the valid records.
        var source = WriteTempFile
        (
            "messy.txt",
            "Alice     Smith     030\nshort\n\nCarol     White     035\n"
        );
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .MalformedLineHandling(MalformedLineHandling.Skip)
            .BlankLineHandling(BlankLineHandling.Skip)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        Assert.Equal
        (
            "Alice     Smith     030\nCarol     White     035",
            Normalize(targetWriter.ToString()).TrimEnd('\n')
        );
    }


    [Fact]
    public async Task Extractor_LineFilter_RecordValidator_and_ValueParser_setters_apply()
    {
        var source = WriteTempFile
        (
            "filtered.txt",
            "#comment  ignore     000\nAlice     Smith     030\nBob       Jones     025\n"
        );
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .LineFilter(line => line.StartsWith("#", StringComparison.Ordinal) ? LineAction.Skip : LineAction.Process)
            .RecordValidator(p => p.Age >= 30 ? ValidationResult.Accept() : ValidationResult.Skip("under 30"))
            .ValueParser(FixedWidthConverter.DefaultParser)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        // The comment line is filtered, Bob is rejected by the validator; only Alice survives.
        Assert.Equal("Alice     Smith     030", Normalize(targetWriter.ToString()).TrimEnd('\n'));
    }


    [Fact]
    public async Task Loader_setters_including_dry_run_and_converters_are_applied()
    {
        var source = WriteTempFile("dry.txt", Content(("Alice", "Smith", 30)));
        var target = Path.Combine(_tempDir, "dry-out.txt");
        var valueCalls = 0;
        var headerCalls = 0;

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .FixedWidthLoader<PersonRecord>(target)
            .WriteHeader(true)
            .ValueConverter((value, context) =>
            {
                valueCalls++;
                return FixedWidthConverter.Strict(value, context);
            })
            .HeaderConverter((header, context) =>
            {
                headerCalls++;
                return FixedWidthConverter.StrictHeader(header, context);
            })
            .FieldSeparator(null)
            .FieldDelimiter(null)
            .IsDryRun(true)
            .RunAsync();

        // A dry run validates but writes nothing: the target is never opened, so it is not created.
        Assert.False(File.Exists(target));

        // The configured converters, not the defaults, did the validation.
        Assert.Equal(3, valueCalls);
        Assert.Equal(3, headerCalls);
    }


    [Fact]
    public async Task A_dry_run_leaves_an_existing_target_file_untouched()
    {
        var source = WriteTempFile("dry-keep.txt", Content(("Alice", "Smith", 30)));
        var target = WriteTempFile("dry-keep-out.txt", "YESTERDAY\n");
        var before = File.ReadAllBytes(target);

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .FixedWidthLoader<PersonRecord>(target)
            .IsDryRun(true)
            .RunAsync();

        Assert.Equal(before, File.ReadAllBytes(target));
    }



    [Fact]
    public async Task Loader_Encoding_setter_binds_the_output_stream_encoding()
    {
        var source = WriteTempFile("enc.txt", Content(("Alice", "Smith", 30)));
        var target = Path.Combine(_tempDir, "enc-out.txt");

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .FixedWidthLoader<PersonRecord>(target)
            .Encoding(new UTF8Encoding(encoderShouldEmitUTF8Identifier: true))
            .RunAsync();

        var bytes = File.ReadAllBytes(target);

        Assert.True
        (
            bytes.Length >= 3 && bytes[0] == 0xEF && bytes[1] == 0xBB && bytes[2] == 0xBF,
            "Expected a UTF-8 BOM, proving the loader used the configured encoding to open the file."
        );
    }


    [Fact]
    public async Task Extractor_Encoding_setter_binds_the_input_stream_encoding()
    {
        // Write the source as UTF-16 so a mismatched decode would corrupt it.
        var utf16 = new UnicodeEncoding(bigEndian: false, byteOrderMark: true);
        var target = Path.Combine(_tempDir, "utf16.txt");
        File.WriteAllText(target, Content(("Alice", "Smith", 30)), utf16);

        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(target)
            .Encoding(utf16)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        Assert.Equal("Alice     Smith     030", Normalize(targetWriter.ToString()).TrimEnd('\n'));
    }


    [Fact]
    public async Task Path_based_source_and_sink_release_their_file_handles_after_a_successful_run()
    {
        var source = WriteTempFile("release.txt", Content(("Alice", "Smith", 30)));
        var target = Path.Combine(_tempDir, "release-out.txt");

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .FixedWidthLoader<PersonRecord>(target)
            .RunAsync();

        AssertReleased(source);
        AssertReleased(target);
    }


    [Fact]
    public async Task Path_based_source_and_sink_release_their_file_handles_after_a_faulted_run()
    {
        var source = WriteTempFile("fault.txt", Content(("Alice", "Smith", 30)));
        var target = Path.Combine(_tempDir, "fault-out.txt");

        var run = EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .Through(ThrowOnFirst)
            .FixedWidthLoader<PersonRecord>(target)
            .RunAsync();

        await Assert.ThrowsAsync<InvalidOperationException>(() => run);

        // Both the reader and the eagerly opened writer must be released even though the pipeline threw.
        AssertReleased(source);
        AssertReleased(target);
    }


    [Fact]
    public void First_pipeline_operator_narrows_the_builder_off_the_configuration_surface()
    {
        var source = WriteTempFile("narrow.txt", Content(("Alice", "Smith", 30)));

        var builder = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source);
        IEtlPipeline<PersonRecord> narrowed = builder.Through(FilterAdults);

        Assert.False(narrowed is IFixedWidthExtractorBuilder<PersonRecord>);
    }


    [Fact]
    public void Configuring_the_extractor_after_it_is_materialized_throws()
    {
        var source = WriteTempFile("late.txt", Content(("Alice", "Smith", 30)));

        var builder = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source);
        _ = builder.Through(FilterAdults);

        Assert.Throws<InvalidOperationException>(() => builder.HeaderLineCount(1));
        Assert.Throws<InvalidOperationException>(() => builder.Encoding(Utf8NoBom));
    }


    [Fact]
    public void Extractor_factories_reject_null_arguments()
    {
        var pipeline = EtlPipeline.Create();

        // Null receiver — every overload.
        Assert.Throws<ArgumentNullException>(() => ((EtlPipeline)null!).FixedWidthExtractor<PersonRecord>("x.txt"));
        Assert.Throws<ArgumentNullException>(() => ((EtlPipeline)null!).FixedWidthExtractor<PersonRecord>(Stream.Null));
        Assert.Throws<ArgumentNullException>(() => ((EtlPipeline)null!).FixedWidthExtractor<PersonRecord>(TextReader.Null));
        Assert.Throws<ArgumentNullException>(() => ((EtlPipeline)null!).FixedWidthExtractor<PersonRecord>(new FixedWidthExtractor<PersonRecord>(TextReader.Null)));

        // Null argument — every overload.
        Assert.Throws<ArgumentNullException>(() => pipeline.FixedWidthExtractor<PersonRecord>((string)null!));
        Assert.Throws<ArgumentNullException>(() => pipeline.FixedWidthExtractor<PersonRecord>((Stream)null!));
        Assert.Throws<ArgumentNullException>(() => pipeline.FixedWidthExtractor<PersonRecord>((TextReader)null!));
        Assert.Throws<ArgumentNullException>(() => pipeline.FixedWidthExtractor<PersonRecord>((FixedWidthExtractor<PersonRecord>)null!));
    }


    [Fact]
    public void Loader_terminators_reject_null_arguments()
    {
        var source = WriteTempFile("guard.txt", Content(("Alice", "Smith", 30)));
        var pipeline = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source);

        // Null receiver — every overload.
        Assert.Throws<ArgumentNullException>(() => ((IEtlPipeline<PersonRecord>)null!).FixedWidthLoader<PersonRecord>("x.txt"));
        Assert.Throws<ArgumentNullException>(() => ((IEtlPipeline<PersonRecord>)null!).FixedWidthLoader<PersonRecord>(Stream.Null));
        Assert.Throws<ArgumentNullException>(() => ((IEtlPipeline<PersonRecord>)null!).FixedWidthLoader<PersonRecord>(TextWriter.Null));

        // Null argument — every overload.
        Assert.Throws<ArgumentNullException>(() => pipeline.FixedWidthLoader<PersonRecord>((string)null!));
        Assert.Throws<ArgumentNullException>(() => pipeline.FixedWidthLoader<PersonRecord>((Stream)null!));
        Assert.Throws<ArgumentNullException>(() => pipeline.FixedWidthLoader<PersonRecord>((TextWriter)null!));
    }


    [Fact]
    public void Extractor_and_loader_setters_reject_null_delegates_and_encodings()
    {
        var source = WriteTempFile("nulls.txt", Content(("Alice", "Smith", 30)));
        var extractor = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source);

        Assert.Throws<ArgumentNullException>(() => extractor.Encoding(null!));
        Assert.Throws<ArgumentNullException>(() => extractor.LineFilter(null!));
        Assert.Throws<ArgumentNullException>(() => extractor.RecordValidator(null!));
        Assert.Throws<ArgumentNullException>(() => extractor.ValueParser(null!));

        var loader = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source).FixedWidthLoader<PersonRecord>(new StringWriter());

        Assert.Throws<ArgumentNullException>(() => loader.Encoding(null!));
        Assert.Throws<ArgumentNullException>(() => loader.ValueConverter(null!));
        Assert.Throws<ArgumentNullException>(() => loader.HeaderConverter(null!));
    }


    [Fact]
    public void Dispose_when_the_temp_directory_is_already_gone_swallows_the_IOException()
    {
        // Directory.Delete on a missing path throws DirectoryNotFoundException (an IOException) on every OS,
        // so this exercises the best-effort cleanup path deterministically; on Linux a leaked handle never
        // makes the delete itself throw, which left the catch block unexecuted in CI.
        var sut = new EtlPipelineFixedWidthExtensionsTests();
        Directory.Delete(sut._tempDir, recursive: true);

        var exception = Record.Exception(sut.Dispose);

        Assert.Null(exception);
    }


    // ------------------------------------------------------------------
    // Schema, error sink and byte-offset builder methods
    // ------------------------------------------------------------------

    [Fact]
    public async Task Schema_setters_apply_a_code_defined_layout_on_both_ends()
    {
        var source = WriteTempFile("schema.txt", Content(("Alice", "Smith", 30)));
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .Schema(FirstNameOnly())
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .Schema(FirstNameOnly())
            .RunAsync();

        Assert.Equal("Alice     ", Normalize(targetWriter.ToString()).TrimEnd('\n'));
    }


    [Fact]
    public async Task OnError_setter_reports_each_skipped_line()
    {
        var source = WriteTempFile("onerror.txt", Content(("Alice", "Smith", 30)) + "short\n");
        var errors = new List<FixedWidthError>();
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .MalformedLineHandling(MalformedLineHandling.Skip)
            .OnError(errors.Add)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        var error = Assert.Single(errors);
        Assert.Equal("short", error.RawContent);
    }


    [Fact]
    public async Task StartByteOffset_on_a_path_source_resumes_from_the_checkpoint()
    {
        // Each line is 24 bytes (23 characters and a newline), so offset 24 is the start of Bob's line.
        var source = WriteTempFile("resume.txt", Content(("Alice", "Smith", 30), ("Bob", "Jones", 25)));
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .TrackByteOffset(true)
            .StartByteOffset(24)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        Assert.Equal("Bob       Jones     025", Normalize(targetWriter.ToString()).TrimEnd('\n'));
        AssertReleased(source);
    }


    [Fact]
    public async Task TrackByteOffset_on_a_reader_source_fails_when_the_pipeline_runs()
    {
        using var reader = ReaderOver(Content(("Alice", "Smith", 30)));
        using var targetWriter = new StringWriter();

        var run = EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(reader)
            .TrackByteOffset(true)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .RunAsync();

        await Assert.ThrowsAsync<InvalidOperationException>(() => run);
    }


    [Fact]
    public void StartByteOffset_rejects_a_negative_offset()
    {
        using var reader = ReaderOver(Content(("Alice", "Smith", 30)));
        var builder = EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(reader);

        Assert.Throws<ArgumentOutOfRangeException>(() => builder.StartByteOffset(-1));
    }


    [Fact]
    public async Task Schema_OnError_and_byte_offset_setters_apply_to_an_existing_extractor()
    {
        using var stream = StreamOver(Content(("Alice", "Smith", 30), ("Bob", "Jones", 25)) + "short\n");
        using var extractor = new FixedWidthExtractor<PersonRecord>(stream, new FixedWidthExtractorStreamOptions<PersonRecord> { MalformedLineHandling = MalformedLineHandling.Skip });
        var errors = new List<FixedWidthError>();
        using var targetWriter = new StringWriter();

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(extractor)
            .Schema(FirstNameOnly())
            .OnError(errors.Add)
            .TrackByteOffset(true)
            .StartByteOffset(24)
            .FixedWidthLoader<PersonRecord>(targetWriter)
            .Schema(FirstNameOnly())
            .RunAsync();

        // Resumed past Alice; "short" is too short for the 10-character field, so it is skipped
        // and reported through the OnError callback set on the builder.
        Assert.Equal("Bob       ", Normalize(targetWriter.ToString()).TrimEnd('\n'));
        Assert.Equal("short", Assert.Single(errors).RawContent);
        Assert.Equal(48 + 6, extractor.CurrentByteOffset);
    }


    [Fact]
    public async Task HasHeader_false_reads_the_first_line_as_a_record()
    {
        var source = WriteTempFile("no-header.txt", Content(("Alice", "Smith", 30), ("Bob", "Jones", 25)));

        var records = await ToListAsync
        (
            EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(source)
                .HasHeader(false)
                .AsAsyncEnumerable()
        );

        Assert.Equal(new[] { "Alice", "Bob" }, records.Select(r => r.FirstName));
    }


    [Fact]
    public void Builder_guards_name_the_argument_they_reject()
    {
        var source = WriteTempFile("names.txt", Content(("Alice", "Smith", 30)));
        var extractor = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source);
        var loader = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source).FixedWidthLoader<PersonRecord>(new StringWriter());

        Assert.Equal("filter", Assert.Throws<ArgumentNullException>(() => extractor.LineFilter(null!)).ParamName);
        Assert.Equal("parser", Assert.Throws<ArgumentNullException>(() => extractor.ValueParser(null!)).ParamName);
        Assert.Equal("converter", Assert.Throws<ArgumentNullException>(() => loader.ValueConverter(null!)).ParamName);
        Assert.Equal("converter", Assert.Throws<ArgumentNullException>(() => loader.HeaderConverter(null!)).ParamName);

        var negative = Assert.Throws<ArgumentOutOfRangeException>(() => extractor.StartByteOffset(-1));
        Assert.Equal("offset", negative.ParamName);
        Assert.StartsWith("StartByteOffset cannot be negative.", negative.Message, StringComparison.Ordinal);
    }


    [Fact]
    public void StartByteOffset_accepts_zero()
    {
        var source = WriteTempFile("zero.txt", Content(("Alice", "Smith", 30)));

        var builder = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source);

        Assert.Same(builder, builder.StartByteOffset(0));
    }


    [Fact]
    public void Configuring_a_materialized_extractor_says_why_it_cannot()
    {
        var source = WriteTempFile("late-message.txt", Content(("Alice", "Smith", 30)));
        var builder = EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source);
        _ = builder.Through(FilterAdults);

        var ex = Assert.Throws<InvalidOperationException>(() => builder.HeaderLineCount(1));

        Assert.Equal
        (
            "The extractor has already been materialized by a pipeline operator; configuration setters can no longer be applied.",
            ex.Message
        );
    }


    [Fact]
    public async Task Setting_the_same_member_twice_on_an_existing_extractor_applies_the_last_value()
    {
        using var reader = ReaderOver("HEADER LINE\n" + Content(("Alice", "Smith", 30)));
        using var extractor = new FixedWidthExtractor<PersonRecord>(reader);

        await ToListAsync
        (
            EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(extractor)
                .HeaderLineCount(2)
                .HeaderLineCount(1)
                .AsAsyncEnumerable()
        );

        Assert.Equal(1, extractor.HeaderLineCount);
    }


    [Fact]
    public async Task Every_member_set_through_the_builder_is_applied_to_an_existing_extractor()
    {
        Func<string, LineAction> filter = _ => LineAction.Process;
        Func<PersonRecord, ValidationResult> validator = _ => ValidationResult.Accept();
        FixedWidthValueParser parser = (text, context) => FixedWidthConverter.DefaultParser(text, context);
        var schema = FirstNameOnly();
        using var stream = new MemoryStream();
        using var extractor = new FixedWidthExtractor<PersonRecord>(stream, new FixedWidthExtractorStreamOptions<PersonRecord>());

        await ToListAsync
        (
            EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(extractor)
                .MalformedLineHandling(MalformedLineHandling.Skip)
                .BlankLineHandling(BlankLineHandling.Skip)
                .LineFilter(filter)
                .RecordValidator(validator)
                .ValueParser(parser)
                .FieldSeparator('-')
                .FieldDelimiter("|")
                .Schema(schema)
                .TrackByteOffset(true)
                .AsAsyncEnumerable()
        );

        Assert.Equal(MalformedLineHandling.Skip, extractor.MalformedLineHandling);
        Assert.Equal(BlankLineHandling.Skip, extractor.BlankLineHandling);
        Assert.Same(filter, extractor.LineFilter);
        Assert.Same(validator, extractor.RecordValidator);
        Assert.Same(parser, extractor.ValueParser);
        Assert.Equal('-', extractor.FieldSeparator);
        Assert.Equal("|", extractor.FieldDelimiter);
        Assert.Same(schema, extractor.Schema);
        Assert.True(extractor.TrackByteOffset);
    }


    [Fact]
    public async Task Members_not_set_through_the_builder_keep_the_existing_extractors_values()
    {
        Func<string, LineAction> filter = _ => LineAction.Process;
        Func<PersonRecord, ValidationResult> validator = _ => ValidationResult.Accept();
        FixedWidthValueParser parser = (text, context) => FixedWidthConverter.DefaultParser(text, context);
        var schema = FirstNameOnly();
        using var stream = new MemoryStream();
        using var extractor = new FixedWidthExtractor<PersonRecord>
        (
            stream,
            new FixedWidthExtractorStreamOptions<PersonRecord>
            {
                BlankLineHandling = BlankLineHandling.Skip,
                LineFilter = filter,
                RecordValidator = validator,
                ValueParser = parser,
                FieldSeparator = '-',
                FieldDelimiter = "|",
                Schema = schema,
                TrackByteOffset = true,
            }
        );

        await ToListAsync
        (
            EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(extractor)
                .AsAsyncEnumerable()
        );

        Assert.Equal(BlankLineHandling.Skip, extractor.BlankLineHandling);
        Assert.Same(filter, extractor.LineFilter);
        Assert.Same(validator, extractor.RecordValidator);
        Assert.Same(parser, extractor.ValueParser);
        Assert.Equal('-', extractor.FieldSeparator);
        Assert.Equal("|", extractor.FieldDelimiter);
        Assert.Same(schema, extractor.Schema);
        Assert.True(extractor.TrackByteOffset);
    }


    [Fact]
    public async Task TrackByteOffset_alone_on_a_path_source_runs()
    {
        var source = WriteTempFile("track.txt", Content(("Alice", "Smith", 30)));

        var records = await ToListAsync
        (
            EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(source)
                .TrackByteOffset(true)
                .AsAsyncEnumerable()
        );

        Assert.Equal("Alice", Assert.Single(records).FirstName);
        AssertReleased(source);
    }


    [Fact]
    public async Task StartByteOffset_alone_on_a_path_source_resumes_from_the_checkpoint()
    {
        var source = WriteTempFile("resume-only.txt", Content(("Alice", "Smith", 30), ("Bob", "Jones", 25)));

        var records = await ToListAsync
        (
            EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(source)
                .StartByteOffset(24)
                .AsAsyncEnumerable()
        );

        Assert.Equal("Bob", Assert.Single(records).FirstName);
    }


    [Fact]
    public async Task A_path_source_with_a_UTF16_byte_order_mark_is_decoded_as_UTF16()
    {
        var source = Path.Combine(_tempDir, "utf16-bom.txt");
        File.WriteAllText(source, Content(("Alice", "Smith", 30)), new UnicodeEncoding(bigEndian: false, byteOrderMark: true));

        var records = await ToListAsync
        (
            EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(source)
                .AsAsyncEnumerable()
        );

        Assert.Equal(new PersonRecord { FirstName = "Alice", LastName = "Smith", Age = 30 }, Assert.Single(records));
    }


    [Fact]
    public async Task A_path_sink_replaces_an_existing_file()
    {
        var target = WriteTempFile("existing-out.txt", "OLD CONTENT THAT MUST GO\n");
        using var reader = ReaderOver(Content(("Alice", "Smith", 30)));

        await EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(reader)
            .FixedWidthLoader<PersonRecord>(target)
            .RunAsync();

        Assert.Equal("Alice     Smith     030", Normalize(File.ReadAllText(target)).TrimEnd('\n'));
    }


    private static FixedWidthSchema FirstNameOnly()
        => new FixedWidthSchemaBuilder<PersonRecord>()
            .Field(r => r.FirstName, 0, 10)
            .Build();


    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);


    private static string Line(string first, string last, int age)
        => string.Format(CultureInfo.InvariantCulture, "{0,-10}{1,-10}{2:000}", first, last, age);


    private static string Content(params (string First, string Last, int Age)[] people)
        => string.Concat(people.Select(p => Line(p.First, p.Last, p.Age) + "\n"));


    private static string Normalize(string text) => text.Replace("\r\n", "\n").Replace("\r", "\n");


    private async Task<IReadOnlyList<PersonRecord>> ExtractAllAsync(string path)
        => await ToListAsync(EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(path).AsAsyncEnumerable());


    private static async Task<IReadOnlyList<PersonRecord>> ToListAsync(IAsyncEnumerable<PersonRecord> source)
    {
        var list = new List<PersonRecord>();
        await foreach (var item in source.ConfigureAwait(false))
        {
            list.Add(item);
        }

        return list;
    }


    private static async IAsyncEnumerable<PersonRecord> FilterAdults(IAsyncEnumerable<PersonRecord> source)
    {
        await foreach (var person in source.ConfigureAwait(false))
        {
            if (person.Age >= 30)
            {
                yield return person;
            }
        }
    }


    private static async IAsyncEnumerable<PersonRecord> UppercaseLastNames(IAsyncEnumerable<PersonRecord> source)
    {
        await foreach (var person in source.ConfigureAwait(false))
        {
            yield return person with { LastName = person.LastName.ToUpperInvariant() };
        }
    }


    // Faults on the first record the stage pulls. Built from a projection rather than an
    // async iterator: an iterator whose loop always throws never reaches its end.
    private static IAsyncEnumerable<PersonRecord> ThrowOnFirst(IAsyncEnumerable<PersonRecord> source) =>
        source.Select(ThrowBoom);



    private static PersonRecord ThrowBoom(PersonRecord _) => throw new InvalidOperationException("boom");


    // An exclusive open (FileShare.None) fails with IOException on every OS while any other handle to
    // the file is still open, unlike File.Delete, which succeeds on an open file on Linux and macOS.
    private static void AssertReleased(string path)
    {
        var exception = Record.Exception(() =>
        {
            using var stream = new FileStream(path, FileMode.Open, FileAccess.ReadWrite, FileShare.None);
        });

        Assert.Null(exception);
    }


    private string WriteTempFile(string name, string content)
    {
        var path = Path.Combine(_tempDir, name);
        File.WriteAllText(path, content, Utf8NoBom);
        return path;
    }


    private static MemoryStream StreamOver(string content) => new(Utf8NoBom.GetBytes(content));


    private static StreamReader ReaderOver(string content) => new(StreamOver(content), Utf8NoBom);
}
