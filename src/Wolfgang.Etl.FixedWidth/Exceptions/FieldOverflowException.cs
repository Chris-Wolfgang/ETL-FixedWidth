using System;

namespace Wolfgang.Etl.FixedWidth.Exceptions;

/// <summary>
/// The exception thrown when a value converter or header converter returns a string
/// that is wider than the field width defined by
/// <see cref="Attributes.FixedWidthFieldAttribute.Length"/>, or when the binary loader
/// writes a text value that is longer than its field or does not encode to exactly the
/// field's byte length. This indicates a programming error — the converter does not
/// respect the <see cref="FieldContext.FieldLength"/> contract.
/// </summary>
/// <remarks>
/// For a text loader, this exception is thrown when a <see cref="FixedWidthLoader{TRecord}.ValueConverter"/>
/// or <see cref="FixedWidthLoader{TRecord}.HeaderConverter"/> returns a
/// string longer than <see cref="FieldLength"/>; it is not thrown for data values in
/// the file that are too wide for a target type. The binary loader also throws it for
/// a text data value in the file that is longer than its field, or whose encoded
/// bytes do not fill exactly the field's byte length; it routes the exception through
/// the configured <c>ErrorPolicy</c>. To silently truncate instead of
/// throwing, use <see cref="FixedWidthConverter.Truncate"/> or
/// <see cref="FixedWidthConverter.TruncateHeader"/>.
/// </remarks>
#pragma warning disable RCS1194 // Exception requires contextual parameters — generic constructors are not meaningful
public sealed class FieldOverflowException : InvalidOperationException
{
#pragma warning restore RCS1194
    // ------------------------------------------------------------------
    // Constructor
    // ------------------------------------------------------------------

    /// <summary>
    /// Initializes a new instance of <see cref="FieldOverflowException"/> with full
    /// context about the overflowing field.
    /// </summary>
    /// <param name="message">A message that describes the error.</param>
    /// <param name="propertyName">The name of the property whose converted value overflowed.</param>
    /// <param name="fieldLength">The maximum number of characters allowed for the field, or bytes for a binary text field.</param>
    /// <param name="actualLength">The actual length that overflowed the field: characters for a text field, or bytes for a binary text field.</param>
    public FieldOverflowException
    (
        string message,
        string propertyName,
        int fieldLength,
        int actualLength
    )
        : base(message)
    {
        PropertyName = propertyName;
        FieldLength = fieldLength;
        ActualLength = actualLength;
    }



    // ------------------------------------------------------------------
    // Properties
    // ------------------------------------------------------------------

    /// <summary>
    /// The name of the property whose converted value exceeded the defined field width.
    /// </summary>
    public string PropertyName { get; }



    /// <summary>
    /// The maximum number of characters allowed for the field, as defined by
    /// <see cref="Attributes.FixedWidthFieldAttribute.Length"/>, or the field width
    /// in bytes for a binary text field.
    /// </summary>
    public int FieldLength { get; }



    /// <summary>
    /// The actual length that overflowed the field: the number of characters in the
    /// string returned by the converter, or the number of bytes for a binary text field.
    /// </summary>
    public int ActualLength { get; }
}
