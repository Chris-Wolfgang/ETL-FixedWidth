using System.Text;
using Wolfgang.Etl.FixedWidth.Parsing;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// <see cref="PreambleFreeEncoding"/> reports no preamble and otherwise behaves as the encoding it wraps.
/// </summary>
public sealed class PreambleFreeEncodingTests
{
    private const string Text = "A\u00E9\u4E2D\U0001F600";



    private static readonly Encoding Inner = new UnicodeEncoding
    (
        bigEndian: true,
        byteOrderMark: true,
        throwOnInvalidBytes: true
    );



    [Fact]
    public void It_reports_an_empty_preamble()
    {
        Assert.Empty(new PreambleFreeEncoding(Inner).GetPreamble());
    }



    [Fact]
    public void It_keeps_the_wrapped_code_page_and_fallbacks()
    {
        var sut = new PreambleFreeEncoding(Inner);

        Assert.Equal(Inner.CodePage, sut.CodePage);
        Assert.Same(Inner.EncoderFallback, sut.EncoderFallback);
        Assert.Same(Inner.DecoderFallback, sut.DecoderFallback);
    }



    [Fact]
    public void It_encodes_as_the_wrapped_encoding()
    {
        var sut = new PreambleFreeEncoding(Inner);

        Assert.Equal(Inner.GetBytes(Text), sut.GetBytes(Text));
        Assert.Equal(Inner.GetByteCount(Text), sut.GetByteCount(Text));
        Assert.Equal(Inner.GetMaxByteCount(7), sut.GetMaxByteCount(7));
        Assert.Equal(Inner.GetEncoder().GetType(), sut.GetEncoder().GetType());
    }



    [Fact]
    public void It_decodes_as_the_wrapped_encoding()
    {
        var sut = new PreambleFreeEncoding(Inner);
        var bytes = Inner.GetBytes(Text);

        Assert.Equal(Text, sut.GetString(bytes));
        Assert.Equal(Inner.GetCharCount(bytes), sut.GetCharCount(bytes));
        Assert.Equal(Inner.GetMaxCharCount(7), sut.GetMaxCharCount(7));
        Assert.Equal(Inner.GetDecoder().GetType(), sut.GetDecoder().GetType());
    }
}
