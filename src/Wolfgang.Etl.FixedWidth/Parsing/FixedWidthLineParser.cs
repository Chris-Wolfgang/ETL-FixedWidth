using System;
using System.Buffers;
using System.Collections.Generic;
using System.IO;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;

namespace Wolfgang.Etl.FixedWidth.Parsing;

/// <summary>
/// Provides methods for parsing a single fixed-width line into a POCO and for
/// formatting a POCO or header back into field segments.
/// </summary>
internal static class FixedWidthLineParser
{
    // ------------------------------------------------------------------
    // Direct-write formatting — writes segments directly to a TextWriter
    // to avoid intermediate List<string> and Join allocations.
    // ------------------------------------------------------------------

    /// <summary>
    /// Writes a data record directly to <paramref name="writer"/>, one field at a time.
    /// Skipped-column gaps are filled with spaces, and <paramref name="fieldDelimiter"/>
    /// is inserted between adjacent logical columns (including skip columns) to match
    /// the parser's <see cref="FieldDescriptor.AbsoluteColumnIndex"/> semantics.
    /// </summary>
    /// <exception cref="FieldOverflowException">
    /// Thrown when a converted value is wider than its declared field length.
    /// </exception>
    internal static void WriteRecord<T>
    (
        TextWriter writer,
        T record,
        FieldMapResult fieldMap,
        Func<object, FieldContext, string> converter,
        string? fieldDelimiter
    )
    {
        var descriptors = fieldMap.Descriptors;
        var hasDelimiter = !string.IsNullOrEmpty(fieldDelimiter);
        var nextColumnIndex = 0;

        for (var i = 0; i < descriptors.Count; i++)
        {
            var descriptor = descriptors[i];
            WriteSkippedColumns(writer, fieldMap, descriptor.AbsoluteColumnIndex, fieldDelimiter, hasDelimiter, ' ', ref nextColumnIndex);
            WriteColumnDelimiter(writer, fieldDelimiter, hasDelimiter, nextColumnIndex);
            WriteFieldSegment(writer, record, descriptor, converter);
            nextColumnIndex++;
        }

        WriteSkippedColumns(writer, fieldMap, fieldMap.TotalColumnCount, fieldDelimiter, hasDelimiter, ' ', ref nextColumnIndex);
    }



    /// <summary>
    /// Writes a header line directly to <paramref name="writer"/>.
    /// </summary>
    /// <exception cref="FieldOverflowException">
    /// Thrown when a converted header label is wider than its declared field length.
    /// </exception>
    internal static void WriteHeader
    (
        TextWriter writer,
        FieldMapResult fieldMap,
        Func<string, FieldContext, string> headerConverter,
        string? fieldDelimiter
    )
    {
        var descriptors = fieldMap.Descriptors;
        var hasDelimiter = !string.IsNullOrEmpty(fieldDelimiter);
        var nextColumnIndex = 0;

        for (var i = 0; i < descriptors.Count; i++)
        {
            var descriptor = descriptors[i];
            WriteSkippedColumns(writer, fieldMap, descriptor.AbsoluteColumnIndex, fieldDelimiter, hasDelimiter, ' ', ref nextColumnIndex);
            WriteColumnDelimiter(writer, fieldDelimiter, hasDelimiter, nextColumnIndex);
            WriteHeaderSegmentTo(writer, descriptor, headerConverter);
            nextColumnIndex++;
        }

        WriteSkippedColumns(writer, fieldMap, fieldMap.TotalColumnCount, fieldDelimiter, hasDelimiter, ' ', ref nextColumnIndex);
    }



    /// <summary>
    /// Writes a separator line directly to <paramref name="writer"/>.
    /// </summary>
    internal static void WriteSeparator
    (
        TextWriter writer,
        FieldMapResult fieldMap,
        char separatorChar,
        string? fieldDelimiter
    )
    {
        var descriptors = fieldMap.Descriptors;
        var hasDelimiter = !string.IsNullOrEmpty(fieldDelimiter);
        var nextColumnIndex = 0;

        for (var i = 0; i < descriptors.Count; i++)
        {
            var descriptor = descriptors[i];
            WriteSkippedColumns(writer, fieldMap, descriptor.AbsoluteColumnIndex, fieldDelimiter, hasDelimiter, separatorChar, ref nextColumnIndex);
            WriteColumnDelimiter(writer, fieldDelimiter, hasDelimiter, nextColumnIndex);
            WritePadding(writer, separatorChar, descriptor.Attribute.Length);
            nextColumnIndex++;
        }

        WriteSkippedColumns(writer, fieldMap, fieldMap.TotalColumnCount, fieldDelimiter, hasDelimiter, separatorChar, ref nextColumnIndex);
    }



    /// <summary>
    /// Writes every skipped column from <paramref name="nextColumnIndex"/> up to (not
    /// including) <paramref name="toColumnIndex"/>: for each one the delimiter before it
    /// (unless it is column 0) and then its own width of <paramref name="padChar"/>. So
    /// a skip column sits between delimiters like any other column (<c>AB|   |CD</c>),
    /// which is also where the parser's
    /// <see cref="FieldDescriptor.AbsoluteColumnIndex"/> arithmetic expects it.
    /// </summary>
    private static void WriteSkippedColumns
    (
        TextWriter writer,
        FieldMapResult fieldMap,
        int toColumnIndex,
        string? fieldDelimiter,
        bool hasDelimiter,
        char padChar,
        ref int nextColumnIndex
    )
    {
        var widths = fieldMap.ColumnWidths;
        while (nextColumnIndex < toColumnIndex)
        {
            WriteColumnDelimiter(writer, fieldDelimiter, hasDelimiter, nextColumnIndex);
            WritePadding(writer, padChar, widths[nextColumnIndex]);
            nextColumnIndex++;
        }
    }



    /// <summary>
    /// Writes the delimiter that precedes column <paramref name="columnIndex"/>; column 0
    /// has none.
    /// </summary>
    private static void WriteColumnDelimiter(TextWriter writer, string? fieldDelimiter, bool hasDelimiter, int columnIndex)
    {
        if (hasDelimiter && columnIndex > 0)
        {
            writer.Write(fieldDelimiter);
        }
    }



    /// <summary>
    /// Writes <paramref name="count"/> copies of <paramref name="padChar"/> to
    /// <paramref name="writer"/> without allocating an intermediate <see cref="string"/>.
    /// On net5.0+ uses a stack-allocated span; on older targets falls back to a
    /// pooled <see cref="char"/> buffer.
    /// </summary>
    private static void WritePadding(TextWriter writer, char padChar, int count)
    {
        if (count <= 0)
        {
            return;
        }

#if NET5_0_OR_GREATER
        // Stack-allocate a small buffer; field widths are typically tiny.
        const int stackBufferSize = 128;
        Span<char> buffer = stackalloc char[stackBufferSize];
        var prefix = count < stackBufferSize ? count : stackBufferSize;
        buffer.Slice(0, prefix).Fill(padChar);
        while (count > 0)
        {
            var chunk = count < stackBufferSize ? count : stackBufferSize;
            writer.Write(buffer.Slice(0, chunk));
            count -= chunk;
        }
#else
        const int maxBufferSize = 128;
        var bufferSize = count < maxBufferSize ? count : maxBufferSize;
        var buffer = ArrayPool<char>.Shared.Rent(bufferSize);
        try
        {
            for (var i = 0; i < bufferSize; i++)
            {
                buffer[i] = padChar;
            }

            while (count > 0)
            {
                var chunk = count < bufferSize ? count : bufferSize;
                writer.Write(buffer, 0, chunk);
                count -= chunk;
            }
        }
        finally
        {
            ArrayPool<char>.Shared.Return(buffer);
        }
#endif
    }



    /// <summary>
    /// A right-aligned zero pad goes after a leading sign, not before it: -42 in five
    /// digits is written <c>-0042</c>, which parses back, where <c>00-42</c> does not.
    /// Returns <see langword="false"/> (writing nothing) for every other field.
    /// </summary>
    private static bool TryWriteSignBeforeZeroPad(TextWriter writer, FixedWidthFieldAttribute attr, string text, int padCount)
    {
        if (attr.Alignment != FieldAlignment.Right || attr.Pad != '0' || padCount <= 0 || text.Length == 0 || (text[0] != '-' && text[0] != '+'))
        {
            return false;
        }

        writer.Write(text[0]);
        WritePadding(writer, attr.Pad, padCount);
        writer.Write(text.Substring(1));
        return true;
    }



    /// <summary>
    /// Writes a single data field directly to <paramref name="writer"/> as
    /// "value + padding" (or "padding + value" for right-aligned fields), avoiding
    /// the intermediate <see cref="string.PadLeft(int,char)"/> /
    /// <see cref="string.PadRight(int,char)"/> allocation.
    /// </summary>
    /// <exception cref="FieldOverflowException">
    /// Thrown when the converted value is wider than its declared field length.
    /// </exception>
    /// <exception cref="InvalidOperationException">
    /// Thrown when the property has no public getter.
    /// </exception>
    private static void WriteFieldSegment<T>
    (
        TextWriter writer,
        T record,
        FieldDescriptor descriptor,
        Func<object, FieldContext, string> converter
    )
    {
        var attr = descriptor.Attribute;
        var prop = descriptor.Property;
        var getter = descriptor.Getter
            ?? throw new InvalidOperationException
            (
                $"Property '{prop.Name}' has no public getter. " +
                "The loader requires readable properties to format field values."
            );
        var text = converter(getter(record!)!, descriptor.Context);

        if (text.Length > attr.Length)
        {
            throw new FieldOverflowException
            (
                $"The value converter returned a string of length {text.Length} " +
                $"for property '{prop.Name}' which exceeds the defined field " +
                $"width of {attr.Length}. Ensure your ValueConverter honors the " +
                $"FieldLength in FieldContext.",
                prop.Name,
                attr.Length,
                text.Length
            );
        }

        WritePaddedText(writer, attr, text);
    }



    /// <summary>
    /// Writes <paramref name="text"/> padded to the field's full width with its
    /// <see cref="FixedWidthFieldAttribute.Pad"/> character on the side
    /// <see cref="FixedWidthFieldAttribute.Alignment"/> selects.
    /// </summary>
    private static void WritePaddedText(TextWriter writer, FixedWidthFieldAttribute attr, string text)
    {
        var padCount = attr.Length - text.Length;

        if (TryWriteSignBeforeZeroPad(writer, attr, text, padCount))
        {
            return;
        }

#if NET5_0_OR_GREATER
        // Stack-allocate the full padded field so it can be written in a single
        // call when small enough — fields up to 256 chars use the stack path.
        const int stackFieldLimit = 256;
        if (attr.Length <= stackFieldLimit)
        {
            Span<char> field = stackalloc char[attr.Length];
            if (attr.Alignment == FieldAlignment.Right)
            {
                field.Slice(0, padCount).Fill(attr.Pad);
                text.AsSpan().CopyTo(field.Slice(padCount));
            }
            else
            {
                text.AsSpan().CopyTo(field);
                field.Slice(text.Length).Fill(attr.Pad);
            }
            writer.Write(field);
            return;
        }
#endif

        if (attr.Alignment == FieldAlignment.Right)
        {
            WritePadding(writer, attr.Pad, padCount);
            writer.Write(text);
        }
        else
        {
            writer.Write(text);
            WritePadding(writer, attr.Pad, padCount);
        }
    }



    /// <summary>
    /// Writes a single header label directly to <paramref name="writer"/> as
    /// "label + space-padding", avoiding the intermediate
    /// <see cref="string.PadRight(int,char)"/> allocation.
    /// </summary>
    /// <exception cref="FieldOverflowException">
    /// Thrown when the converted header label is wider than its declared field length.
    /// </exception>
    private static void WriteHeaderSegmentTo
    (
        TextWriter writer,
        FieldDescriptor descriptor,
        Func<string, FieldContext, string> headerConverter
    )
    {
        var attr = descriptor.Attribute;
        var prop = descriptor.Property;
        // Reuse the label precomputed on the context (attribute.Header ?? property.Name).
        var text = headerConverter(descriptor.Context.HeaderLabel, descriptor.Context);

        if (text.Length > attr.Length)
        {
            throw new FieldOverflowException
            (
                $"The header converter returned a string of length {text.Length} for property " +
                $"'{prop.Name}' which exceeds the defined field width of {attr.Length}.",
                prop.Name,
                attr.Length,
                text.Length
            );
        }

        writer.Write(text);
        WritePadding(writer, ' ', attr.Length - text.Length);
    }



    // ------------------------------------------------------------------
    // Parsing
    // ------------------------------------------------------------------

    /// <summary>
    /// Parses a single fixed-width <paramref name="line"/> into a new instance of
    /// <typeparamref name="T"/>. Validates that the line is long enough to satisfy
    /// all field and skip definitions plus any delimiter contribution before parsing.
    /// </summary>
    /// <typeparam name="T">The record type to materialize.</typeparam>
    /// <param name="line">The raw fixed-width line to parse.</param>
    /// <param name="lineNumber">The 1-based line number, used for diagnostics.</param>
    /// <param name="fieldMap">The resolved field map describing the columns.</param>
    /// <param name="fieldDelimiter">Optional delimiter inserted between columns, or <see langword="null"/>.</param>
    /// <param name="valueParser">Optional value parser; defaults to <see cref="FixedWidthConverter.DefaultParser"/>.</param>
    /// <returns>A new <typeparamref name="T"/> populated from <paramref name="line"/>.</returns>
    /// <exception cref="LineTooShortException">
    /// Thrown when <paramref name="line"/> is shorter than the columns require.
    /// </exception>
    internal static T ParseLine<T>
    (
        string line,
        long lineNumber,
        FieldMapResult fieldMap,
        string? fieldDelimiter = null,
        FixedWidthValueParser? valueParser = null
    )
    {
        valueParser ??= FixedWidthConverter.DefaultParser;
        // `!` needed on net462 / netstandard2.0 / net481 where string.IsNullOrEmpty
        // lacks [NotNullWhen(false)]. RedundantSuppressNullableWarningExpression /
        // S8969 fire on modern TFMs where the flow analysis handles it.
#pragma warning disable S8969 // Remove this null-forgiving operator
        // ReSharper disable once RedundantSuppressNullableWarningExpression
        var delimiterWidth = string.IsNullOrEmpty(fieldDelimiter)
            ? 0
            : fieldDelimiter!.Length;
#pragma warning restore S8969
        var delimiterCount = Math.Max(0, fieldMap.TotalColumnCount - 1);
        var fullExpectedWidth = fieldMap.ExpectedLineWidth + delimiterWidth * delimiterCount;

        if (line.Length < fullExpectedWidth)
        {
            throw new LineTooShortException
            (
                $"Line {lineNumber} is too short. Expected {fullExpectedWidth} characters" +
                (
                    delimiterWidth > 0
                    ? $" ({fieldMap.ExpectedLineWidth} field/skip width {delimiterWidth * delimiterCount} delimiter width)"
                    : string.Empty
                )
                + $" but found {line.Length}.",
                lineNumber,
                line,
                fullExpectedWidth,
                line.Length
            );
        }

        // Keep the instance boxed while the setters run: for a struct record each setter mutates
        // the box, and unboxing once at the end yields the fully populated value.
        var record = fieldMap.Factory();

        foreach (var descriptor in fieldMap.Descriptors)
        {
            ParseField(record, descriptor, line, lineNumber, delimiterWidth, valueParser);
        }

        return (T)record;
    }



    // ------------------------------------------------------------------
    // Private helpers
    // ------------------------------------------------------------------

    /// <summary>
    /// Converts and assigns a single field value from <paramref name="line"/>
    /// into the matching property on <paramref name="record"/>.
    /// </summary>
    /// <exception cref="FieldConversionException">The field text cannot be converted to the property type.</exception>
    private static void ParseField
    (
        object record,
        FieldDescriptor descriptor,
        string line,
        long lineNumber,
        int delimiterWidth,
        FixedWidthValueParser valueParser
    )
    {
        var attr = descriptor.Attribute;
        var prop = descriptor.Property;

        // Use AbsoluteColumnIndex so skipped columns are accounted for
        // when offsetting for delimiter characters.
        var start = descriptor.Start + (delimiterWidth * descriptor.AbsoluteColumnIndex);
        var raw = line.AsMemory().Slice(start, attr.Length);
        var value = attr.TrimValue
            ? raw.TrimField(attr)
            : raw;

        try
        {
            // Fast path: when using the default parser, pass the cached TypeConverter
            // to avoid TypeDescriptor.GetConverter on every field of every record.
            var converted = ReferenceEquals(valueParser, FixedWidthConverter.DefaultParser)
                ? FixedWidthConverter.ParseValue
                (
                    value,
                    descriptor.Context.PropertyType,
                    descriptor.Context.Format,
                    descriptor.TypeConverter,
                    descriptor.Context.NumberStyles
                )
                : valueParser(value, descriptor.Context);
            descriptor.Setter(record, converted);
        }
        catch (Exception ex) when (ex is not MalformedLineException)
        {
            throw new FieldConversionException
            (
                $"Line {lineNumber}: could not convert value '{value}' to type " +
                $"'{prop.PropertyType.Name}' for property '{prop.Name}'.",
                lineNumber,
                line,
                prop.Name,
                prop.PropertyType,
                value.ToString(),
                ex
            );
        }
    }
}
