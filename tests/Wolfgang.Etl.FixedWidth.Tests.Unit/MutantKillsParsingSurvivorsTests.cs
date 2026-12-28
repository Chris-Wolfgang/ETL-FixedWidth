using System;
using System.ComponentModel;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.Reflection;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Generated;
using Wolfgang.Etl.FixedWidth.Parsing;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins the parsing and mapping behaviour that Stryker mutants surviving the CI run for #920
/// showed was not asserted: the inherited-accessor lookup in <see cref="FieldDescriptor"/> and
/// the cached <see cref="TypeConverter"/> fast path in <see cref="FixedWidthLineParser"/>.
/// </summary>
public class MutantKillsParsingSurvivorsTests
{
    // ------------------------------------------------------------------
    // Test POCOs and doubles
    // ------------------------------------------------------------------

    // Only the setter is registered for this type, under the property's ReflectedType. The type
    // carries no [FixedWidthField], so the source generator registers nothing for it.
    [ExcludeFromCodeCoverage] // test POCO
    private sealed class DeclaringTypelessOwner
    {
        public string? Value { get; set; }
    }



#nullable disable
    // test double: a property that reports a ReflectedType but no DeclaringType and no public
    // accessors, so the descriptor must not probe the registry with a null declaring type.
    [ExcludeFromCodeCoverage] // test double: reflection metadata without a declaring type
    private sealed class DeclaringTypelessProperty : PropertyInfo
    {
        public override string Name => nameof(DeclaringTypelessOwner.Value);

        public override Type PropertyType => typeof(string);

        public override Type DeclaringType => null;

        public override Type ReflectedType => typeof(DeclaringTypelessOwner);

        public override PropertyAttributes Attributes => PropertyAttributes.None;

        public override bool CanRead => false;

        public override bool CanWrite => false;

        public override MethodInfo[] GetAccessors(bool nonPublic) => Array.Empty<MethodInfo>();

        public override MethodInfo GetGetMethod(bool nonPublic) => null;

        public override MethodInfo GetSetMethod(bool nonPublic) => null;

        public override ParameterInfo[] GetIndexParameters() => Array.Empty<ParameterInfo>();

        public override object GetValue(object obj, BindingFlags invokeAttr, Binder binder, object[] index, CultureInfo culture) => null;

        public override void SetValue(object obj, object value, BindingFlags invokeAttr, Binder binder, object[] index, CultureInfo culture)
        {
        }

        public override object[] GetCustomAttributes(bool inherit) => Array.Empty<object>();

        public override object[] GetCustomAttributes(Type attributeType, bool inherit) => Array.Empty<object>();

        public override bool IsDefined(Type attributeType, bool inherit) => false;
    }



    // test double: the converter the field descriptor caches when the field map is built.
    [ExcludeFromCodeCoverage] // test double: TypeConverter resolved at map time
    private sealed class MapTimeTokenConverter : TypeConverter
    {
        public override bool CanConvertFrom(ITypeDescriptorContext context, Type sourceType)
            => sourceType == typeof(string);

        public override object ConvertFrom(ITypeDescriptorContext context, CultureInfo culture, object value)
            => new ConverterToken("map-time:" + (string)value);
    }



    // test double: the converter TypeDescriptor returns only after the field map was cached.
    [ExcludeFromCodeCoverage] // test double: TypeConverter registered after the map was cached
    private sealed class LateTokenConverter : TypeConverter
    {
        public override bool CanConvertFrom(ITypeDescriptorContext context, Type sourceType)
            => sourceType == typeof(string);

        public override object ConvertFrom(ITypeDescriptorContext context, CultureInfo culture, object value)
            => new ConverterToken("late:" + (string)value);
    }
#nullable restore



    [ExcludeFromCodeCoverage] // test POCO
    [TypeConverter(typeof(MapTimeTokenConverter))]
    private sealed class ConverterToken
    {
        public ConverterToken(string text)
        {
            Text = text;
        }



        public string Text { get; }
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed class ConverterTokenRecord
    {
        [FixedWidthField(0, 5)]
        public ConverterToken? Token { get; set; }
    }



    // ------------------------------------------------------------------
    // FieldDescriptor
    // ------------------------------------------------------------------

    [Fact]
    public void A_property_without_a_declaring_type_resolves_its_registered_setter_and_no_getter()
    {
        GeneratedAccessorRegistry.RegisterSetter
        (
            typeof(DeclaringTypelessOwner),
            nameof(DeclaringTypelessOwner.Value),
            (instance, value) => ((DeclaringTypelessOwner)instance).Value = (string?)value
        );

        var descriptor = new FieldDescriptor
        (
            new DeclaringTypelessProperty(),
            new FixedWidthFieldAttribute(0, 3),
            start: 0,
            absoluteColumnIndex: 0
        );
        var owner = new DeclaringTypelessOwner();
        descriptor.Setter(owner, "abc");

        Assert.Null(descriptor.Getter);
        Assert.Equal("abc", owner.Value);
    }



    // ------------------------------------------------------------------
    // FixedWidthLineParser
    // ------------------------------------------------------------------

    [Fact]
    public void The_default_parser_converts_with_the_type_converter_cached_when_the_field_map_was_built()
    {
        var fieldMap = FieldMap.GetResult<ConverterTokenRecord>();
        var provider = TypeDescriptor.AddAttributes
        (
            typeof(ConverterToken),
            new TypeConverterAttribute(typeof(LateTokenConverter))
        );

        try
        {
            var record = FixedWidthLineParser.ParseLine<ConverterTokenRecord>("abc  ", 1, fieldMap);

            Assert.Equal("map-time:abc", record.Token!.Text);
        }
        finally
        {
            TypeDescriptor.RemoveProvider(provider, typeof(ConverterToken));
        }
    }
}
