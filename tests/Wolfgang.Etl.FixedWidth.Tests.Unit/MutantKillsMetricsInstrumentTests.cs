using System;
using System.Collections.Generic;
using System.Diagnostics.Metrics;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins the unit and description of the extracted / loaded item counters, which surviving string
/// mutants showed were not asserted (#920).
/// </summary>
public sealed class MutantKillsMetricsInstrumentTests
{
    [Theory]
    [InlineData("wolfgang.etl.fixedwidth.items.extracted", "Total items successfully extracted.")]
    [InlineData("wolfgang.etl.fixedwidth.items.loaded", "Total items successfully loaded.")]
    public void The_item_counters_publish_their_unit_and_description(string instrumentName, string description)
    {
        // Touch the meter so its instruments exist before the listener starts.
        Assert.NotNull(FixedWidthMetrics.ItemsExtracted);

        var published = new Dictionary<string, (string? Unit, string? Description)>(StringComparer.Ordinal);
        using var listener = new MeterListener
        {
            InstrumentPublished = (instrument, _) =>
            {
                if (string.Equals(instrument.Meter.Name, FixedWidthMetrics.MeterName, StringComparison.Ordinal))
                {
                    lock (published)
                    {
                        published[instrument.Name] = (instrument.Unit, instrument.Description);
                    }
                }
            },
        };
        listener.Start();

        Assert.Equal
        (
            ("{item}", description),
            published[instrumentName]
        );
    }
}
