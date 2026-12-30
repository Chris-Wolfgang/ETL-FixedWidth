using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

// Several tests here configure the stage through the init properties that #914 marked [Obsolete]
// in favour of the options records. They keep covering that path until the removal wave (#373)
// deletes it; the options-record path has its own tests in FixedWidthOptionsFormatSettingsTests.
#pragma warning disable CS0618 // Type or member is obsolete

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Regression tests for resource and state lifecycle defects found by the 2026-12-17 thorough review:
/// path pipelines holding file handles after a failed run or at composition time (#779), a dry-run
/// loader writing a BOM on Dispose (#784) and the data reader exposing a half-overwritten row (#788).
/// </summary>
public sealed class ResourceLifecycleRegressionTests : IDisposable
{
    private readonly string _tempDir;



    public ResourceLifecycleRegressionTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "etl-fixedwidth-lifecycle-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
    }



    public void Dispose()
    {
        Directory.Delete(_tempDir, recursive: true);
    }



    [Fact]
    public async Task A_path_pipeline_whose_source_file_is_missing_leaves_the_output_file_unlocked()
    {
        var source = Path.Combine(_tempDir, "missing.txt");
        var target = Path.Combine(_tempDir, "out.txt");

        await Assert.ThrowsAsync<FileNotFoundException>
        (
            () => EtlPipeline
                .Create()
                .FixedWidthExtractor<PersonRecord>(source)
                .FixedWidthLoader<PersonRecord>(target)
                .RunAsync()
        );

        // FileShare.None fails with an IOException on every OS while another handle is open.
        using var exclusive = new FileStream(target, FileMode.Open, FileAccess.ReadWrite, FileShare.None);
        Assert.True(exclusive.CanWrite);
    }



    [Fact]
    public async Task A_path_sink_whose_pipeline_fails_to_compose_releases_the_output_file()
    {
        var target = Path.Combine(_tempDir, "out.txt");

        await Assert.ThrowsAsync<InvalidOperationException>
        (
            () => new ComposeFailsPipeline()
                .FixedWidthLoader<PersonRecord>(target)
                .RunAsync()
        );

        using var exclusive = new FileStream(target, FileMode.Open, FileAccess.ReadWrite, FileShare.None);
        Assert.True(exclusive.CanWrite);
    }



    [Fact]
    public void Composing_a_pipeline_from_a_path_does_not_open_the_source_file()
    {
        var source = Path.Combine(_tempDir, "source.txt");
        File.WriteAllText(source, Line("Alice", "Smith", 30) + "\n");

        var pipeline = EtlPipeline
            .Create()
            .FixedWidthExtractor<PersonRecord>(source)
            .Through(static records => records);

        Assert.NotNull(pipeline);
        using var exclusive = new FileStream(source, FileMode.Open, FileAccess.ReadWrite, FileShare.None);
        Assert.True(exclusive.CanRead);
    }



    [Fact]
    public async Task A_composed_path_pipeline_still_reads_the_file_when_it_runs()
    {
        var source = Path.Combine(_tempDir, "source.txt");
        File.WriteAllText(source, Line("Alice", "Smith", 30) + "\n" + Line("Bob", "Jones", 25) + "\n");

        var records = new List<PersonRecord>();
        await foreach (var record in EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source).AsAsyncEnumerable())
        {
            records.Add(record);
        }

        Assert.Equal(new[] { "Alice", "Bob" }, records.ConvertAll(r => r.FirstName));
        using var exclusive = new FileStream(source, FileMode.Open, FileAccess.ReadWrite, FileShare.None);
        Assert.True(exclusive.CanRead);
    }



    [Fact]
    public async Task A_dry_run_loader_over_a_stream_writes_nothing_even_after_Dispose()
    {
        var stream = new MemoryStream();
        var loader = new FixedWidthLoader<PersonRecord>(stream, new FixedWidthLoaderStreamOptions { IsDryRun = true });

        await loader.LoadAsync(People());
        loader.Dispose();

        Assert.Equal(0, stream.Length);
    }



    [Fact]
    public async Task A_loader_over_a_stream_that_is_not_a_dry_run_still_flushes_on_Dispose()
    {
        var stream = new MemoryStream();
        var loader = new FixedWidthLoader<PersonRecord>(stream, new FixedWidthLoaderStreamOptions());

        await loader.LoadAsync(People());
        loader.Dispose();

        Assert.True(stream.Length > 0);
    }



    [Fact]
    public void After_Read_throws_on_a_malformed_line_the_data_reader_has_no_current_row()
    {
        using var reader = new FixedWidthDataReader<Scored>
        (
            new StringReader(ScoredLine("1", "2") + "\n" + ScoredLine("3", "X"))
        );

        Assert.True(reader.Read());
        Assert.Throws<FieldConversionException>(() => reader.Read());

        var ex = Assert.Throws<InvalidOperationException>(() => reader.GetValue(0));
        Assert.Contains("No current row", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void A_skipped_malformed_last_line_leaves_the_data_reader_without_a_current_row()
    {
        using var reader = new FixedWidthDataReader<Scored>
        (
            new StringReader(ScoredLine("1", "2") + "\n" + ScoredLine("3", "X"))
        )
        {
            MalformedLineHandling = MalformedLineHandling.Skip,
        };

        Assert.True(reader.Read());
        Assert.False(reader.Read());
        Assert.Throws<InvalidOperationException>(() => reader.GetValue(0));
    }



    private static async IAsyncEnumerable<PersonRecord> People()
    {
        await Task.Yield();
        yield return new PersonRecord { FirstName = "Alice", LastName = "Smith", Age = 30 };
    }



    private static string Line(string first, string last, int age)
        => string.Format(CultureInfo.InvariantCulture, "{0,-10}{1,-10}{2:000}", first, last, age);



    private static string ScoredLine(string a, string b)
        => string.Format(CultureInfo.InvariantCulture, "{0,-3}{1,-3}", a, b);



    /// <summary>A pipeline whose <c>To</c> throws, as a pipeline that cannot accept a sink would.</summary>
    private sealed class ComposeFailsPipeline : IEtlPipeline<PersonRecord>
    {
        public IEtlPipelineSink To<TProgress>(LoaderBase<PersonRecord, TProgress> loader)
            where TProgress : notnull
            => throw new InvalidOperationException("compose failed");



        [ExcludeFromCodeCoverage] // test double: only To is exercised
        public IEtlPipeline<TOut> Through<TOut>(ITransformAsync<PersonRecord, TOut> transformer)
            where TOut : notnull
            => throw new NotSupportedException();



        [ExcludeFromCodeCoverage] // test double: only To is exercised
        public IEtlPipeline<TOut> Through<TOut>(ITransformWithCancellationAsync<PersonRecord, TOut> transformer)
            where TOut : notnull
            => throw new NotSupportedException();



        [ExcludeFromCodeCoverage] // test double: only To is exercised
        public IEtlPipeline<TOut> Through<TOut>(Func<IAsyncEnumerable<PersonRecord>, IAsyncEnumerable<TOut>> stage)
            where TOut : notnull
            => throw new NotSupportedException();



        [ExcludeFromCodeCoverage] // test double: only To is exercised
        public IEtlPipeline<TOut> Through<TOut>(Func<IAsyncEnumerable<PersonRecord>, CancellationToken, IAsyncEnumerable<TOut>> stage)
            where TOut : notnull
            => throw new NotSupportedException();



        [ExcludeFromCodeCoverage] // test double: only To is exercised
        public IAsyncEnumerable<PersonRecord> AsAsyncEnumerable(CancellationToken token = default)
            => throw new NotSupportedException();
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed record Scored
    {
        [FixedWidthField(0, 3)]
        public int A { get; set; }



        [FixedWidthField(1, 3)]
        public int B { get; set; }
    }
}
