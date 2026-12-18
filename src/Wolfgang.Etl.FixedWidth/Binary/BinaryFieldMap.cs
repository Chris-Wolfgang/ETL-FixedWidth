using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Linq;
using System.Linq.Expressions;
using System.Reflection;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Wolfgang.Etl.FixedWidth.Enums;

namespace Wolfgang.Etl.FixedWidth.Binary;

/// <summary>
/// Builds the <see cref="BinaryRecordMap"/> for a record type from its
/// <see cref="FixedWidthBinaryFieldAttribute"/>-decorated properties.
/// </summary>
internal static class BinaryFieldMap
{
    // One map per record type, like FieldMap.Cache: building it reflects over the type and
    // compiles a getter, setter and factory expression per field, which is far too costly to
    // repeat for every extractor / loader instance. A type whose layout is invalid throws from
    // Build and is never cached, so every construction reports the same error.
    private static readonly ConcurrentDictionary<Type, BinaryRecordMap> Cache = new();



    internal static BinaryRecordMap GetResult<[DynamicallyAccessedMembers(TrimmedMembers.Record)] T>() => GetResult(typeof(T));



    internal static BinaryRecordMap GetResult([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type)
    {
        // Not GetOrAdd(type, Build): a delegate to a method with an annotated parameter
        // loses the annotation (IL2111). See FieldMap.GetResult.
        if (Cache.TryGetValue(type, out var cached))
        {
            return cached;
        }

        return Cache.GetOrAdd(type, Build(type));
    }



    private static BinaryRecordMap Build([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type)
    {
        // A small class (not a ValueTuple) - net462/netstandard2.0 have no System.ValueTuple. Collecting the
        // attributed properties in a loop keeps Attribute non-null by construction, so no null-forgiving
        // operator is needed downstream.
        var found = new List<FieldEntry>();
        foreach (var property in type.GetProperties(BindingFlags.Public | BindingFlags.Instance))
        {
            var attribute = property.GetCustomAttribute<FixedWidthBinaryFieldAttribute>();
            if (attribute != null)
            {
                found.Add(new FieldEntry(property, attribute));
            }
        }

        var entries = found
            .OrderBy(x => x.Attribute.Index)
            .ToList();

        if (entries.Count == 0)
        {
            throw new InvalidOperationException($"Type '{type.FullName}' has no [FixedWidthBinaryField] properties.");
        }

        var seen = new HashSet<int>();
        var descriptors = new List<BinaryFieldDescriptor>(entries.Count);
        var offset = 0;

        foreach (var entry in entries)
        {
            var attribute = entry.Attribute;
            if (!seen.Add(attribute.Index))
            {
                throw new InvalidOperationException($"Duplicate [FixedWidthBinaryField] index {attribute.Index} on type '{type.FullName}'.");
            }

            ValidateField(type, entry.Property, attribute);
            descriptors.Add(new BinaryFieldDescriptor(entry.Property, attribute, offset, CompileSetter(entry.Property), CompileGetter(entry.Property)));
            offset += attribute.ByteLength;
        }

        return new BinaryRecordMap(descriptors.AsReadOnly(), offset, CreateFactory(type));
    }



    private sealed class FieldEntry
    {
        internal FieldEntry(PropertyInfo property, FixedWidthBinaryFieldAttribute attribute)
        {
            Property = property;
            Attribute = attribute;
        }



        internal PropertyInfo Property { get; }



        internal FixedWidthBinaryFieldAttribute Attribute { get; }
    }



    /// <summary>
    /// <see langword="true"/> for the property types a decoded number can be assigned to:
    /// the primitive numerics, <see cref="bool"/>, <see cref="char"/>, <see cref="string"/> and enums
    /// (nullable or not). <see cref="DateTime"/>, <see cref="Guid"/>, <see cref="TimeSpan"/> and other
    /// structs or classes are rejected when the map is built instead of failing on the first record.
    /// </summary>
    private static bool IsNumericConvertible(Type propertyType)
    {
        var type = Nullable.GetUnderlyingType(propertyType) ?? propertyType;
        if (type.IsEnum)
        {
            return true;
        }

        var code = Type.GetTypeCode(type);
        return code is not (TypeCode.Object or TypeCode.DateTime or TypeCode.DBNull or TypeCode.Empty);
    }



    private static bool IsTemporal(Type propertyType)
    {
        var type = Nullable.GetUnderlyingType(propertyType) ?? propertyType;
        return type == typeof(DateTime) || type == typeof(DateTimeOffset) || type == typeof(TimeSpan);
    }



    private static void ValidateField(Type type, PropertyInfo property, FixedWidthBinaryFieldAttribute attribute)
    {
        var where = $"[FixedWidthBinaryField] property '{property.Name}' on type '{type.FullName}'";

        if (property.GetMethod == null || !property.GetMethod.IsPublic)
        {
            throw new InvalidOperationException($"The {where} has no public getter, which is required to write the field.");
        }

        if (property.SetMethod == null || !property.SetMethod.IsPublic)
        {
            throw new InvalidOperationException($"The {where} has no public setter, which is required to read the field.");
        }

        if (attribute.Type == BinaryFieldType.Binary && (attribute.ByteLength < 1 || attribute.ByteLength > 8))
        {
            throw new InvalidOperationException
            (
                $"The {where} is a binary integer field of {attribute.ByteLength} bytes; binary integer fields must be 1-8 bytes."
            );
        }

        if (attribute.Type == BinaryFieldType.Text && string.IsNullOrEmpty(attribute.Format) && IsTemporal(property.PropertyType))
        {
            throw new InvalidOperationException
            (
                $"The {where} is a {property.PropertyType.Name} text field and needs a Format on its " +
                "[FixedWidthBinaryField] attribute (e.g. Format = \"yyyyMMdd\") so it can be read back."
            );
        }

        if (attribute.Type is BinaryFieldType.Binary or BinaryFieldType.PackedDecimal && !IsNumericConvertible(property.PropertyType))
        {
            throw new InvalidOperationException
            (
                $"The {where} is a {attribute.Type} field on a property of type '{property.PropertyType.FullName}'. " +
                "Binary and PackedDecimal fields decode to a number: map them to a numeric, bool, char, string " +
                "or enum property (or a Nullable of one)."
            );
        }

        if (attribute.Type == BinaryFieldType.PackedDecimal && attribute.Scale < 0)
        {
            throw new InvalidOperationException($"The {where} has a negative Scale ({attribute.Scale}); Scale must be zero or greater.");
        }
    }


#if NET8_0_OR_GREATER
    [System.Diagnostics.CodeAnalysis.UnconditionalSuppressMessage("AOT", "IL3050",
        Justification = "Expression.Compile is RequiresDynamicCode but falls back to the interpreter under Native AOT, so the compiled setter still runs correctly (without JIT speed). See #153.")]
#endif
    private static Action<object, object?> CompileSetter(PropertyInfo property)
    {
        var instance = Expression.Parameter(typeof(object), "instance");
        var value = Expression.Parameter(typeof(object), "value");
        var assign = Expression.Assign
        (
            Expression.Property(property.DeclaringType!.IsValueType
                ? Expression.Unbox(instance, property.DeclaringType)
                : Expression.Convert(instance, property.DeclaringType), property),
            Expression.Convert(value, property.PropertyType)
        );

        return Expression.Lambda<Action<object, object?>>(assign, instance, value).Compile();
    }


#if NET8_0_OR_GREATER
    [System.Diagnostics.CodeAnalysis.UnconditionalSuppressMessage("AOT", "IL3050",
        Justification = "Expression.Compile is RequiresDynamicCode but falls back to the interpreter under Native AOT, so the compiled getter still runs correctly (without JIT speed). See #153.")]
#endif
    private static Func<object, object?> CompileGetter(PropertyInfo property)
    {
        var instance = Expression.Parameter(typeof(object), "instance");
        var access = Expression.Property(Expression.Convert(instance, property.DeclaringType!), property);
        var boxed = Expression.Convert(access, typeof(object));

        return Expression.Lambda<Func<object, object?>>(boxed, instance).Compile();
    }


#if NET8_0_OR_GREATER
    [System.Diagnostics.CodeAnalysis.UnconditionalSuppressMessage("AOT", "IL3050",
        Justification = "Expression.Compile is RequiresDynamicCode but falls back to the interpreter under Native AOT, so the compiled factory still runs correctly (without JIT speed). See #153.")]
#endif
    private static Func<object> CompileFactory(ConstructorInfo ctor)
        => Expression.Lambda<Func<object>>(Expression.Convert(Expression.New(ctor), typeof(object))).Compile();



    // A loader never constructs a record, so a missing parameterless constructor must not fail map
    // construction: the factory throws only when an extractor actually asks for an instance.
    private static Func<object> CreateFactory([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type)
    {
        if (type.IsValueType)
        {
            return Expression.Lambda<Func<object>>(Expression.Convert(Expression.New(type), typeof(object))).Compile();
        }

        var ctor = type.GetConstructor(Type.EmptyTypes);
        if (ctor == null)
        {
            var message = $"Type '{type.FullName}' needs a public parameterless constructor for binary extraction.";
            return () => throw new InvalidOperationException(message);
        }

        return CompileFactory(ctor);
    }
}
