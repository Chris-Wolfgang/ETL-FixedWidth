using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins <see cref="FixedWidthMultiRecordExtractor"/> behaviour that the Stryker run in #920 showed no
/// existing test observed.
/// </summary>
public sealed class MutantKillsMultiRecordExtractorTests
{
    [ExcludeFromCodeCoverage]
    private sealed class DetailRecord
    {
        [FixedWidthField(0, 1)] public string Type { get; set; } = string.Empty;
        [FixedWidthField(1, 8)] public int Id { get; set; }
        [FixedWidthField(2, 10)] public string Name { get; set; } = string.Empty;
    }



#pragma warning disable CS0618 // the obsolete property is what this test pins

    [Fact]
    public async Task SkipBlankLines_set_on_the_obsolete_property_wins_over_the_options_record()
    {
        var options = new FixedWidthMultiRecordExtractorOptions
        {
            SkipBlankLines = true,
            UnmatchedLineHandling = UnmatchedLineHandling.Skip,
        };
        using var extractor = new FixedWidthMultiRecordExtractor(new StringReader("D00000001John Smith\n\n"), options)
        {
            SkipBlankLines = false,
        };
        var predicateSawBlankLine = false;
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
        Assert.False(extractor.SkipBlankLines);
    }

#pragma warning restore CS0618
}
