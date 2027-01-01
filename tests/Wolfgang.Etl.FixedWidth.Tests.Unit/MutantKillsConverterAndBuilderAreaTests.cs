using System.Diagnostics.CodeAnalysis;
using System;
using System.ComponentModel;
using System.Globalization;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins behaviour of <see cref="FixedWidthConverter"/>, <see cref="FixedWidthSchemaBuilder{T}"/>
/// and <see cref="FixedWidthTransformer{TSource, TDestination}"/> that surviving Stryker mutants
/// showed was not asserted (#920).
/// </summary>
public class MutantKillsConverterAndBuilderAreaTests
{
    // ------------------------------------------------------------------
    // Test POCOs
    // ------------------------------------------------------------------

    private sealed class ParsedByCustomConverter
    {
        public ParsedByCustomConverter(string text)
        {
            Text = text;
        }



        public string Text { get; }
    }



    private sealed class CustomTextConverter : TypeConverter
    {
        public override bool CanConvertFrom(ITypeDescriptorContext? context, Type sourceType)
            => sourceType == typeof(string);



        public override object? ConvertFrom(ITypeDescriptorContext? context, CultureInfo? culture, object? value)
            => new ParsedByCustomConverter((string)value!);
    }



    private sealed class NullToString
    {
        public override string ToString() => null!;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class PlainRecord
    {
        public string Code { get; set; } = string.Empty;



        public string ReadOnlyCode { get; private set; } = string.Empty;
    }



    public class TransformSource
    {
        public string Name { get; set; } = string.Empty;
    }



    public class TransformDestination
    {
        public string Name { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    public class DestinationWithoutParameterlessCtor
    {
        public DestinationWithoutParameterlessCtor(string name)
        {
            Name = name;
        }



        public string Name { get; set; }
    }



    private static FieldContext ContextFor(Type propertyType, int fieldLength, string? format = null)
        => new
        (
            "Prop",
            propertyType,
            fieldLength,
            ' ',
            FieldAlignment.Left,
            format,
            "Prop"
        );



    // ------------------------------------------------------------------
    // FixedWidthConverter
    // ------------------------------------------------------------------

    [Fact]
    public void Strict_rejects_an_overlong_value_with_a_message_naming_the_property_and_widths()
    {
        var ex = Assert.Throws<FieldOverflowException>
        (
            () => FixedWidthConverter.Strict("abcdef", ContextFor(typeof(string), 3))
        );

        Assert.Equal
        (
            "Value for property 'Prop' has length 6 which exceeds the defined field width of 3.",
            ex.Message
        );
    }



    [Fact]
    public void Truncate_clips_an_overlong_value_to_the_field_width()
    {
        var result = FixedWidthConverter.Truncate("abcdef", ContextFor(typeof(string), 3));

        Assert.Equal("abc", result);
    }



    [Fact]
    public void StrictHeader_rejects_an_overlong_label_with_a_message_naming_the_label_and_widths()
    {
        var ex = Assert.Throws<FieldOverflowException>
        (
            () => FixedWidthConverter.StrictHeader("LongLabel", ContextFor(typeof(string), 4))
        );

        Assert.Equal
        (
            "Header label 'LongLabel' for property 'Prop' " +
            "has length 9 which exceeds the defined field width " +
            "of 4.",
            ex.Message
        );
    }



    [Fact]
    public void Writing_a_date_without_a_format_fails_with_a_message_explaining_the_format_requirement()
    {
        var ex = Assert.Throws<InvalidOperationException>
        (
            () => FixedWidthConverter.ConvertToString(new DateTime(2026, 1, 2), ContextFor(typeof(DateTime), 8))
        );

        Assert.Equal
        (
            "Property 'Prop' is of type 'DateTime' " +
            "but no Format was specified on the [FixedWidthField] attribute. " +
            "Fixed-width date and time fields require an explicit format string " +
            "(e.g. \"yyyyMMdd\", \"HHmmss\").",
            ex.Message
        );
    }



    [Fact]
    public void A_value_whose_ToString_returns_null_is_written_as_an_empty_string()
    {
        var text = FixedWidthConverter.ConvertToString(new NullToString(), ContextFor(typeof(NullToString), 3));

        Assert.Equal(string.Empty, text);
    }



    [Fact]
    public void Parsing_a_date_without_a_format_fails_with_a_message_explaining_the_format_requirement()
    {
        var ex = Assert.Throws<InvalidOperationException>
        (
            () => FixedWidthConverter.ParseValue("20260102".AsMemory(), typeof(DateTime), format: null)
        );

        Assert.Equal
        (
            "Cannot parse a value of type 'DateTime' without " +
            "a format string. Specify a Format on the [FixedWidthField] " +
            "attribute (e.g. \"yyyyMMdd\", \"HHmmss\").",
            ex.Message
        );
    }



    [Fact]
    public void ParseValue_uses_the_supplied_type_converter_for_a_type_it_cannot_parse_itself()
    {
        var result = FixedWidthConverter.ParseValue
        (
            "hello".AsMemory(),
            typeof(ParsedByCustomConverter),
            format: null,
            cachedConverter: new CustomTextConverter()
        );

        var parsed = Assert.IsType<ParsedByCustomConverter>(result);
        Assert.Equal("hello", parsed.Text);
    }



    // ------------------------------------------------------------------
    // FixedWidthSchemaBuilder
    // ------------------------------------------------------------------

    [Fact]
    public void Field_with_a_null_selector_names_the_selector_parameter()
    {
        var builder = new FixedWidthSchemaBuilder<PlainRecord>();

        var ex = Assert.Throws<ArgumentNullException>
        (
            () => builder.Field<string>(null!, 0, 3)
        );

        Assert.Equal("selector", ex.ParamName);
    }



    [Fact]
    public void Field_on_a_property_without_a_public_setter_fails_with_a_message_naming_it()
    {
        var builder = new FixedWidthSchemaBuilder<PlainRecord>();

        var ex = Assert.Throws<InvalidOperationException>
        (
            () => builder.Field(r => r.ReadOnlyCode, 0, 3)
        );

        Assert.Equal
        (
            $"Property 'ReadOnlyCode' on '{typeof(PlainRecord).FullName}' has no public setter; " +
            "a fixed-width field must be writable for extraction.",
            ex.Message
        );
    }



    [Fact]
    public void Build_with_only_skipped_columns_fails_with_a_message_asking_for_a_field()
    {
        var builder = new FixedWidthSchemaBuilder<PlainRecord>()
            .Skip(0, 3);

        var ex = Assert.Throws<InvalidOperationException>(() => builder.Build());

        Assert.Equal("The schema must define at least one field.", ex.Message);
    }



    [Fact]
    public void Build_with_a_duplicate_index_fails_with_a_message_naming_the_index()
    {
        var builder = new FixedWidthSchemaBuilder<PlainRecord>()
            .Field(r => r.Code, 2, 3)
            .Skip(2, 1);

        var ex = Assert.Throws<InvalidOperationException>(() => builder.Build());

        Assert.Equal
        (
            "Duplicate column index 2. Each field and skip must have a unique index.",
            ex.Message
        );
    }



    // ------------------------------------------------------------------
    // FixedWidthTransformer
    // ------------------------------------------------------------------

    [Fact]
    public async Task The_transformer_logs_its_start_with_the_source_and_destination_type_names()
    {
        var logger = new SpyLogger<FixedWidthTransformer<TransformSource, TransformDestination>>();
        using var transformer = new FixedWidthTransformer<TransformSource, TransformDestination>
        (
            s => new TransformDestination { Name = s.Name },
            logger
        );

        await transformer
            .TransformAsync(new[] { new TransformSource { Name = "a" } }.ToAsyncEnumerable(), CancellationToken.None)
            .ToListAsync();

        Assert.Contains
        (
            logger.Entries,
            e => e.Message.StartsWith
            (
                "Transformation started for TransformSource -> TransformDestination. SkipItemCount=0, MaximumItemCount=",
                StringComparison.Ordinal
            )
        );
    }



    [Fact]
    public void ByMatchingProperties_without_a_parameterless_destination_constructor_fails_with_a_message_naming_the_type()
    {
        var ex = Assert.Throws<InvalidOperationException>
        (
            () => FixedWidthTransformer<TransformSource, DestinationWithoutParameterlessCtor>.ByMatchingProperties()
        );

        Assert.Equal
        (
            $"Type '{typeof(DestinationWithoutParameterlessCtor).FullName}' needs a public parameterless constructor " +
            "for FixedWidthTransformer.ByMatchingProperties().",
            ex.Message
        );
    }
}
