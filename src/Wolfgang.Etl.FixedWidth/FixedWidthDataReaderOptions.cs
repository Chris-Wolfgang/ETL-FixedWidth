using System;
using System.Text;
using Wolfgang.Etl.FixedWidth.Enums;

namespace Wolfgang.Etl.FixedWidth;

/// <summary>
/// Options for the <see cref="FixedWidthDataReader{TRecord}"/> constructors.
/// </summary>
/// <remarks>
/// Supplied as the second constructor parameter, ahead of the optional logger. When the whole
/// options object is <see langword="null"/>, or an individual property is left unset, the
/// documented defaults below apply — defaults live on the property initializers here rather than
/// in constructor bodies, so no constructor can accidentally diverge from them.
/// <para>
/// Options are scoped to the <em>input shape</em> they configure, not to the type as a whole, so
/// every property here is meaningful for the constructor it is passed to, with one exception:
/// <see cref="Encoding"/> only applies to the <see cref="System.IO.Stream"/> constructor. A
/// caller-supplied <see cref="System.IO.TextReader"/> already carries its own encoding, so the
/// setting is ignored on that path.
/// </para>
/// </remarks>
public sealed record FixedWidthDataReaderOptions
{
    /// <summary>
    /// Gets the <see cref="System.Text.Encoding"/> used to decode the input stream.
    /// Defaults to <see cref="System.Text.Encoding.UTF8"/>.
    /// </summary>
    /// <exception cref="ArgumentNullException">The value is <see langword="null"/>.</exception>
    public Encoding Encoding
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    } = Encoding.UTF8;



    /// <summary>
    /// The number of leading lines to treat as a header and skip. Defaults to <c>0</c>.
    /// </summary>
    /// <exception cref="ArgumentOutOfRangeException">The value is negative.</exception>
    public int HeaderLineCount
    {
        get;
        init
        {
            if (value < 0)
            {
                throw new ArgumentOutOfRangeException(nameof(value), value, "HeaderLineCount cannot be negative.");
            }

            field = value;
        }
    }



    /// <summary>
    /// The number of data rows to skip before the first row is served. Defaults to <c>0</c>.
    /// </summary>
    /// <exception cref="ArgumentOutOfRangeException">The value is negative.</exception>
    public long SkipItemCount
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



    /// <summary>
    /// The maximum number of data rows to serve. Defaults to <see cref="long.MaxValue"/>.
    /// </summary>
    /// <exception cref="ArgumentOutOfRangeException">The value is less than one.</exception>
    public long MaximumItemCount
    {
        get;
        init
        {
            if (value < 1)
            {
                throw new ArgumentOutOfRangeException(nameof(value), value, "MaximumItemCount must be at least 1.");
            }

            field = value;
        }
    } = long.MaxValue;



    /// <summary>
    /// How blank lines are handled. Defaults to <see cref="BlankLineHandling.ThrowException"/>.
    /// </summary>
    public BlankLineHandling BlankLineHandling { get; init; } = BlankLineHandling.ThrowException;



    /// <summary>
    /// How malformed lines are handled. Defaults to <see cref="MalformedLineHandling.ThrowException"/>.
    /// </summary>
    public MalformedLineHandling MalformedLineHandling { get; init; } = MalformedLineHandling.ThrowException;



    /// <summary>
    /// The inter-field delimiter used when the file was written, or <see langword="null"/> (the
    /// default) for none.
    /// </summary>
    public string? FieldDelimiter { get; init; }
}
