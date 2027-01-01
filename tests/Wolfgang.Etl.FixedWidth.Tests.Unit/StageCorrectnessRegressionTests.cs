using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Regression tests for correctness defects found by the 2026-12-17 thorough review: byte offsets
/// after a skipped BOM or from a non-zero stream position (#780), stages pulling one item past
/// <c>MaximumItemCount</c> (#781), inherited properties missing their generated accessors (#785),
/// binary fields on types the codec cannot convert (#786) and struct destinations in
/// <c>ByMatchingProperties</c> (#787).
/// </summary>
public sealed class StageCorrectnessRegressionTests
{
    private static readonly byte[] Utf8Bom = { 0xEF, 0xBB, 0xBF };



    [Fact]
    public async Task A_UTF8_BOM_read_with_a_preamble_less_encoding_is_counted_in_the_byte_offset()
    {
        var bytes = Utf8Bom.Concat(Encoding.ASCII.GetBytes("ABC00001\nDEF00002\n")).ToArray();

        var checkpoint = await FirstRecordOffsetAsync(new MemoryStream(bytes), new UTF8Encoding(false));

        Assert.Equal(12, checkpoint);
        Assert.Equal(new[] { "DEF" }, await ResumeAsync(bytes, checkpoint, new UTF8Encoding(false)));
    }



    [Fact]
    public async Task Byte_offsets_are_absolute_when_the_stream_does_not_start_at_position_zero()
    {
        var bytes = Encoding.ASCII.GetBytes("JUNKABC00001\nDEF00002\n");
        var stream = new MemoryStream(bytes) { Position = 4 };

        var checkpoint = await FirstRecordOffsetAsync(stream, Encoding.ASCII);

        Assert.Equal(13, checkpoint);
        Assert.Equal(new[] { "DEF" }, await ResumeAsync(bytes, checkpoint, Encoding.ASCII));
    }



    [Theory]
    [InlineData("utf-32")]      // BOM FF FE 00 00
    [InlineData("utf-32BE")]    // BOM 00 00 FE FF
    [InlineData("utf-16")]      // BOM FF FE
    [InlineData("utf-16BE")]    // BOM FE FF
    [InlineData("us-ascii")]    // no BOM
    public async Task The_byte_offset_after_the_first_line_counts_any_BOM_the_reader_skips(string encodingName)
    {
        // The stream's own byte-order mark names the encoding the reader decodes with (#882), whatever
        // encoding was configured. The offset after the only line is then the whole stream: the mark
        // plus the line in that encoding. Leaving the mark out of the count (#780) gives a smaller number.
        var encoding = Encoding.GetEncoding(encodingName);
        var bytes = encoding.GetPreamble().Concat(encoding.GetBytes("ABC00001\n")).ToArray();
        using var extractor = new FixedWidthExtractor<Code>
        (
            new MemoryStream(bytes),
            new FixedWidthExtractorStreamOptions<Code>
            {
                Encoding = new UTF8Encoding(false),
                TrackByteOffset = true,
            }
        );

        Assert.Single(await ToListAsync(extractor.ExtractAsync()));
        Assert.Equal(bytes.Length, extractor.CurrentByteOffset);
    }



    [Fact]
    public async Task A_loader_capped_at_MaximumItemCount_pulls_exactly_that_many_items()
    {
        var source = new CountingSource();
        using var loader = new FixedWidthLoader<Code>(new StringWriter(), new FixedWidthLoaderOptions { MaximumItemCount = 2 });

        await loader.LoadAsync(source.ItemsAsync());

        Assert.Equal(2, source.Pulled);
        Assert.Equal(2, loader.CurrentItemCount);
    }



    [Fact]
    public async Task An_uncapped_loader_pulls_every_item_the_counting_source_has()
    {
        var source = new CountingSource();
        using var loader = new FixedWidthLoader<Code>(new StringWriter(), new FixedWidthLoaderOptions());

        await loader.LoadAsync(source.ItemsAsync());

        Assert.Equal(CountingSource.Available, source.Pulled);
    }



    [Fact]
    public async Task A_binary_loader_capped_at_MaximumItemCount_pulls_exactly_that_many_items()
    {
        var source = new CountingSource();
        using var loader = new FixedWidthBinaryLoader<BinaryCode>
        (
            new MemoryStream(),
            new FixedWidthBinaryLoaderOptions { MaximumItemCount = 2 }
        );

        await loader.LoadAsync(source.BinaryItemsAsync());

        Assert.Equal(2, source.Pulled);
    }



    [Fact]
    public async Task A_transformer_capped_at_MaximumItemCount_pulls_exactly_that_many_items()
    {
        var source = new CountingSource();
        using var transformer = new FixedWidthTransformer<Code, Code>
        (
            static c => c,
            new FixedWidthTransformerOptions { MaximumItemCount = 2 }
        );

        var results = new List<Code>();
        await foreach (var item in transformer.TransformAsync(source.ItemsAsync()))
        {
            results.Add(item);
        }

        Assert.Equal(2, results.Count);
        Assert.Equal(2, source.Pulled);
    }



    [Fact]
    public async Task A_property_inherited_from_a_base_record_is_read_and_written()
    {
        var writer = new StringWriter();
        using (var loader = new FixedWidthLoader<DerivedRecord>(writer))
        {
            await loader.LoadAsync(One(new DerivedRecord { Id = "AB", Qty = 7 }));
        }

        using var extractor = new FixedWidthExtractor<DerivedRecord>(new StringReader(writer.ToString()));
        Assert.Equal(new DerivedRecord { Id = "AB", Qty = 7 }, Assert.Single(await ToListAsync(extractor.ExtractAsync())));
    }



#if NET5_0_OR_GREATER
    // The generator emits its registrations under #if NET5_0_OR_GREATER (module initializers).
    [Fact]
    public void An_inherited_property_uses_the_generated_accessors_registered_for_its_base_type()
    {
        var id = Parsing.FieldMap.GetResult<DerivedRecord>().Descriptors.Single(d => string.Equals(d.Property.Name, nameof(BaseRecord.Id), StringComparison.Ordinal));

        Assert.True(Generated.GeneratedAccessorRegistry.TryGetGetter(typeof(BaseRecord), nameof(BaseRecord.Id), out var getter));
        Assert.True(Generated.GeneratedAccessorRegistry.TryGetSetter(typeof(BaseRecord), nameof(BaseRecord.Id), out var setter));
        Assert.Same(getter, id.Getter);
        Assert.Same(setter, id.Setter);
    }
#endif



    [Fact]
    public void A_binary_field_on_a_DateTime_property_is_rejected_when_the_map_is_built()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => new FixedWidthBinaryExtractor<BinaryDate>(new MemoryStream(new byte[4])));

        Assert.Contains("When", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_decoded_number_with_no_conversion_to_the_property_type_is_routed_as_a_field_error()
    {
        // Packed +12 -> Convert.ChangeType(decimal, char) throws InvalidCastException. (An enum
        // property used to fail the same way; it converts since #949.)
        using var extractor = new FixedWidthBinaryExtractor<PackedChar>
        (
            new MemoryStream(new byte[] { 0x01, 0x2C }),
            new FixedWidthBinaryExtractorOptions { ErrorPolicy = static _ => Wolfgang.Etl.Abstractions.ItemErrorAction.Skip }
        );

        Assert.Empty(await ToListAsync(extractor.ExtractAsync()));
        Assert.Equal(1, extractor.CurrentErrorItemCount);
    }



    [Fact]
    public async Task ByMatchingProperties_maps_into_a_struct_destination()
    {
        using var transformer = FixedWidthTransformer<Code, CodeStruct>.ByMatchingProperties();

        var results = new List<CodeStruct>();
        await foreach (var item in transformer.TransformAsync(One(new Code { Name = "XYZ", Value = 9 })))
        {
            results.Add(item);
        }

        Assert.Equal(new CodeStruct { Name = "XYZ", Value = 9 }, Assert.Single(results));
    }



    private static async Task<long> FirstRecordOffsetAsync(Stream stream, Encoding encoding)
    {
        using var extractor = new FixedWidthExtractor<Code>
        (
            stream,
            new FixedWidthExtractorStreamOptions<Code> { Encoding = encoding, TrackByteOffset = true }
        );

        var offsets = new List<long>();
        await foreach (var record in extractor.ExtractAsync())
        {
            offsets.Add(extractor.CurrentByteOffset);
        }

        return offsets[0];
    }



    private static async Task<string[]> ResumeAsync(byte[] bytes, long checkpoint, Encoding encoding)
    {
        using var extractor = new FixedWidthExtractor<Code>
        (
            new MemoryStream(bytes),
            new FixedWidthExtractorStreamOptions<Code> { Encoding = encoding, StartByteOffset = checkpoint }
        );

        var names = new List<string>();
        await foreach (var record in extractor.ExtractAsync())
        {
            names.Add(record.Name);
        }

        return names.ToArray();
    }



    private static async Task<List<T>> ToListAsync<T>(IAsyncEnumerable<T> source)
    {
        var list = new List<T>();
        await foreach (var item in source)
        {
            list.Add(item);
        }

        return list;
    }



    private static async IAsyncEnumerable<T> One<T>(T item)
    {
        await Task.Yield();
        yield return item;
    }



    private sealed class CountingSource
    {
        // Far more than any cap in these tests: a stage that ignored its cap would pull them all,
        // which Pulled exposes. Bounded so the iterator can finish (no endless loop to flag).
        public const int Available = 10;



        public int Pulled { get; private set; }



        public IAsyncEnumerable<Code> ItemsAsync() => CountAsync(static i => new Code { Name = "N" + i, Value = i });



        public IAsyncEnumerable<BinaryCode> BinaryItemsAsync() => CountAsync(static i => new BinaryCode { Value = i });



        private async IAsyncEnumerable<T> CountAsync<T>(Func<int, T> create)
        {
            for (var i = 0; i < Available; i++)
            {
                await Task.Yield();
                Pulled++;
                yield return create(i);
            }
        }
    }



    [ExcludeFromCodeCoverage] // test POCO
    public sealed record Code
    {
        [FixedWidthField(0, 3)]
        public string Name { get; set; } = string.Empty;



        [FixedWidthField(1, 5, Alignment = FieldAlignment.Right, Pad = '0')]
        public int Value { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    public record struct CodeStruct
    {
        public string Name { get; set; }



        public int Value { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    public record BaseRecord
    {
        [FixedWidthField(0, 5)]
        public string Id { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    public sealed record DerivedRecord : BaseRecord
    {
        [FixedWidthField(1, 3, Alignment = FieldAlignment.Right, Pad = '0')]
        public int Qty { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    public sealed record BinaryCode
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public int Value { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    public sealed record BinaryDate
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public DateTime When { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    public sealed record PackedChar
    {
        [FixedWidthBinaryField(0, 2, BinaryFieldType.PackedDecimal)]
        public char Letter { get; set; }
    }
}
