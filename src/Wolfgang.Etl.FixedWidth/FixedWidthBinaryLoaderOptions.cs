using System;
using System.Text;
using Wolfgang.Etl.Abstractions;

namespace Wolfgang.Etl.FixedWidth;

/// <summary>
/// Options for the <see cref="System.IO.Stream"/>-based <see cref="FixedWidthBinaryLoader{TRecord}"/> constructors.
/// </summary>
/// <remarks>
/// Supplied as the second constructor parameter, ahead of the optional logger. When the whole
/// options object is <see langword="null"/>, or an individual property is left unset, the
/// documented defaults below apply — defaults live on the property initializers here rather than
/// in constructor bodies, so no constructor can accidentally diverge from them.
/// <para>
/// Options are scoped to the <em>input shape</em> they configure, not to the type as a whole, so
/// every property here is meaningful for the constructor it is passed to. The base-stage
/// configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>, <c>ErrorPolicy</c>)
/// is carried on this record itself and projected onto <see cref="LoaderOptions"/> for the base stage; the record does
/// not derive from it until #486 lands (not before 2027-01-15), see the projection method below.
/// </para>
/// </remarks>
public sealed record FixedWidthBinaryLoaderOptions
{
    /// <summary>
    /// Gets the <see cref="System.Text.Encoding"/> used to encode text fields into each binary record.
    /// Defaults to <see cref="System.Text.Encoding.ASCII"/>.
    /// </summary>
    /// <exception cref="ArgumentNullException">The value is <see langword="null"/>.</exception>
    public Encoding Encoding
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    } = Encoding.ASCII;



    /// <summary>
    /// Gets the number of items between progress reports. Defaults to <c>1000</c>.
    /// </summary>
    /// <exception cref="ArgumentOutOfRangeException">The value is less than <c>1</c>.</exception>
    public int ReportingInterval
    {
        get;
        init
        {
            if (value < 1)
            {
                throw new ArgumentOutOfRangeException(nameof(value), value, "ReportingInterval must be 1 or greater.");
            }

            field = value;
        }
    } = 1_000;



    /// <summary>
    /// Gets the maximum number of items the stage loads. Defaults to <see cref="int.MaxValue"/>.
    /// </summary>
    /// <exception cref="ArgumentOutOfRangeException">The value is less than <c>1</c>.</exception>
    public int MaximumItemCount
    {
        get;
        init
        {
            if (value < 1)
            {
                throw new ArgumentOutOfRangeException(nameof(value), value, "MaximumItemCount must be 1 or greater.");
            }

            field = value;
        }
    } = int.MaxValue;



    /// <summary>
    /// Gets the number of items the stage skips before the first is loaded. Defaults to <c>0</c>.
    /// </summary>
    /// <exception cref="ArgumentOutOfRangeException">The value is negative.</exception>
    public int SkipItemCount
    {
        get;
        init
        {
            if (value < 0)
            {
                throw new ArgumentOutOfRangeException(nameof(value), value, "SkipItemCount cannot be negative.");
            }

            field = value;
        }
    }



    // The base record owns the default policy (an internal type there); take it from a base instance.
    private static readonly Func<ItemErrorContext, ItemErrorAction> DefaultErrorPolicy = new LoaderOptions().ErrorPolicy;



    /// <summary>
    /// Gets the per-item error policy, consulted when a record fails to encode: a
    /// <see cref="Exceptions.FieldConversionException"/> (for example a number too wide for its binary
    /// or packed-decimal field) or a <see cref="Exceptions.FieldOverflowException"/> (a text value longer
    /// than its field, or text that does not encode to exactly the field's byte length).
    /// <see cref="ItemErrorAction.Abort"/> rethrows the exception and stops the run;
    /// <see cref="ItemErrorAction.Skip"/> writes nothing for that record, counts it in
    /// <c>CurrentErrorItemCount</c> and continues with the next one. Defaults to the abort policy the
    /// base stages use.
    /// </summary>
    /// <exception cref="ArgumentNullException">The value is <see langword="null"/>.</exception>
    public Func<ItemErrorContext, ItemErrorAction> ErrorPolicy
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    } = DefaultErrorPolicy;



    /// <summary>
    /// Projects the shared stage settings onto the base record the constructor hands to
    /// <see cref="LoaderBase{TDestination, TProgress}"/>. The record does not <i>derive</i> from
    /// <see cref="LoaderOptions"/> on purpose: on net462 / net481 / netstandard2.0 a derived record's
    /// synthesized <c>&lt;Clone&gt;$</c> would return the base type, which breaks callers compiled
    /// against 0.12.0 that use a <c>with</c> expression (ApiCompat CP0002). Deriving is tracked by
    /// #486 (not before 2027-01-15).
    /// </summary>
    internal LoaderOptions ToLoaderOptions() =>
        new()
        {
            ReportingInterval = ReportingInterval,
            MaximumItemCount = MaximumItemCount,
            SkipItemCount = SkipItemCount,
            ErrorPolicy = ErrorPolicy,
        };
}
