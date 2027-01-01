using System.Diagnostics.CodeAnalysis;
using System;
using System.IO;
using System.Text;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Wolfgang.Etl.FixedWidth.Generated;
using Wolfgang.Etl.FixedWidth.Parsing;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins behaviour of the parsing internals (field descriptors, field maps, the line parser and
/// the byte-counting reader) that surviving Stryker mutants showed was not asserted (#920).
/// </summary>
public class MutantKillsParsingAreaTests
{
    // ------------------------------------------------------------------
    // Test POCOs
    // ------------------------------------------------------------------

    // The POCOs used with FieldDescriptor carry no [FixedWidthField], so the source generator
    // registers nothing for them and each test controls the registry entries itself.
    [ExcludeFromCodeCoverage] // test POCO
    private class GetterSentinelHost
    {
        public string Name { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class SetterSentinelHost
    {
        public string Name { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class InheritedBase
    {
        public string Name { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed class InheritedGetterDerived : InheritedBase
    {
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed class InheritedSetterDerived : InheritedBase
    {
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class PrivateGetterHost
    {
        private string _name = string.Empty;



        public string Name
        {
            private get => _name;
            set => _name = value;
        }



        public string Echo() => _name;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class FactorySentinelHost
    {
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class NoParameterlessCtorHost
    {
        public NoParameterlessCtorHost(int value)
        {
            Value = value;
        }



        public int Value { get; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class OnlySkipRecord
    {
        [FixedWidthSkip(0, 3)]
        public string Ignored { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class NoSetterRecord
    {
        [FixedWidthField(0, 3)]
        public string Code { get; private set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class DuplicateIndexRecord
    {
        [FixedWidthField(0, 3)]
        public string First { get; set; } = string.Empty;



        [FixedWidthField(0, 3)]
        public string Second { get; set; } = string.Empty;
    }



    private class ThreeCharRecord
    {
        [FixedWidthField(0, 3)]
        public string Code { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class IntRecord
    {
        [FixedWidthField(0, 3)]
        public int Amount { get; set; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class WriteOnlyFieldRecord
    {
        private string _code = string.Empty;



        [FixedWidthField(0, 3)]
        public string Code
        {
            private get => _code;
            set => _code = value;
        }



        public string Echo() => _code;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private class UnmappedRecord
    {
        public string Code { get; set; } = string.Empty;
    }



    private static FieldDescriptor DescriptorFor(Type type, string propertyName)
        => new
        (
            type.GetProperty(propertyName)!,
            new FixedWidthFieldAttribute(0, 5),
            start: 0,
            absoluteColumnIndex: 0
        );



    // ------------------------------------------------------------------
    // FieldDescriptor — accessor resolution
    // ------------------------------------------------------------------

    [Fact]
    public void A_registered_getter_for_the_record_type_is_used_instead_of_a_compiled_one()
    {
        Func<object, object?> sentinel = _ => "from registry";
        GeneratedAccessorRegistry.RegisterGetter(typeof(GetterSentinelHost), nameof(GetterSentinelHost.Name), sentinel);

        var descriptor = DescriptorFor(typeof(GetterSentinelHost), nameof(GetterSentinelHost.Name));

        Assert.Same
        (
            sentinel,
            descriptor.Getter
        );
    }



    [Fact]
    public void A_registered_setter_for_the_record_type_is_used_instead_of_a_compiled_one()
    {
        Action<object, object?> sentinel = (_, _) => { };
        GeneratedAccessorRegistry.RegisterSetter(typeof(SetterSentinelHost), nameof(SetterSentinelHost.Name), sentinel);

        var descriptor = DescriptorFor(typeof(SetterSentinelHost), nameof(SetterSentinelHost.Name));

        Assert.Same
        (
            sentinel,
            descriptor.Setter
        );
    }



    [Fact]
    public void An_inherited_property_looks_up_its_getter_under_the_derived_record_type_first()
    {
        Func<object, object?> sentinel = _ => "from derived registration";
        GeneratedAccessorRegistry.RegisterGetter(typeof(InheritedGetterDerived), nameof(InheritedBase.Name), sentinel);

        var descriptor = DescriptorFor(typeof(InheritedGetterDerived), nameof(InheritedBase.Name));

        Assert.Same
        (
            sentinel,
            descriptor.Getter
        );
    }



    [Fact]
    public void An_inherited_property_looks_up_its_setter_under_the_derived_record_type_first()
    {
        Action<object, object?> sentinel = (_, _) => { };
        GeneratedAccessorRegistry.RegisterSetter(typeof(InheritedSetterDerived), nameof(InheritedBase.Name), sentinel);

        var descriptor = DescriptorFor(typeof(InheritedSetterDerived), nameof(InheritedBase.Name));

        Assert.Same
        (
            sentinel,
            descriptor.Setter
        );
    }



    [Fact]
    public void A_property_with_a_private_getter_and_no_registered_getter_has_no_getter()
    {
        var descriptor = DescriptorFor(typeof(PrivateGetterHost), nameof(PrivateGetterHost.Name));

        Assert.Null(descriptor.Getter);
    }



    [Fact]
    public void A_property_with_a_private_getter_still_gets_a_working_compiled_setter()
    {
        var descriptor = DescriptorFor(typeof(PrivateGetterHost), nameof(PrivateGetterHost.Name));
        var host = new PrivateGetterHost();

        descriptor.Setter(host, "abc");

        Assert.Equal("abc", host.Echo());
    }



    // ------------------------------------------------------------------
    // FieldMapResult.CompileFactory
    // ------------------------------------------------------------------

    [Fact]
    public void CompileFactory_returns_the_registered_factory_when_one_exists()
    {
        Func<object> sentinel = () => new FactorySentinelHost();
        GeneratedAccessorRegistry.RegisterFactory(typeof(FactorySentinelHost), sentinel);

        var factory = FieldMapResult.CompileFactory(typeof(FactorySentinelHost));

        Assert.Same
        (
            sentinel,
            factory
        );
    }



    [Fact]
    public void The_factory_for_a_type_without_a_parameterless_constructor_throws_a_message_naming_the_type()
    {
        var factory = FieldMapResult.CompileFactory(typeof(NoParameterlessCtorHost));

        var ex = Assert.Throws<InvalidOperationException>(() => factory());

        Assert.Equal
        (
            $"Type '{typeof(NoParameterlessCtorHost).FullName}' has no public parameterless constructor. " +
            "Records must have a public parameterless constructor for extraction.",
            ex.Message
        );
    }



    // ------------------------------------------------------------------
    // FieldMap
    // ------------------------------------------------------------------

    [Fact]
    public void A_type_whose_only_columns_are_skips_is_rejected_with_a_message_naming_the_type()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => FieldMap.GetResult(typeof(OnlySkipRecord)));

        Assert.Equal
        (
            $"Type '{typeof(OnlySkipRecord).FullName}' has no [FixedWidthField] properties, " +
            "so there is nothing to map. Decorate at least one public property with " +
            "[FixedWidthField]; if the attributes exist, they may have been " +
            "trimmed (add a [DynamicDependency] / TrimmerRootDescriptor for the record type).",
            ex.Message
        );
    }



    [Fact]
    public void A_mapped_property_without_a_public_setter_is_rejected_with_a_message_naming_it()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => FieldMap.GetResult(typeof(NoSetterRecord)));

        Assert.Equal
        (
            $"Property 'Code' on '{typeof(NoSetterRecord).FullName}' is decorated with " +
            "[FixedWidthField] but has no public setter.",
            ex.Message
        );
    }



    [Fact]
    public void A_duplicate_column_index_is_rejected_with_a_message_naming_the_index()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => FieldMap.GetResult(typeof(DuplicateIndexRecord)));

        Assert.Equal
        (
            $"Type '{typeof(DuplicateIndexRecord).FullName}' has duplicate column Index value 0. " +
            "Each [FixedWidthField] and [FixedWidthSkip] must have a unique Index.",
            ex.Message
        );
    }



    [Fact]
    public void The_column_layout_rejects_a_duplicate_column_index()
    {
        var ex = Assert.Throws<InvalidOperationException>(() => FieldMap.GetColumnLayout(typeof(DuplicateIndexRecord)));

        Assert.Contains("duplicate column Index value 0", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void The_column_layout_of_a_type_with_no_mapped_columns_is_empty()
    {
        var columns = FieldMap.GetColumnLayout(typeof(UnmappedRecord));

        Assert.Empty(columns);
    }



    // ------------------------------------------------------------------
    // FixedWidthLineParser
    // ------------------------------------------------------------------

    [Fact]
    public void Writing_a_field_whose_property_has_no_public_getter_fails_with_a_message_naming_it()
    {
        var fieldMap = FieldMap.GetResult<WriteOnlyFieldRecord>();
        using var writer = new StringWriter();

        var ex = Assert.Throws<InvalidOperationException>
        (
            () => FixedWidthLineParser.WriteRecord
            (
                writer,
                new WriteOnlyFieldRecord(),
                fieldMap,
                FixedWidthConverter.Strict,
                fieldDelimiter: null
            )
        );

        Assert.Equal
        (
            "Property 'Code' has no public getter. " +
            "The loader requires readable properties to format field values.",
            ex.Message
        );
    }



    [Fact]
    public void A_field_whose_property_has_no_public_getter_can_still_be_parsed()
    {
        var fieldMap = FieldMap.GetResult<WriteOnlyFieldRecord>();

        var record = FixedWidthLineParser.ParseLine<WriteOnlyFieldRecord>("abc", 1, fieldMap);

        Assert.Equal("abc", record.Echo());
    }



    [Fact]
    public void A_value_converter_that_returns_too_long_a_string_fails_with_a_message_naming_the_property()
    {
        var fieldMap = FieldMap.GetResult<ThreeCharRecord>();
        using var writer = new StringWriter();

        var ex = Assert.Throws<FieldOverflowException>
        (
            () => FixedWidthLineParser.WriteRecord
            (
                writer,
                new ThreeCharRecord { Code = "x" },
                fieldMap,
                (_, _) => "12345",
                fieldDelimiter: null
            )
        );

        Assert.Equal
        (
            "The value converter returned a string of length 5 " +
            "for property 'Code' which exceeds the defined field " +
            "width of 3. Ensure your ValueConverter honors the " +
            "FieldLength in FieldContext.",
            ex.Message
        );
    }



    [Fact]
    public void A_header_converter_that_returns_too_long_a_string_fails_with_a_message_naming_the_property()
    {
        var fieldMap = FieldMap.GetResult<ThreeCharRecord>();
        using var writer = new StringWriter();

        var ex = Assert.Throws<FieldOverflowException>
        (
            () => FixedWidthLineParser.WriteHeader
            (
                writer,
                fieldMap,
                (_, _) => "12345",
                fieldDelimiter: null
            )
        );

        Assert.Equal
        (
            "The header converter returned a string of length 5 for property " +
            "'Code' which exceeds the defined field width of 3.",
            ex.Message
        );
    }



    [Fact]
    public void A_field_that_cannot_be_converted_fails_with_a_message_naming_the_line_value_type_and_property()
    {
        var fieldMap = FieldMap.GetResult<IntRecord>();

        var ex = Assert.Throws<FieldConversionException>
        (
            () => FixedWidthLineParser.ParseLine<IntRecord>("abc", 7, fieldMap)
        );

        Assert.Equal
        (
            "Line 7: could not convert value 'abc' to type 'Int32' for property 'Amount'.",
            ex.Message
        );
    }



    // ------------------------------------------------------------------
    // ByteCountingLineReader
    // ------------------------------------------------------------------

    [Fact]
    public void A_non_positive_buffer_size_is_rejected_with_an_explanatory_message()
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>
        (
            () => new ByteCountingLineReader(new StringReader(string.Empty), Encoding.UTF8, bufferSize: 0)
        );

        Assert.StartsWith("Buffer size must be greater than zero.", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void Disposing_the_byte_counting_reader_disposes_the_inner_reader()
    {
        var inner = new StringReader("abc");
        var reader = new ByteCountingLineReader(inner, Encoding.UTF8);

        reader.Dispose();

        Assert.Throws<ObjectDisposedException>(() => inner.Peek());
    }
}
