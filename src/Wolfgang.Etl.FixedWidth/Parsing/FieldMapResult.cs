using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Linq.Expressions;
using Wolfgang.Etl.FixedWidth.Diagnostics;

namespace Wolfgang.Etl.FixedWidth.Parsing;

/// <summary>
/// The resolved result from <see cref="FieldMap"/>, carrying the ordered field descriptors,
/// the pre-computed expected line width (sum of all field and skip lengths), and the total
/// column count including skipped columns.
/// </summary>
internal sealed class FieldMapResult
{
    // ------------------------------------------------------------------
    // Constructor
    // ------------------------------------------------------------------

    internal FieldMapResult
    (
        IReadOnlyList<FieldDescriptor> descriptors,
        int expectedLineWidth,
        int totalColumnCount,
        IReadOnlyList<int> columnWidths,
        Func<object> factory
    )
    {
        Descriptors = descriptors;
        ExpectedLineWidth = expectedLineWidth;
        TotalColumnCount = totalColumnCount;
        ColumnWidths = columnWidths;
        Factory = factory;
    }



    // ------------------------------------------------------------------
    // Properties
    // ------------------------------------------------------------------

    /// <summary>
    /// The ordered, start-position-resolved field descriptors for the type.
    /// </summary>
    internal IReadOnlyList<FieldDescriptor> Descriptors { get; }



    /// <summary>
    /// The sum of all field and skip lengths — the minimum line width required to
    /// read the record, excluding any delimiter contribution.
    /// </summary>
    internal int ExpectedLineWidth { get; }



    /// <summary>
    /// The total number of columns in the record including skipped columns.
    /// Used to calculate the delimiter contribution to the expected line width:
    /// <c>delimiter.Length * (TotalColumnCount - 1)</c>.
    /// </summary>
    internal int TotalColumnCount { get; }



    /// <summary>
    /// The width of every column, field and skip alike, in column order
    /// (<see cref="TotalColumnCount"/> entries). The writer uses it to emit each skipped
    /// column as its own padding segment between delimiters.
    /// </summary>
    internal IReadOnlyList<int> ColumnWidths { get; }



    /// <summary>
    /// Compiled factory delegate that creates a new instance of the record type
    /// via <see cref="Expression.New(Type)"/>, avoiding the overhead of
    /// <see cref="Activator.CreateInstance{T}"/> on every record.
    /// </summary>
    internal Func<object> Factory { get; }



    // ------------------------------------------------------------------
    // Factory compilation
    // ------------------------------------------------------------------

    /// <summary>
    /// Resolves a factory delegate: () => (object)new T().
    /// Prefers a source-generated factory registered in
    /// <see cref="Generated.GeneratedAccessorRegistry"/> (direct <c>new T()</c>, no
    /// dynamic code); falls back to an <see cref="Expression"/>-compiled activator when
    /// no generated entry exists. Returns a throwing delegate if the type has no public
    /// parameterless constructor (e.g. when used by the loader which never needs to
    /// instantiate records).
    /// </summary>
#if NET8_0_OR_GREATER
    [System.Diagnostics.CodeAnalysis.UnconditionalSuppressMessage("AOT", "IL3050",
        Justification = "Expression.Compile is RequiresDynamicCode but falls back to the interpreter when RuntimeFeature.IsDynamicCodeSupported is false, so the compiled activator still runs correctly under Native AOT (without JIT speed). See #153. The source-generated factory (preferred when registered) uses no dynamic code at all. See #13.")]
#endif
    internal static Func<object> CompileFactory([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type type)
    {
        // Prefer a source-generated factory when one has been registered for this type.
        if (Generated.GeneratedAccessorRegistry.TryGetFactory(type, out var generated))
        {
            return generated;
        }

        if (type.IsValueType)
        {
            // A struct always has an implicit parameterless constructor (GetConstructor returns null for it).
            return Expression.Lambda<Func<object>>(Expression.Convert(Expression.New(type), typeof(object))).Compile();
        }

        var ctor = type.GetConstructor(Type.EmptyTypes);
        if (ctor == null)
        {
            return () => throw new InvalidOperationException
            (
                $"Type '{type.FullName}' has no public parameterless constructor. " +
                "Records must have a public parameterless constructor for extraction."
            );
        }

        var body = Expression.Convert
        (
            Expression.New(ctor),
            typeof(object)
        );
        return Expression.Lambda<Func<object>>(body).Compile();
    }
}
