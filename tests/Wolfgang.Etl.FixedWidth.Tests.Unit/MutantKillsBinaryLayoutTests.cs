using System.Diagnostics.CodeAnalysis;
using System;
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
/// Pins the exact messages of the binary record layout checks (<c>BinaryFieldMap</c>) and of the
/// per-field decode / encode failures (<c>BinaryFieldDescriptor</c>), which surviving string
/// mutants showed were not asserted (#920).
/// </summary>
public sealed class MutantKillsBinaryLayoutTests
{
    [ExcludeFromCodeCoverage] // test POCO
    private sealed class NoFields
    {
        public int Value { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed class DuplicateIndex
    {
        [FixedWidthBinaryField(0, 2, BinaryFieldType.Binary)]
        public short First { get; set; }

        [FixedWidthBinaryField(0, 2, BinaryFieldType.Binary)]
        public short Second { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed class DateWithoutFormat
    {
        [FixedWidthBinaryField(0, 8, BinaryFieldType.Text)]
        public DateTime Posted { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed class GuidAsBinary
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public Guid Id { get; set; }
    }



    private sealed class UnknownFieldType
    {
        [FixedWidthBinaryField(0, 2, (BinaryFieldType)99)]
        public int Value { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed class BadPacked
    {
        [FixedWidthBinaryField(0, 2, BinaryFieldType.Binary)]
        public short Id { get; set; }

        [FixedWidthBinaryField(1, 2, BinaryFieldType.PackedDecimal)]
        public int Amount { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed class ScaledToInt
    {
        [FixedWidthBinaryField(0, 3, BinaryFieldType.PackedDecimal, Scale = 2)]
        public int Amount { get; set; }
    }



    private sealed class ShortText
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Text)]
        public string Code { get; set; } = string.Empty;
    }



    private sealed class DecimalAsBinary
    {
        [FixedWidthBinaryField(0, 4, BinaryFieldType.Binary)]
        public decimal Count { get; set; }
    }



    [Fact]
    public void A_type_without_binary_fields_is_rejected_with_its_full_name()
    {
        using var stream = new MemoryStream();

        var ex = Assert.Throws<InvalidOperationException>(() => new FixedWidthBinaryExtractor<NoFields>(stream));

        Assert.Equal
        (
            $"Type '{typeof(NoFields).FullName}' has no [FixedWidthBinaryField] properties.",
            ex.Message
        );
    }



    [Fact]
    public void A_duplicate_field_index_is_rejected_with_the_index_and_type()
    {
        using var stream = new MemoryStream();

        var ex = Assert.Throws<InvalidOperationException>(() => new FixedWidthBinaryExtractor<DuplicateIndex>(stream));

        Assert.Equal
        (
            $"Duplicate [FixedWidthBinaryField] index 0 on type '{typeof(DuplicateIndex).FullName}'.",
            ex.Message
        );
    }



    [Fact]
    public void A_date_text_field_without_a_format_is_told_to_declare_one()
    {
        using var stream = new MemoryStream();

        var ex = Assert.Throws<InvalidOperationException>(() => new FixedWidthBinaryExtractor<DateWithoutFormat>(stream));

        Assert.Equal
        (
            $"The [FixedWidthBinaryField] property 'Posted' on type '{typeof(DateWithoutFormat).FullName}' is a DateTime " +
            "text field and needs a Format on its [FixedWidthBinaryField] attribute (e.g. Format = \"yyyyMMdd\") so it can be read back.",
            ex.Message
        );
    }



    [Fact]
    public void A_binary_field_on_a_non_numeric_property_lists_the_property_types_it_can_map_to()
    {
        using var stream = new MemoryStream();

        var ex = Assert.Throws<InvalidOperationException>(() => new FixedWidthBinaryExtractor<GuidAsBinary>(stream));

        Assert.Equal
        (
            $"The [FixedWidthBinaryField] property 'Id' on type '{typeof(GuidAsBinary).FullName}' is a Binary field on a " +
            "property of type 'System.Guid'. Binary and PackedDecimal fields decode to a number: map them to a numeric, " +
            "bool, char, string or enum property (or a Nullable of one).",
            ex.Message
        );
    }



    [Fact]
    public async Task Extracting_a_field_of_an_unknown_type_names_the_type_value()
    {
        using var stream = new MemoryStream(new byte[] { 0x00, 0x01 });
        using var extractor = new FixedWidthBinaryExtractor<UnknownFieldType>(stream);

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal
        (
            "Unknown BinaryFieldType '99'.",
            ex.Message
        );
    }



    [Fact]
    public async Task Loading_a_field_of_an_unknown_type_names_the_type_value()
    {
        using var stream = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<UnknownFieldType>(stream);
        var records = new[] { new UnknownFieldType { Value = 1 } }.ToAsyncEnumerable();

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await loader.LoadAsync(records, CancellationToken.None)
        );

        Assert.Equal
        (
            "Unknown BinaryFieldType '99'.",
            ex.Message
        );
    }



    [Fact]
    public async Task A_field_that_cannot_be_decoded_is_reported_with_its_record_offset_bytes_type_and_property()
    {
        using var stream = new MemoryStream(new byte[] { 0x00, 0x01, 0x1A, 0x0C });
        using var extractor = new FixedWidthBinaryExtractor<BadPacked>(stream);

        var ex = await Assert.ThrowsAsync<FieldConversionException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal
        (
            "Record 1: could not decode the PackedDecimal field at byte offset 2 (bytes 1A-0C) to type 'Int32' " +
            "for property 'Amount': Invalid packed-decimal digit nibble 0xA at byte 0.",
            ex.Message
        );
    }



    [Fact]
    public async Task A_scaled_packed_decimal_on_an_integral_property_explains_how_to_map_it()
    {
        using var stream = new MemoryStream(new byte[] { 0x12, 0x34, 0x5C });
        using var extractor = new FixedWidthBinaryExtractor<ScaledToInt>(stream);

        var ex = await Assert.ThrowsAsync<FieldConversionException>
        (
            async () => await extractor.ExtractAsync(CancellationToken.None).ToListAsync()
        );

        Assert.Equal
        (
            "Value 123.45 for property 'Amount' has a fractional part and cannot be assigned to the integral type " +
            "'Int32'. Map the field to a decimal or floating-point property, or declare Scale = 0.",
            ex.InnerException!.Message
        );
    }



    [Fact]
    public async Task A_text_value_longer_than_its_field_reports_both_lengths_and_the_property()
    {
        using var stream = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<ShortText>(stream);
        var records = new[] { new ShortText { Code = "TOOLONG" } }.ToAsyncEnumerable();

        var ex = await Assert.ThrowsAsync<FieldOverflowException>
        (
            async () => await loader.LoadAsync(records, CancellationToken.None)
        );

        Assert.Equal
        (
            "Value 'TOOLONG' is 7 characters, longer than the 4-byte field 'Code'.",
            ex.Message
        );
    }



    [Fact]
    public async Task A_text_field_written_with_a_multi_byte_encoding_says_a_single_byte_encoding_is_required()
    {
        using var stream = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<ShortText>
        (
            stream,
            new FixedWidthBinaryLoaderOptions { Encoding = Encoding.UTF8 }
        );
        var records = new[] { new ShortText { Code = "\u00e9" } }.ToAsyncEnumerable();

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await loader.LoadAsync(records, CancellationToken.None)
        );

        Assert.Equal
        (
            "Text field 'Code' encoded to 5 bytes for a 4-byte field; binary records require a single-byte encoding for text fields.",
            ex.Message
        );
    }



    [Fact]
    public async Task A_fractional_value_for_a_binary_field_is_reported_with_its_record_property_and_offset()
    {
        using var stream = new MemoryStream();
        using var loader = new FixedWidthBinaryLoader<DecimalAsBinary>(stream);
        var records = new[] { new DecimalAsBinary { Count = 1.5m } }.ToAsyncEnumerable();

        var ex = await Assert.ThrowsAsync<FieldConversionException>
        (
            async () => await loader.LoadAsync(records, CancellationToken.None)
        );

        Assert.Equal
        (
            "Record 1: could not encode value '1.5' of property 'Count' as the Binary field at byte offset 0: " +
            "The value 1.5 has a fractional part and cannot be stored in a binary integer field.",
            ex.Message
        );
    }
}
