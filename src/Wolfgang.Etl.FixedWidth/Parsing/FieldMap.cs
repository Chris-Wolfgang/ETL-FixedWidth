using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Linq;
using System.Reflection;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Diagnostics;

namespace Wolfgang.Etl.FixedWidth.Parsing;

/// <summary>
/// Resolves, validates, and caches <see cref="FixedWidthFieldAttribute"/> and
/// <see cref="FixedWidthSkipAttribute"/> metadata for a given type.
/// </summary>
internal static class FieldMap
{
    // ------------------------------------------------------------------
    // Fields
    // ------------------------------------------------------------------

    private static readonly ConcurrentDictionary<Type, FieldMapResult> Cache = new();



    // ------------------------------------------------------------------
    // Internal methods
    // ------------------------------------------------------------------

    internal static FieldMapResult GetResult<[DynamicallyAccessedMembers(TrimmedMembers.Record)] T>()
        => GetResult(typeof(T));



    /// <summary>
    /// Non-generic overload of <see cref="GetResult{T}"/> for callers that hold a
    /// <see cref="Type"/> rather than a compile-time type argument (for example
    /// <see cref="FixedWidthSchema.For(Type)"/>).
    /// </summary>
    internal static FieldMapResult GetResult([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type)
    {
        // Not GetOrAdd(type, Resolve): a delegate to a method with an annotated parameter
        // loses the annotation (IL2111). Two threads that miss together both resolve the
        // same immutable map; GetOrAdd keeps the first, so every caller sees one instance.
        if (Cache.TryGetValue(type, out var cached))
        {
            return cached;
        }

        return Cache.GetOrAdd(type, Resolve(type));
    }



    // ------------------------------------------------------------------
    // Private helpers
    // ------------------------------------------------------------------

    // Represents a single entry in the globally-sorted column list — either
    // a mapped field or a skipped column.
#pragma warning disable S3898 // value type only used for internal sorting — equality is never needed
    private readonly struct ColumnEntry
#pragma warning restore S3898
    {
        public ColumnEntry
        (
            PropertyInfo? property,
            FixedWidthFieldAttribute? field,
            int index
        )
        {
            Property = property;
            Field = field;
            Skip = null;
            Index = index;
        }



        public ColumnEntry
        (
            FixedWidthSkipAttribute skip,
            int index
        )
        {
            Property = null;
            Field = null;
            Skip = skip;
            Index = index;
        }



        public PropertyInfo? Property { get; }
        public FixedWidthFieldAttribute? Field { get; }
        public FixedWidthSkipAttribute? Skip { get; }
        public int Index { get; }
        public bool IsSkip => Skip != null;
        public int Length => IsSkip
            ? Skip!.Length
            : Field!.Length;
    }



    private static FieldMapResult Resolve([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type)
    {
        var entries = CollectEntries(type);

        if (entries.Count == 0 || entries.TrueForAll(e => e.IsSkip))
        {
            // A silent empty map reads every line as an all-default record and writes blank
            // lines - the documented symptom of attribute trimming under AOT - so fail loudly,
            // as the binary field map and the schema builder do.
            throw new InvalidOperationException
            (
                $"Type '{type.FullName}' has no [FixedWidthField] properties, " +
                "so there is nothing to map. Decorate at least one public property with " +
                "[FixedWidthField]; if the attributes exist, they may have been " +
                "trimmed (add a [DynamicDependency] / TrimmerRootDescriptor for the record type)."
            );
        }

        ValidateNoDuplicateIndexes(type, entries);

        entries.Sort((a, b) => a.Index.CompareTo(b.Index));

        return BuildResult(type, entries);
    }



    /// <summary>
    /// Collects all <see cref="FixedWidthFieldAttribute"/> and
    /// <see cref="FixedWidthSkipAttribute"/> entries from the type's public properties.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// Thrown when a property decorated with <see cref="FixedWidthFieldAttribute"/>
    /// has no public setter.
    /// </exception>
    private static List<ColumnEntry> CollectEntries([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type)
    {
        var entries = new List<ColumnEntry>();

        foreach (var prop in type.GetProperties(BindingFlags.Public | BindingFlags.Instance))
        {
            var fieldAttr = prop.GetCustomAttribute<FixedWidthFieldAttribute>();
            if (fieldAttr != null)
            {
                if (prop.SetMethod == null || !prop.SetMethod.IsPublic)
                {
                    throw new InvalidOperationException
                    (
                        $"Property '{prop.Name}' on '{type.FullName}' is decorated with " +
                        "[FixedWidthField] but has no public setter."
                    );
                }

                entries.Add(new ColumnEntry(prop, fieldAttr, fieldAttr.Index));
            }

            foreach (var skipAttr in prop.GetCustomAttributes<FixedWidthSkipAttribute>())
            {
                entries.Add(new ColumnEntry(skipAttr, skipAttr.Index));
            }
        }

        return entries;
    }



    /// <summary>
    /// Throws if any two entries share the same column index.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// Thrown when two or more entries share the same column index value.
    /// </exception>
    private static void ValidateNoDuplicateIndexes(Type type, List<ColumnEntry> entries)
    {
        var duplicate = entries
            .GroupBy(e => e.Index)
            .FirstOrDefault(g => g.Count() > 1);

        if (duplicate != null)
        {
            throw new InvalidOperationException
            (
                $"Type '{type.FullName}' has duplicate column Index value {duplicate.Key}. " +
                "Each [FixedWidthField] and [FixedWidthSkip] must have a unique Index."
            );
        }
    }



    /// <summary>
    /// Walks the sorted entries, accumulates start positions, and builds the
    /// <see cref="FieldMapResult"/>.
    /// </summary>
    private static FieldMapResult BuildResult([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type, List<ColumnEntry> entries)
    {
        var descriptors = new List<FieldDescriptor>();
        var columnWidths = new List<int>(entries.Count);
        var position = 0;
        var absoluteColIndex = 0;

        foreach (var entry in entries)
        {
            if (!entry.IsSkip)
            {
                descriptors.Add(new FieldDescriptor(entry.Property!, entry.Field!, position, absoluteColIndex));
            }

            columnWidths.Add(entry.Length);
            position += entry.Length;
            absoluteColIndex++;
        }

        return new FieldMapResult
        (
            descriptors.AsReadOnly(),
            expectedLineWidth: position,
            totalColumnCount: absoluteColIndex,
            columnWidths: columnWidths.AsReadOnly(),
            factory: FieldMapResult.CompileFactory(type)
        );
    }



    // ------------------------------------------------------------------
    // Layout introspection (public FixedWidthSchema, #22)
    // ------------------------------------------------------------------

    /// <summary>
    /// A single resolved column in position order — either a mapped field or a
    /// skipped column — with its computed start position and absolute column index.
    /// Unlike <see cref="FieldMapResult.Descriptors"/> (fields only), this retains
    /// skipped columns so the layout can be presented in full.
    /// </summary>
#pragma warning disable S3898 // value type only used for internal layout iteration — equality is never needed
    internal readonly struct ColumnLayout
#pragma warning restore S3898
    {
        internal ColumnLayout
        (
            int columnIndex,
            int start,
            PropertyInfo? property,
            FixedWidthFieldAttribute? field,
            FixedWidthSkipAttribute? skip
        )
        {
            ColumnIndex = columnIndex;
            Start = start;
            Property = property;
            Field = field;
            Skip = skip;
        }

        internal int ColumnIndex { get; }

        internal int Start { get; }

        internal PropertyInfo? Property { get; }

        internal FixedWidthFieldAttribute? Field { get; }

        internal FixedWidthSkipAttribute? Skip { get; }

        internal bool IsSkip => Skip != null;

        internal int Length => Skip != null ? Skip.Length : Field!.Length;
    }



    /// <summary>
    /// Returns the resolved column layout — every <see cref="FixedWidthFieldAttribute"/>
    /// and <see cref="FixedWidthSkipAttribute"/> column in <c>Index</c> order, with
    /// computed start positions. Reuses the same collection, validation, and sort as
    /// extraction, so it surfaces identical errors (duplicate indexes, a mapped field
    /// with no public setter).
    /// </summary>
    internal static IReadOnlyList<ColumnLayout> GetColumnLayout([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type)
    {
        var entries = CollectEntries(type);
        if (entries.Count == 0)
        {
            return Array.AsReadOnly(Array.Empty<ColumnLayout>());
        }

        ValidateNoDuplicateIndexes(type, entries);
        entries.Sort((a, b) => a.Index.CompareTo(b.Index));

        var columns = new List<ColumnLayout>(entries.Count);
        var position = 0;
        var columnIndex = 0;
        foreach (var entry in entries)
        {
            columns.Add(new ColumnLayout(columnIndex, position, entry.Property, entry.Field, entry.Skip));
            position += entry.Length;
            columnIndex++;
        }

        return columns.AsReadOnly();
    }
}
