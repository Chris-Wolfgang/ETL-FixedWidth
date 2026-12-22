using System;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;

namespace Wolfgang.Etl.FixedWidth.Parsing;

/// <summary>
/// Extension methods for <see cref="ReadOnlyMemory{T}"/> to support
/// zero-allocation trimming of whitespace.
/// </summary>
internal static class FixedWidthMemoryExtensions
{
    /// <summary>
    /// Returns a <see cref="ReadOnlyMemory{T}"/> with leading and trailing
    /// whitespace removed, without allocating a new string. The returned
    /// memory is a slice of the original.
    /// </summary>
    internal static ReadOnlyMemory<char> TrimMemory(this ReadOnlyMemory<char> memory)
    {
        return TrimWhiteSpace(memory);
    }



    /// <summary>
    /// The read-side counterpart of <see cref="FixedWidthFieldAttribute.Pad"/>: trims
    /// whitespace, then removes a non-whitespace pad character from the side the writer
    /// padded (the left of a right-aligned field, the right of a left-aligned one). A
    /// value made only of a digit pad keeps one character, so a zero-padded <c>00000</c>
    /// reads as <c>0</c>, not as an empty string. A space pad needs no more than the
    /// whitespace trim.
    /// </summary>
    internal static ReadOnlyMemory<char> TrimField(this ReadOnlyMemory<char> memory, FixedWidthFieldAttribute attribute)
    {
        var trimmed = TrimWhiteSpace(memory);
        var pad = attribute.Pad;
        if (char.IsWhiteSpace(pad) || trimmed.IsEmpty)
        {
            return trimmed;
        }

        var span = trimmed.Span;
        var keep = char.IsDigit(pad) ? 1 : 0;
        if (attribute.Alignment == FieldAlignment.Right)
        {
            var start = 0;
            while (start < span.Length - keep && span[start] == pad)
            {
                start++;
            }

            return trimmed.Slice(start);
        }

        var length = span.Length;
        while (length > keep && span[length - 1] == pad)
        {
            length--;
        }

        return trimmed.Slice(0, length);
    }



    private static ReadOnlyMemory<char> TrimWhiteSpace(ReadOnlyMemory<char> memory)
    {
        var span = memory.Span;
        var start = 0;
        while (start < span.Length && char.IsWhiteSpace(span[start]))
        {
            start++;
        }

        var end = span.Length - 1;
        while (end > start && char.IsWhiteSpace(span[end]))
        {
            end--;
        }

        return memory.Slice(start, end - start + 1);
    }
}
