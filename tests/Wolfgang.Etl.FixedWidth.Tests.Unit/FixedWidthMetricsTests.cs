using System;
using System.Collections.Generic;
using System.Diagnostics.Metrics;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Wolfgang.Etl.FixedWidth.Enums;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Verifies the OpenTelemetry-compatible metrics emitted by the extractor and loader (#30). Each test
/// captures measurements from a <see cref="MeterListener"/> on the <c>Wolfgang.Etl.FixedWidth</c> meter
/// and filters by the <c>etl.record_type</c> tag of a test-private record type, so measurements from
/// other (parallel) test classes on the same process-global meter cannot pollute the counts.
/// </summary>
public sealed class FixedWidthMetricsTests
{
    private const string MeterName = "Wolfgang.Etl.FixedWidth";
    private const string RecordTypeName = nameof(MetricsSample);


    private sealed record MetricsSample
    {
        [FixedWidthField(0, 10)]
        public string FirstName { get; set; } = string.Empty;

        [FixedWidthField(1, 10)]
        public string LastName { get; set; } = string.Empty;

        [FixedWidthField(2, 3, Alignment = FieldAlignment.Right, Pad = '0')]
        public int Age { get; set; }
    }


    [Fact]
    public async Task Extraction_emits_extracted_lines_and_duration_tagged_as_extract()
    {
        using var capture = new MetricCapture();

        var extractor = new FixedWidthExtractor<MetricsSample>
        (
            new StringReader(Content(("Alice", "Smith", 30), ("Bob", "Jones", 25), ("Carol", "White", 35)))
        );

        await DrainAsync(extractor);

        Assert.Equal(3, capture.Sum("wolfgang.etl.fixedwidth.items.extracted"));
        Assert.Equal(3, capture.Sum("wolfgang.etl.fixedwidth.lines.read"));

        var durations = capture.Measurements("wolfgang.etl.fixedwidth.operation.duration");
        Assert.Single(durations);
        Assert.True(durations[0].Value >= 0);

        // Every measurement carries the operation + record-type tags.
        Assert.All(capture.All, m => Assert.Equal("extract", m.Tags["etl.operation"]));
        Assert.All(capture.All, m => Assert.Equal(RecordTypeName, m.Tags["etl.record_type"]));
    }


    [Fact]
    public async Task Skipped_items_emit_items_skipped()
    {
        using var capture = new MetricCapture();

        var extractor = new FixedWidthExtractor<MetricsSample>
        (
            new StringReader(Content(("Alice", "Smith", 30), ("Bob", "Jones", 25), ("Carol", "White", 35))),
            new FixedWidthExtractorOptions<MetricsSample> { SkipItemCount = 2 }
        );

        await DrainAsync(extractor);

        Assert.Equal(2, capture.Sum("wolfgang.etl.fixedwidth.items.skipped"));
        Assert.Equal(1, capture.Sum("wolfgang.etl.fixedwidth.items.extracted"));
    }


    [Fact]
    public async Task Loading_emits_loaded_and_duration_tagged_as_load()
    {
        using var capture = new MetricCapture();

        var writer = new StringWriter();
        var loader = new FixedWidthLoader<MetricsSample>(writer);

        await loader.LoadAsync(SampleAsync(), CancellationToken.None);

        Assert.Equal(2, capture.Sum("wolfgang.etl.fixedwidth.items.loaded"));

        var durations = capture.Measurements("wolfgang.etl.fixedwidth.operation.duration");
        Assert.Single(durations);
        Assert.True(durations[0].Value >= 0);

        Assert.All(capture.All, m => Assert.Equal("load", m.Tags["etl.operation"]));
        Assert.All(capture.All, m => Assert.Equal(RecordTypeName, m.Tags["etl.record_type"]));
    }


    [Fact]
    public async Task Metrics_activate_with_no_opt_in_when_a_listener_is_subscribed()
    {
        using var capture = new MetricCapture();

        // Zero-config (#275): there is no opt-in flag — a subscribed MeterListener alone turns metrics
        // on. When nothing is listening the hot loop runs no metric code (that path is the pre-metrics
        // throughput restored), but the moment a listener subscribes, both stages emit.
        var extractor = new FixedWidthExtractor<MetricsSample>
        (
            new StringReader(Content(("Alice", "Smith", 30), ("Bob", "Jones", 25)))
        );
        await DrainAsync(extractor);

        var writer = new StringWriter();
        var loader = new FixedWidthLoader<MetricsSample>(writer);
        await loader.LoadAsync(SampleAsync(), CancellationToken.None);

        Assert.NotEmpty(capture.All);
        Assert.Equal(2, capture.Sum("wolfgang.etl.fixedwidth.items.extracted"));
        Assert.Equal(2, capture.Sum("wolfgang.etl.fixedwidth.items.loaded"));
    }


    [Fact]
    public void Duration_scope_dispose_is_idempotent()
    {
        using var capture = new MetricCapture();

        var tags = FixedWidthMetrics.CreateTags(FixedWidthMetrics.ExtractOperation, typeof(MetricsSample));
        var scope = FixedWidthMetrics.MeasureDuration(tags);

        scope.Dispose();
        scope.Dispose();   // second dispose is a no-op — the duration is recorded exactly once

        Assert.Single(capture.Measurements("wolfgang.etl.fixedwidth.operation.duration"));
    }


    [Fact]
    public async Task Duration_is_recorded_in_milliseconds()
    {
        using var capture = new MetricCapture();

        var tags = FixedWidthMetrics.CreateTags(FixedWidthMetrics.ExtractOperation, typeof(MetricsSample));
        var started = System.Diagnostics.Stopwatch.StartNew();
        using (FixedWidthMetrics.MeasureDuration(tags))
        {
            await Task.Delay(50);
        }

        var elapsed = started.Elapsed.TotalMilliseconds;
        var recorded = Assert.Single(capture.Measurements("wolfgang.etl.fixedwidth.operation.duration")).Value;

        Assert.InRange(recorded, 40, elapsed + 1);
    }



    [Fact]
    public void Instruments_publish_their_units_and_descriptions()
    {
        // The meter and its instruments are created on first use of FixedWidthMetrics. Touch it so they
        // exist before the listener starts, whether or not another test has run an extract or load yet.
        Assert.NotNull(FixedWidthMetrics.ItemsExtracted);

        var published = new Dictionary<string, (string? Unit, string? Description)>(StringComparer.Ordinal);
        using var listener = new MeterListener
        {
            InstrumentPublished = (instrument, _) =>
            {
                if (string.Equals(instrument.Meter.Name, MeterName, StringComparison.Ordinal))
                {
                    lock (published)
                    {
                        published[instrument.Name] = (instrument.Unit, instrument.Description);
                    }
                }
            },
        };
        listener.Start();

        Assert.Equal(("{item}", "Total items skipped via the skip budget."), published["wolfgang.etl.fixedwidth.items.skipped"]);
        Assert.Equal(("{line}", "Total physical lines read, including blank and skipped lines."), published["wolfgang.etl.fixedwidth.lines.read"]);
        Assert.Equal(("ms", "Duration of an extract or load operation."), published["wolfgang.etl.fixedwidth.operation.duration"]);
    }


    // ------------------------------------------------------------------
    // Helpers
    // ------------------------------------------------------------------

    private static async Task DrainAsync(FixedWidthExtractor<MetricsSample> extractor)
    {
        await foreach (var _ in extractor.ExtractAsync(CancellationToken.None).ConfigureAwait(false))
        {
            // Enumerating to completion disposes the extractor's duration scope, recording the histogram.
        }
    }


#pragma warning disable CS1998 // synchronous sample sequence — no await needed
    private static async IAsyncEnumerable<MetricsSample> SampleAsync()
    {
        yield return new MetricsSample { FirstName = "Alice", LastName = "Smith", Age = 30 };
        yield return new MetricsSample { FirstName = "Bob", LastName = "Jones", Age = 25 };
    }
#pragma warning restore CS1998


    private static string Content(params (string First, string Last, int Age)[] people)
        => string.Concat(people.Select(p => string.Format(CultureInfo.InvariantCulture, "{0,-10}{1,-10}{2:000}\n", p.First, p.Last, p.Age)));


    private sealed class CapturedMeasurement
    {
        internal CapturedMeasurement(string instrument, double value, IReadOnlyDictionary<string, object?> tags)
        {
            Instrument = instrument;
            Value = value;
            Tags = tags;
        }

        internal string Instrument { get; }

        internal double Value { get; }

        internal IReadOnlyDictionary<string, object?> Tags { get; }
    }


    /// <summary>
    /// A <see cref="MeterListener"/> that records every measurement from the fixed-width meter tagged for
    /// <see cref="RecordTypeName"/>. Disposing it stops the listener.
    /// </summary>
    private sealed class MetricCapture : IDisposable
    {
        private readonly MeterListener _listener;
        private readonly List<CapturedMeasurement> _captured = new();


        internal MetricCapture()
        {
            _listener = new MeterListener
            {
                InstrumentPublished = (instrument, listener) =>
                {
                    if (string.Equals(instrument.Meter.Name, MeterName, StringComparison.Ordinal))
                    {
                        listener.EnableMeasurementEvents(instrument);
                    }
                },
            };

            _listener.SetMeasurementEventCallback<long>((instrument, value, tags, _) => Record(instrument.Name, value, tags));
            _listener.SetMeasurementEventCallback<double>((instrument, value, tags, _) => Record(instrument.Name, value, tags));
            _listener.Start();
        }


        internal IReadOnlyList<CapturedMeasurement> All
        {
            get
            {
                lock (_captured)
                {
                    return _captured.ToList();
                }
            }
        }


        internal IReadOnlyList<CapturedMeasurement> Measurements(string instrument)
            => All.Where(m => string.Equals(m.Instrument, instrument, StringComparison.Ordinal)).ToList();


        internal long Sum(string instrument) => (long)Measurements(instrument).Sum(m => m.Value);


        private void Record(string instrument, double value, ReadOnlySpan<KeyValuePair<string, object?>> tags)
        {
            var map = new Dictionary<string, object?>(StringComparer.Ordinal);
            foreach (var tag in tags)
            {
                map[tag.Key] = tag.Value;
            }

            // Ignore measurements from other test classes on the same process-global meter.
            if (map.TryGetValue("etl.record_type", out var recordType)
                && string.Equals(recordType as string, RecordTypeName, StringComparison.Ordinal))
            {
                lock (_captured)
                {
                    _captured.Add(new CapturedMeasurement(instrument, value, map));
                }
            }
        }


        public void Dispose() => _listener.Dispose();
    }
}


/// <summary>
/// <see cref="FixedWidthMetrics.AnyEnabled"/> reads process-global instruments, so this theory runs in
/// the non-parallel <see cref="MetricsStateSensitiveCollection"/>: a listener held by a parallel test
/// class would enable other instruments and hide a missing term (#970).
/// </summary>
[Collection(MetricsStateSensitiveCollection.Name)]
public sealed class FixedWidthMetricsAnyEnabledTests
{
    private const string MeterName = "Wolfgang.Etl.FixedWidth";



    [Theory]
    [InlineData("wolfgang.etl.fixedwidth.items.extracted")]
    [InlineData("wolfgang.etl.fixedwidth.items.loaded")]
    [InlineData("wolfgang.etl.fixedwidth.items.skipped")]
    [InlineData("wolfgang.etl.fixedwidth.lines.read")]
    [InlineData("wolfgang.etl.fixedwidth.operation.duration")]
    public void Metrics_count_as_enabled_when_any_one_instrument_is_listened_to(string instrumentName)
    {
        // Nothing else listens while this collection runs, so the instrument enabled below is the
        // only one that can make AnyEnabled true.
        Assert.False(FixedWidthMetrics.AnyEnabled);

        using var listener = new MeterListener
        {
            InstrumentPublished = (instrument, l) =>
            {
                if (string.Equals(instrument.Meter.Name, MeterName, StringComparison.Ordinal)
                    && string.Equals(instrument.Name, instrumentName, StringComparison.Ordinal))
                {
                    l.EnableMeasurementEvents(instrument);
                }
            },
        };
        listener.Start();

        Assert.True(FixedWidthMetrics.AnyEnabled);
    }
}
