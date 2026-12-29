using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins behaviour of the text extractors (<see cref="FixedWidthExtractor{TRecord}"/>,
/// <see cref="FixedWidthMultiRecordExtractor"/> and <see cref="FixedWidthMultiRecordExtractorOptions"/>)
/// that survived the Stryker run on #920: a validation message, the obsolete <c>ValueParser</c>
/// property and the byte-order-mark probe. Every test goes through the public API.
/// </summary>
public sealed class MutantKillsTextExtractorSurvivorsTests
{
    [ExcludeFromCodeCoverage] // test POCO
    private sealed class Rec
    {
        [FixedWidthField(0, 3)]
        public string Code { get; set; } = string.Empty;



        [FixedWidthField(1, 5)]
        public int Value { get; set; }
    }



    // A seekable stream that records the count of every array-based ReadAsync call, which is the
    // overload the byte-order-mark probe uses.
    [ExcludeFromCodeCoverage] // test double: records ReadAsync request sizes
    private sealed class ReadAsyncSpyStream : MemoryStream
    {
        public ReadAsyncSpyStream(byte[] buffer)
            : base(buffer)
        {
        }



        public List<int> ReadAsyncCounts { get; } = new List<int>();



        public override Task<int> ReadAsync(byte[] buffer, int offset, int count, CancellationToken cancellationToken)
        {
            ReadAsyncCounts.Add(count);
            return base.ReadAsync(buffer, offset, count, cancellationToken);
        }
    }



    private static byte[] Ascii(string s) => Encoding.ASCII.GetBytes(s);



    [Fact]
    public void A_negative_multi_record_HeaderLineCount_explains_that_it_cannot_be_negative()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>
        (
            () => new FixedWidthMultiRecordExtractorOptions { HeaderLineCount = -1 }
        );

        Assert.StartsWith("HeaderLineCount cannot be negative.", ex.Message, StringComparison.Ordinal);
    }



    // ------------------------------------------------------------------
    // Obsolete ValueParser property
    // ------------------------------------------------------------------

#pragma warning disable CS0618 // the obsolete property is what this test pins
    [Fact]
    public void A_ValueParser_set_on_the_obsolete_property_is_the_one_read_back()
    {
        var optionsParser = new FixedWidthMultiRecordExtractorOptions().ValueParser;
        FixedWidthValueParser propertyParser = optionsParser.Invoke;

        using var extractor = new FixedWidthMultiRecordExtractor
        (
            new StringReader(string.Empty),
            new FixedWidthMultiRecordExtractorOptions { ValueParser = optionsParser }
        )
        {
            ValueParser = propertyParser,
        };

        Assert.Same(propertyParser, extractor.ValueParser);
    }
#pragma warning restore CS0618



    // ------------------------------------------------------------------
    // Byte-order-mark probe
    // ------------------------------------------------------------------

    [Fact]
    public async Task The_byte_order_mark_probe_stops_once_it_has_read_four_bytes()
    {
        var stream = new ReadAsyncSpyStream(Ascii("ABC00001\nDEF00002\n"));
        using var extractor = new FixedWidthExtractor<Rec>
        (
            stream,
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true }
        );

        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(2, records.Count);
        Assert.Equal(new[] { 4 }, stream.ReadAsyncCounts);
    }
}
