using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// #929: resuming at <see cref="FixedWidthExtractorOptions{TRecord}.StartByteOffset"/> must read the
/// checkpoint line exactly as a run from the start does, including a U+FEFF that begins it.
/// </summary>
public sealed class ResumeByteOrderMarkTests
{
    private const string Text = "AAAA\n\uFEFFBBB\n";

    private const string FirstLine = "AAAA\n";



    [ExcludeFromCodeCoverage]
    private sealed class Rec
    {
        [FixedWidthField(0, 4)]
        public string Code { get; set; } = string.Empty;
    }



    /// <summary>A non-Unicode encoding that declares a one-byte preamble.</summary>
    [ExcludeFromCodeCoverage]
    private sealed class HashPreambleAsciiEncoding : ASCIIEncoding
    {
        public override byte[] GetPreamble() => new[] { (byte)'#' };
    }



    public static TheoryData<string> FileEncodings => new()
    {
        "utf-8 without BOM",
        "utf-8 with BOM",
        "utf-16LE with BOM",
        "utf-16BE with BOM",
        "utf-32LE with BOM",
        "utf-32BE with BOM",
    };



    private static Encoding EncodingFor(string name) => name switch
    {
        "utf-8 without BOM" => new UTF8Encoding(false),
        "utf-8 with BOM" => new UTF8Encoding(true),
        "utf-16LE with BOM" => new UnicodeEncoding(bigEndian: false, byteOrderMark: true),
        "utf-16BE with BOM" => new UnicodeEncoding(bigEndian: true, byteOrderMark: true),
        "utf-32LE with BOM" => new UTF32Encoding(bigEndian: false, byteOrderMark: true),
        _ => new UTF32Encoding(bigEndian: true, byteOrderMark: true),
    };



    private static async Task<(List<Rec> Records, long EndOffset)> ExtractAsync(byte[] bytes, Encoding configured, long startByteOffset)
    {
        var options = new FixedWidthExtractorStreamOptions<Rec>
        {
            Encoding = configured,
            StartByteOffset = startByteOffset,
            TrackByteOffset = true,
        };
        using var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), options);
        var records = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();
        return (records, extractor.CurrentByteOffset);
    }



    [Theory]
    [MemberData(nameof(FileEncodings))]
    public async Task A_resumed_run_keeps_the_U_FEFF_that_begins_the_checkpoint_line(string fileEncoding)
    {
        // The configured encoding is the default UTF-8; a BOM in the file switches the reader to it.
        var encoding = EncodingFor(fileEncoding);
        var preamble = encoding.GetPreamble();
        var bytes = preamble.Concat(encoding.GetBytes(Text)).ToArray();
        var checkpoint = preamble.Length + encoding.GetByteCount(FirstLine);

        var (fromStart, _) = await ExtractAsync(bytes, Encoding.UTF8, startByteOffset: 0);
        var (resumed, endOffset) = await ExtractAsync(bytes, Encoding.UTF8, checkpoint);

        Assert.Equal("\uFEFFBBB", fromStart[1].Code);
        Assert.Equal(fromStart[1].Code, Assert.Single(resumed).Code);
        Assert.Equal(bytes.Length, endOffset);
    }



    [Fact]
    public async Task A_resumed_run_keeps_the_configured_decoder_fallback()
    {
        // 0xFF is never valid UTF-8. A throwing fallback must still throw after resume, rather than the
        // preamble-free copy silently decoding it as U+FFFD.
        var strict = Encoding.GetEncoding("utf-8", EncoderFallback.ExceptionFallback, DecoderFallback.ExceptionFallback);
        var bytes = Encoding.ASCII.GetBytes("AAAA\n")
            .Concat(new byte[] { 0xFF })
            .Concat(Encoding.ASCII.GetBytes("BBB\n"))
            .ToArray();

        var ex = await Record.ExceptionAsync
        (
            async () =>
            {
                _ = await ExtractAsync(bytes, strict, startByteOffset: 5);
            }
        );

        Assert.NotNull(ex);
        Assert.True
        (
            ex is DecoderFallbackException || ex.InnerException is DecoderFallbackException,
            $"Expected a DecoderFallbackException, got {ex.GetType().Name}: {ex.Message}"
        );
    }



    [Fact]
    public async Task A_non_Unicode_encoding_with_a_preamble_resumes_unchanged()
    {
        var encoding = new HashPreambleAsciiEncoding();
        var bytes = Encoding.ASCII.GetBytes("#AAAA\nBBBB\n");

        var (fromStart, _) = await ExtractAsync(bytes, encoding, startByteOffset: 0);
        var (resumed, endOffset) = await ExtractAsync(bytes, encoding, startByteOffset: 6);

        Assert.Equal(new[] { "AAAA", "BBBB" }, fromStart.Select(r => r.Code));
        Assert.Equal("BBBB", Assert.Single(resumed).Code);
        Assert.Equal(bytes.Length, endOffset);
    }
}
