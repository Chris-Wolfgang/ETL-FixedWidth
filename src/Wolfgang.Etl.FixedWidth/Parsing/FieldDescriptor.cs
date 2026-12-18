using System;
using System.ComponentModel;
using System.Globalization;
using System.Linq.Expressions;
using System.Reflection;
using Wolfgang.Etl.FixedWidth.Attributes;

namespace Wolfgang.Etl.FixedWidth.Parsing;

/// <summary>
/// Represents the resolved metadata for a single fixed-width field, including its
/// calculated start position and absolute column index within the record.
/// </summary>
internal sealed class FieldDescriptor
{
    // ------------------------------------------------------------------
    // Constructor
    // ------------------------------------------------------------------

    internal FieldDescriptor
    (
        PropertyInfo property,
        FixedWidthFieldAttribute attribute,
        int start,
        int absoluteColumnIndex
    )
    {
        Property = property;
        Attribute = attribute;
        Start = start;
        AbsoluteColumnIndex = absoluteColumnIndex;
        Context = new FieldContext
        (
            property.Name,
            property.PropertyType,
            attribute.Length,
            attribute.Pad,
            attribute.Alignment,
            attribute.Format,
            attribute.Header ?? property.Name,
            attribute.NumberStyles == FixedWidthFieldAttribute.UnspecifiedNumberStyles
                // Cast selects the NumberStyles? overload of the ctor; without it, the
                // ternary would infer NumberStyles and drop the "unspecified" signal.
                // ReSharper disable once RedundantCast
                ? (NumberStyles?)null
                : attribute.NumberStyles
        );
        Getter = ResolveGetter(property);
        Setter = ResolveSetter(property);
        TypeConverter = TrimSafeReflection.GetConverter(property.PropertyType);
    }



    // ------------------------------------------------------------------
    // Properties
    // ------------------------------------------------------------------

    internal PropertyInfo Property { get; }



    internal FixedWidthFieldAttribute Attribute { get; }



    internal int Start { get; }



    /// <summary>
    /// The zero-based position of this field among all columns in the record,
    /// including skipped columns. Used to correctly offset start positions when
    /// a field delimiter is present.
    /// </summary>
    internal int AbsoluteColumnIndex { get; }



    /// <summary>
    /// Pre-built immutable context for this field, constructed once from the attribute
    /// metadata and reused for every row during formatting.
    /// </summary>
    internal FieldContext Context { get; }



    /// <summary>
    /// Compiled delegate that reads the property value from an instance.
    /// Replaces <see cref="PropertyInfo.GetValue(object)"/> to avoid
    /// reflection overhead on every record.
    /// </summary>
    internal Func<object, object?>? Getter { get; }



    /// <summary>
    /// Compiled delegate that writes a value to the property on an instance.
    /// Replaces <see cref="PropertyInfo.SetValue(object, object)"/> to avoid
    /// reflection overhead on every record.
    /// </summary>
    internal Action<object, object?> Setter { get; }



    /// <summary>
    /// Cached <see cref="System.ComponentModel.TypeConverter"/> for the property type,
    /// resolved once via <see cref="TypeDescriptor.GetConverter(Type)"/> to avoid
    /// repeated lookups on every record.
    /// </summary>
    internal TypeConverter TypeConverter { get; }



    // ------------------------------------------------------------------
    // Delegate resolution — source-generated first, reflection fallback
    // ------------------------------------------------------------------

    /// <summary>
    /// The first type used to key <see cref="Generated.GeneratedAccessorRegistry"/> lookups:
    /// <see cref="MemberInfo.ReflectedType"/>, the concrete record type the property was obtained
    /// from. The generator registers each attributed property under the type that DECLARES it, so
    /// a property inherited from a base type is not found here; the resolvers then try
    /// <see cref="MemberInfo.DeclaringType"/> as the second key.
    /// </summary>
    private static Type? LookupType(PropertyInfo property)
        => property.ReflectedType ?? property.DeclaringType;



    /// <summary>
    /// Resolves the getter delegate: a source-generated getter when one is registered,
    /// otherwise an <see cref="Expression"/>-compiled getter, or <see langword="null"/>
    /// when the property has no public getter (the loader treats that as unreadable).
    /// </summary>
    private static Func<object, object?>? ResolveGetter(PropertyInfo property)
    {
        var lookupType = LookupType(property);
        if (lookupType != null
            && Generated.GeneratedAccessorRegistry.TryGetGetter(lookupType, property.Name, out var generated))
        {
            return generated;
        }

        // The generator registers an inherited property under the type that declares it, so a
        // property reached through a derived record type is found under its DeclaringType.
        if (property.DeclaringType != null
            && property.DeclaringType != lookupType
            && Generated.GeneratedAccessorRegistry.TryGetGetter(property.DeclaringType, property.Name, out var inherited))
        {
            return inherited;
        }

        return property.GetMethod != null && property.GetMethod.IsPublic
            ? CompileGetter(property)
            : null;
    }



    /// <summary>
    /// Resolves the setter delegate: a source-generated setter when one is registered,
    /// otherwise an <see cref="Expression"/>-compiled setter.
    /// </summary>
    private static Action<object, object?> ResolveSetter(PropertyInfo property)
    {
        var lookupType = LookupType(property);
        if (lookupType != null
            && Generated.GeneratedAccessorRegistry.TryGetSetter(lookupType, property.Name, out var generated))
        {
            return generated;
        }

        // See ResolveGetter: inherited properties are registered under their DeclaringType.
        if (property.DeclaringType != null
            && property.DeclaringType != lookupType
            && Generated.GeneratedAccessorRegistry.TryGetSetter(property.DeclaringType, property.Name, out var inherited))
        {
            return inherited;
        }

        return CompileSetter(property);
    }



    // ------------------------------------------------------------------
    // Delegate compilation (reflection fallback)
    // ------------------------------------------------------------------

    /// <summary>
    /// Compiles a getter delegate: (object instance) => (object?)instance.Property
    /// </summary>
#if NET8_0_OR_GREATER
    [System.Diagnostics.CodeAnalysis.UnconditionalSuppressMessage("AOT", "IL3050",
        Justification = "Expression.Compile is RequiresDynamicCode but falls back to the interpreter when RuntimeFeature.IsDynamicCodeSupported is false, so the compiled getter still runs correctly under Native AOT (without JIT speed). See #153.")]
#endif
    private static Func<object, object?> CompileGetter(PropertyInfo property)
    {
        // Parameter: object instance
        var instance = Expression.Parameter(typeof(object), "instance");

        // (DeclaringType)instance
        var cast = Expression.Convert(instance, property.DeclaringType!);

        // ((DeclaringType)instance).Property
        var access = Expression.Property(cast, property);

        // Box value types to object
        var boxed = Expression.Convert(access, typeof(object));

        return Expression.Lambda<Func<object, object?>>(boxed, instance).Compile();
    }



    /// <summary>
    /// Compiles a setter delegate: (object instance, object? value) => instance.Property = (T)value
    /// </summary>
#if NET8_0_OR_GREATER
    [System.Diagnostics.CodeAnalysis.UnconditionalSuppressMessage("AOT", "IL3050",
        Justification = "Expression.Compile is RequiresDynamicCode but falls back to the interpreter when RuntimeFeature.IsDynamicCodeSupported is false, so the compiled setter still runs correctly under Native AOT (without JIT speed). See #153.")]
#endif
    private static Action<object, object?> CompileSetter(PropertyInfo property)
    {
        // Parameters: object instance, object? value
        var instance = Expression.Parameter(typeof(object), "instance");
        var value = Expression.Parameter(typeof(object), "value");

        // (DeclaringType)instance. For a value type, Unbox yields a reference into the boxed
        // instance so the assignment mutates it; Convert would unbox to a temporary copy.
        Expression castInstance = property.DeclaringType!.IsValueType
            ? Expression.Unbox(instance, property.DeclaringType)
            : Expression.Convert(instance, property.DeclaringType);

        // (PropertyType)value — handles unboxing for value types
        var castValue = Expression.Convert(value, property.PropertyType);

        // ((DeclaringType)instance).Property = (PropertyType)value
        var assign = Expression.Assign
        (
            Expression.Property(castInstance, property),
            castValue
        );

        return Expression.Lambda<Action<object, object?>>(assign, instance, value).Compile();
    }
}
