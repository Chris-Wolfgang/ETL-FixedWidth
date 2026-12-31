using System.Diagnostics.CodeAnalysis;
using System;
using System.Collections.Generic;
using System.Diagnostics.Metrics;
using System.IO;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins behaviour of <see cref="FixedWidthLoader{TRecord}"/> that the Stryker run on #920 showed no test
/// observed: exception and log message text, disposal, dry runs over a caller's writer, cancellation
/// between records and the skipped-items metric.
/// </summary>
public sealed class MutantKillsFixedWidthLoaderTests
{
    [ExcludeFromCodeCoverage] // test POCO
    private sealed record OtherRecord
    {
        [FixedWidthField(0, 3)]
        public string Code { get; set; } = string.Empty;
    }



    private sealed record LoaderSkipMetricsRecord
    {
        [FixedWidthField(0, 5)]
        public string Name { get; set; } = string.Empty;
    }



    private static PersonRecord Person() => new() { FirstName = "John", LastName = "Smith", Age = 42 };



    private static List<string> MessagesAt<T>(SpyLogger<T> logger, LogLevel level)
        => logger.Entries
            .Where(e => e.Level == level)
            .Select(e => e.Message)
            .ToList();



    // ------------------------------------------------------------------
    // Exception messages
    // ------------------------------------------------------------------

    [Fact]
    public async Task A_schema_for_another_record_type_names_both_types_in_the_exception()
    {
        using var loader = new FixedWidthLoader<PersonRecord>
        (
            new StringWriter(),
            new FixedWidthLoaderOptions { Schema = FixedWidthSchema.For<OtherRecord>() }
        );

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            () => loader.LoadAsync(new[] { Person() }.ToAsyncEnumerable())
        );

        Assert.Equal
        (
            $"The supplied Schema describes '{typeof(OtherRecord).FullName}' but this loader is " +
            $"typed for '{typeof(PersonRecord).FullName}'.",
            ex.Message
        );
    }



    [Fact]
    public async Task A_null_record_after_a_skipped_one_reports_its_position_counting_the_skipped_item()
    {
        var logger = new SpyLogger<FixedWidthLoader<PersonRecord>>();
        using var loader = new FixedWidthLoader<PersonRecord>
        (
            new StringWriter(),
            new FixedWidthLoaderOptions { SkipItemCount = 1 },
            logger
        );

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            () => loader.LoadAsync(new[] { Person(), Person(), null! }.ToAsyncEnumerable())
        );

        Assert.Equal
        (
            "A null record was encountered at item 3. The loader writes what it is given \u2014 null records are not permitted.",
            ex.Message
        );
        Assert.Equal
        (
            new[] { "Null record encountered at item 3" },
            MessagesAt(logger, LogLevel.Error)
        );
    }



    // ------------------------------------------------------------------
    // Disposal
    // ------------------------------------------------------------------

    [Fact]
    public void Disposing_a_loader_that_owns_its_writer_flushes_the_writer()
    {
        // StreamWriter.Dispose flushes, and its first flush emits the UTF-8 preamble, so disposing the
        // owned writer is visible even when nothing was loaded.
        var stream = new MemoryStream();
        var loader = new FixedWidthLoader<PersonRecord>(stream);

        loader.Dispose();

        Assert.Equal
        (
            new byte[] { 0xEF, 0xBB, 0xBF },
            stream.ToArray()
        );
    }



    [Fact]
    public async Task A_disposed_loader_refuses_to_load()
    {
        var loader = new FixedWidthLoader<PersonRecord>(new StringWriter());

        loader.Dispose();

        await Assert.ThrowsAsync<ObjectDisposedException>
        (
            () => loader.LoadAsync(new[] { Person() }.ToAsyncEnumerable())
        );
    }



    // ------------------------------------------------------------------
    // Dry run, cancellation, metrics
    // ------------------------------------------------------------------

    [Fact]
    public async Task A_dry_run_over_a_callers_writer_writes_nothing_to_it()
    {
        var writer = new StringWriter();
        using var loader = new FixedWidthLoader<PersonRecord>
        (
            writer,
            new FixedWidthLoaderOptions { IsDryRun = true, WriteHeader = true }
        );

        await loader.LoadAsync(new[] { Person(), Person() }.ToAsyncEnumerable());

        Assert.Equal(string.Empty, writer.ToString());
        Assert.Equal(2, loader.CurrentItemCount);
    }



    [Fact]
    public async Task Cancelling_between_records_stops_the_load_even_when_the_source_ignores_the_token()
    {
        using var cts = new CancellationTokenSource();
        using var loader = new FixedWidthLoader<PersonRecord>
        (
            new StringWriter(),
            new FixedWidthLoaderOptions { SkipItemCount = 10 }
        );

        async IAsyncEnumerable<PersonRecord> SourceThatCancelsAfterTheFirstItem()
        {
            await Task.Yield();
            yield return Person();
            cts.Cancel();
            yield return Person();
        }

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            () => loader.LoadAsync(SourceThatCancelsAfterTheFirstItem(), cts.Token)
        );

        Assert.Equal(1, loader.CurrentSkippedItemCount);
    }



    [Fact]
    public async Task Skipped_items_emit_the_items_skipped_metric_when_a_listener_is_subscribed()
    {
        var skipped = new StrongBox<long>();
        using var listener = new MeterListener
        {
            InstrumentPublished = (instrument, l) =>
            {
                if (string.Equals(instrument.Meter.Name, "Wolfgang.Etl.FixedWidth", StringComparison.Ordinal))
                {
                    l.EnableMeasurementEvents(instrument);
                }
            },
        };
        listener.SetMeasurementEventCallback<long>
        (
            (instrument, value, tags, _) =>
            {
                if (!string.Equals(instrument.Name, "wolfgang.etl.fixedwidth.items.skipped", StringComparison.Ordinal))
                {
                    return;
                }

                foreach (var tag in tags)
                {
                    if (string.Equals(tag.Key, "etl.record_type", StringComparison.Ordinal)
                        && string.Equals(tag.Value as string, nameof(LoaderSkipMetricsRecord), StringComparison.Ordinal))
                    {
                        Interlocked.Add(ref skipped.Value, value);
                    }
                }
            }
        );
        listener.Start();

        using var loader = new FixedWidthLoader<LoaderSkipMetricsRecord>
        (
            new StringWriter(),
            new FixedWidthLoaderOptions { SkipItemCount = 2 }
        );

        await loader.LoadAsync
        (
            new[]
            {
                new LoaderSkipMetricsRecord { Name = "a" },
                new LoaderSkipMetricsRecord { Name = "b" },
                new LoaderSkipMetricsRecord { Name = "c" },
            }.ToAsyncEnumerable()
        );

        Assert.Equal(2, Interlocked.Read(ref skipped.Value));
    }



    // ------------------------------------------------------------------
    // Log messages
    // ------------------------------------------------------------------

    [Fact]
    public async Task The_start_log_names_the_configured_separator_and_delimiter()
    {
        var logger = new SpyLogger<FixedWidthLoader<PersonRecord>>();
        using var loader = new FixedWidthLoader<PersonRecord>
        (
            new StringWriter(),
            new FixedWidthLoaderOptions
            {
                WriteHeader = true,
                FieldSeparator = '-',
                FieldDelimiter = "|",
                SkipItemCount = 2,
                MaximumItemCount = 5,
            },
            logger
        );

        await loader.LoadAsync(Array.Empty<PersonRecord>().ToAsyncEnumerable());

        Assert.Equal
        (
            "Loading started for PersonRecord. WriteHeader=True, FieldSeparator=-, FieldDelimiter=|, " +
            "SkipItemCount=2, MaximumItemCount=5",
            MessagesAt(logger, LogLevel.Information)[0]
        );
    }



    [Fact]
    public async Task The_start_log_says_none_when_no_separator_or_delimiter_is_configured()
    {
        var logger = new SpyLogger<FixedWidthLoader<PersonRecord>>();
        using var loader = new FixedWidthLoader<PersonRecord>
        (
            new StringWriter(),
            new FixedWidthLoaderOptions { MaximumItemCount = 5 },
            logger
        );

        await loader.LoadAsync(Array.Empty<PersonRecord>().ToAsyncEnumerable());

        Assert.Equal
        (
            "Loading started for PersonRecord. WriteHeader=False, FieldSeparator=(none), FieldDelimiter=(none), " +
            "SkipItemCount=0, MaximumItemCount=5",
            MessagesAt(logger, LogLevel.Information)[0]
        );
    }



    [Fact]
    public async Task The_completion_and_field_map_logs_report_their_counts()
    {
        var logger = new SpyLogger<FixedWidthLoader<PersonRecord>>();
        using var loader = new FixedWidthLoader<PersonRecord>(new StringWriter(), logger);

        await loader.LoadAsync(new[] { Person() }.ToAsyncEnumerable());
        var information = MessagesAt(logger, LogLevel.Information);

        Assert.Equal
        (
            "Loading completed for PersonRecord: 1 items loaded, 0 skipped, 1 lines written",
            information[information.Count - 1]
        );
        Assert.Contains
        (
            "Field map resolved for PersonRecord: 3 fields, ExpectedLineWidth=23, TotalColumnCount=3",
            MessagesAt(logger, LogLevel.Debug)
        );
    }
}
