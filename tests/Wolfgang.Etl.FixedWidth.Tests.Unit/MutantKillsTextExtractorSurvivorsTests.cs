using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins behaviour of the text extractors (<see cref="FixedWidthExtractor{TRecord}"/>,
/// <see cref="FixedWidthMultiRecordExtractor"/> and <see cref="FixedWidthMultiRecordExtractorOptions"/>)
/// that survived the Stryker run on #920: guard and validation message text, the obsolete
/// <c>ValueParser</c> property, the byte-order-mark probe, and the release of the internal readers.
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



    private static Exception? InvokePrivateCoreWithNullSources(Type type, int parameterCount)
    {
        var core = type
            .GetConstructors(BindingFlags.NonPublic | BindingFlags.Instance)
            .Single(c => c.IsPrivate && c.GetParameters().Length == parameterCount);

        var ex = Assert.Throws<TargetInvocationException>
        (
            () => core.Invoke(new object?[parameterCount])
        );

        return ex.InnerException;
    }



    // ------------------------------------------------------------------
    // Guard and validation messages
    // ------------------------------------------------------------------

    [Fact]
    public void The_extractor_core_guard_explains_that_exactly_one_source_is_required()
    {
        var inner = InvokePrivateCoreWithNullSources(typeof(FixedWidthExtractor<Rec>), 5);

        Assert.Equal
        (
            "Exactly one of reader or stream must be supplied.",
            Assert.IsType<InvalidOperationException>(inner).Message
        );
    }



    [Fact]
    public void The_multi_record_extractor_core_guard_explains_that_exactly_one_source_is_required()
    {
        var inner = InvokePrivateCoreWithNullSources(typeof(FixedWidthMultiRecordExtractor), 4);

        Assert.Equal
        (
            "Exactly one of reader or stream must be supplied.",
            Assert.IsType<InvalidOperationException>(inner).Message
        );
    }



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



    // ------------------------------------------------------------------
    // Release of the internal readers
    // ------------------------------------------------------------------

    // .NET Framework's StreamReader.Dispose does nothing when leaveOpen is true, so a disposed reader
    // is only distinguishable from a live one on .NET 5 and later, where reading it throws.
#if NET
    private static TextReader ReaderField(object sut, string fieldName)
    {
        var field = sut
            .GetType()
            .GetField(fieldName, BindingFlags.Instance | BindingFlags.NonPublic)!;

        return (TextReader)field.GetValue(sut)!;
    }



    [Fact]
    public void Disposing_a_stream_extractor_disposes_the_reader_it_created()
    {
        var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(Ascii("ABC00001\n")));
        var reader = ReaderField(extractor, "_reader");

        extractor.Dispose();

        Assert.Throws<ObjectDisposedException>(() => reader.ReadLine());
    }



    [Fact]
    public async Task Resuming_disposes_the_reader_the_seek_replaced()
    {
        using var extractor = new FixedWidthExtractor<Rec>
        (
            new MemoryStream(Ascii("ABC00001\nDEF00002\n")),
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true, StartByteOffset = 9 }
        );

        var record = Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());

        Assert.Equal("DEF", record.Code);
        Assert.Throws<ObjectDisposedException>(() => ReaderField(extractor, "_reader").ReadLine());
    }



    [Fact]
    public async Task Disposing_a_resumed_extractor_disposes_the_reader_the_resume_created()
    {
        var extractor = new FixedWidthExtractor<Rec>
        (
            new MemoryStream(Ascii("ABC00001\nDEF00002\n")),
            new FixedWidthExtractorStreamOptions<Rec> { TrackByteOffset = true, StartByteOffset = 9 }
        );
        Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
        var resumeReader = ReaderField(extractor, "_resumeReader");

        extractor.Dispose();

        Assert.Throws<ObjectDisposedException>(() => resumeReader.ReadLine());
    }



    [Fact]
    public async Task Disposing_a_multi_record_stream_extractor_disposes_the_reader_it_created()
    {
        var extractor = new FixedWidthMultiRecordExtractor(new MemoryStream(Ascii("ABC00001\n")));
        extractor.Otherwise(typeof(Rec));
        Assert.Single(await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
        var reader = ReaderField(extractor, "_reader");

        extractor.Dispose();

        Assert.Throws<ObjectDisposedException>(() => reader.ReadLine());
    }
#endif
}
