using System;
using System.Text;

namespace Wolfgang.Etl.FixedWidth.Parsing;

/// <summary>
/// An <see cref="Encoding"/> that reports no preamble and hands everything else to the encoding it wraps.
/// </summary>
/// <remarks>
/// A <see cref="System.IO.StreamReader"/> opened mid-stream skips bytes that match its encoding's
/// preamble, so a resumed extractor would drop a U+FEFF that begins the checkpoint line (#929).
/// Wrapping the caller's encoding, rather than building a stock one without a byte-order mark, keeps
/// the caller's encoding intact: its fallbacks, and any overridden <see cref="GetDecoder"/> or
/// <see cref="GetEncoder"/> of a subclass.
/// </remarks>
internal sealed class PreambleFreeEncoding : Encoding
{
    private readonly Encoding _inner;



    /// <summary>Wraps <paramref name="inner"/>, reporting an empty preamble.</summary>
    /// <param name="inner">The encoding to hand every other call to.</param>
    public PreambleFreeEncoding(Encoding inner)
        : base(inner.CodePage, inner.EncoderFallback, inner.DecoderFallback)
    {
        _inner = inner;
    }



    /// <inheritdoc/>
    public override byte[] GetPreamble() => Array.Empty<byte>();



    /// <inheritdoc/>
    public override int GetByteCount(char[] chars, int index, int count)
        => _inner.GetByteCount(chars, index, count);



    /// <inheritdoc/>
    public override int GetBytes(char[] chars, int charIndex, int charCount, byte[] bytes, int byteIndex)
        => _inner.GetBytes(chars, charIndex, charCount, bytes, byteIndex);



    /// <inheritdoc/>
    public override int GetCharCount(byte[] bytes, int index, int count)
        => _inner.GetCharCount(bytes, index, count);



    /// <inheritdoc/>
    public override int GetChars(byte[] bytes, int byteIndex, int byteCount, char[] chars, int charIndex)
        => _inner.GetChars(bytes, byteIndex, byteCount, chars, charIndex);



    /// <inheritdoc/>
    public override int GetMaxByteCount(int charCount) => _inner.GetMaxByteCount(charCount);



    /// <inheritdoc/>
    public override int GetMaxCharCount(int byteCount) => _inner.GetMaxCharCount(byteCount);



    /// <inheritdoc/>
    public override Decoder GetDecoder() => _inner.GetDecoder();



    /// <inheritdoc/>
    public override Encoder GetEncoder() => _inner.GetEncoder();
}
