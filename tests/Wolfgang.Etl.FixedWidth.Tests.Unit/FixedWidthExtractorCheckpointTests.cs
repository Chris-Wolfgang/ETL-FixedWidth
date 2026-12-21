using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Xunit;
using Wolfgang.Etl.TestKit;
using Wolfgang.Etl.TestKit.Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Covers byte-offset checkpoint / resume on <see cref="FixedWidthExtractor{TRecord}"/> (#31):
/// <c>TrackByteOffset</c>, <c>CurrentByteOffset</c>, and <c>StartByteOffset</c>.
/// </summary>
public sealed class FixedWidthExtractorCheckpointTests
{
    private sealed class Rec
    {
        [FixedWidthField(0, 3)] public string Code { get; set; } = string.Empty;
        [FixedWidthField(1, 5)] public int Value { get; set; }
    }


    // Three 8-char records; each line + '\n' is 9 ASCII bytes.
    private const string ThreeRecords = "ABC00001\nDEF00002\nGHI00003\n";


    private static byte[] Ascii(string s) => Encoding.ASCII.GetBytes(s);


    [Fact]
    public async Task CurrentByteOffset_advances_one_line_at_a_time()
    {
        using var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(Ascii(ThreeRecords)), new FixedWidthExtractorStreamOptions<Rec>
        {
            TrackByteOffset = true,
        });

        var offsets = new List<long>();
        await foreach (var _ in extractor.ExtractAsync(CancellationToken.None))
        {
            offsets.Add(extractor.CurrentByteOffset);
        }

        Assert.Equal(new long[] { 9, 18, 27 }, offsets);
    }


    [Fact]
    public async Task MaximumItemCount_does_not_read_past_the_cap_so_the_checkpoint_is_exact()
    {
        var bytes = Ascii(ThreeRecords + "JKL00004\n");
        var options = new FixedWidthExtractorStreamOptions<Rec>
        {
            TrackByteOffset = true,
            MaximumItemCount = 2,
        };

        long checkpoint;
        using (var first = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), options))
        {
            var firstBatch = await first.ExtractAsync(CancellationToken.None).ToListAsync();

            Assert.Equal(new[] { "ABC", "DEF" }, firstBatch.Select(r => r.Code));
            checkpoint = first.CurrentByteOffset;
            Assert.Equal(18, checkpoint);
            Assert.Equal(0, (int)first.CurrentFilteredLineCount);
        }

        using var second = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            TrackByteOffset = true,
            StartByteOffset = checkpoint,
            MaximumItemCount = 2,
        });

        var secondBatch = await second.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "GHI", "JKL" }, secondBatch.Select(r => r.Code));
    }


    [Fact]
    public async Task MaximumItemCount_leaves_the_next_line_unread_in_a_caller_owned_reader()
    {
        using var reader = new StringReader(ThreeRecords);
        using var extractor = new FixedWidthExtractor<Rec>(reader, new FixedWidthExtractorOptions<Rec> { MaximumItemCount = 1 });

        await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal("DEF00002", reader.ReadLine());
    }


    [Fact]
    public async Task Resume_from_a_checkpoint_yields_only_the_remaining_records()
    {
        var bytes = Ascii(ThreeRecords);

        // First run: process one record, then "crash" — capturing the checkpoint.
        long checkpoint;
        using (var first = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            TrackByteOffset = true,
        }))
        {
            checkpoint = 0;
            await foreach (var r in first.ExtractAsync(CancellationToken.None))
            {
                Assert.Equal("ABC", r.Code);
                checkpoint = first.CurrentByteOffset;
                break;
            }
        }

        Assert.Equal(9, checkpoint);

        // Resume: seek to the checkpoint and read the rest.
        using var resumed = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            StartByteOffset = checkpoint,
        });
        var rest = await resumed.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "DEF", "GHI" }, rest.Select(r => r.Code));
        Assert.Equal(new[] { 2, 3 }, rest.Select(r => r.Value));
        Assert.Equal(27, resumed.CurrentByteOffset);
    }


    [Fact]
    public async Task Resume_works_with_crlf_line_endings()
    {
        var bytes = Ascii("ABC00001\r\nDEF00002\r\nGHI00003\r\n");   // each line is 10 bytes

        long checkpoint;
        using (var first = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            TrackByteOffset = true,
        }))
        {
            checkpoint = 0;
            await foreach (var _ in first.ExtractAsync(CancellationToken.None))
            {
                checkpoint = first.CurrentByteOffset;
                break;
            }
        }

        Assert.Equal(10, checkpoint);

        using var resumed = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            StartByteOffset = checkpoint,
        });
        var rest = await resumed.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "DEF", "GHI" }, rest.Select(r => r.Code));
    }


    [Fact]
    public async Task Header_is_not_reskipped_on_resume()
    {
        var bytes = Ascii("HDR\nABC00001\nDEF00002\n");   // "HDR\n" = 4 bytes, then two 9-byte records

        using var resumed = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            HeaderLineCount = 1,      // still set, but must be ignored on resume
            StartByteOffset = 4 + 9,  // past the header and the first record
        });

        var rest = await resumed.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "DEF" }, rest.Select(r => r.Code));   // DEF is NOT swallowed as a header
    }


    [Fact]
    public async Task Resume_counts_multibyte_utf8_bytes()
    {
        // The Code field holds 'é' (2 UTF-8 bytes) so a line is 9 chars but 10 bytes.
        var bytes = Encoding.UTF8.GetBytes("émA00001\némB00002\n");

        long checkpoint;
        using (var first = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            TrackByteOffset = true,
        }))
        {
            checkpoint = 0;
            await foreach (var _ in first.ExtractAsync(CancellationToken.None))
            {
                checkpoint = first.CurrentByteOffset;
                break;
            }
        }

        Assert.Equal(10, checkpoint);   // "émA00001\n" = 9 bytes content + 1 for the extra byte of 'é' ... = 10

        using var resumed = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            StartByteOffset = checkpoint,
        });
        var rest = await resumed.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Single(rest);
        Assert.Equal(2, rest[0].Value);
    }


    [Fact]
    public async Task Resume_accounts_for_a_utf8_byte_order_mark()
    {
        var bom = Encoding.UTF8.GetPreamble();   // EF BB BF, 3 bytes
        var content = Ascii(ThreeRecords);
        var bytes = new byte[bom.Length + content.Length];
        bom.CopyTo(bytes, 0);
        content.CopyTo(bytes, bom.Length);

        long checkpoint;
        using (var first = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            TrackByteOffset = true,
        }))
        {
            checkpoint = 0;
            await foreach (var _ in first.ExtractAsync(CancellationToken.None))
            {
                checkpoint = first.CurrentByteOffset;
                break;
            }
        }

        Assert.Equal(bom.Length + 9, checkpoint);   // BOM is counted so the offset aligns with real bytes

        using var resumed = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            StartByteOffset = checkpoint,
        });
        var rest = await resumed.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "DEF", "GHI" }, rest.Select(r => r.Code));
    }


    [Fact]
    public async Task SkipItemCount_applies_from_the_resumed_position()
    {
        var bytes = Ascii(ThreeRecords);

        using var resumed = new FixedWidthExtractor<Rec>(new MemoryStream(bytes), new FixedWidthExtractorStreamOptions<Rec>
        {
            StartByteOffset = 9,  // resume at DEF
            SkipItemCount = 1,    // then skip DEF
        });

        var rest = await resumed.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "GHI" }, rest.Select(r => r.Code));
    }


    [Fact]
    public void CurrentByteOffset_throws_when_tracking_is_not_enabled()
    {
        using var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(Ascii(ThreeRecords)));

        Assert.Throws<InvalidOperationException>(() => _ = extractor.CurrentByteOffset);
    }


#pragma warning disable CS0618 // Exercises the deprecated setter's guard until the setter is removed; the record's guard is covered in FixedWidthExtractorOptionsTests.
    [Fact]
    public void StartByteOffset_when_negative_throws()
    {
        using var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(Ascii(ThreeRecords)));

        Assert.Throws<ArgumentOutOfRangeException>(() => extractor.StartByteOffset = -1);
    }
#pragma warning restore CS0618


    [Fact]
    public async Task Tracking_without_a_stream_constructor_throws()
    {
        using var extractor = new FixedWidthExtractor<Rec>(new StringReader(ThreeRecords), new FixedWidthExtractorOptions<Rec>
        {
            TrackByteOffset = true,
        });

        await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
    }


    private sealed class NonSeekableStream : MemoryStream
    {
        public NonSeekableStream(byte[] buffer) : base(buffer)
        {
        }

        public override bool CanSeek => false;
    }


    [Fact]
    public async Task StartByteOffset_on_a_non_seekable_stream_throws()
    {
        using var extractor = new FixedWidthExtractor<Rec>(new NonSeekableStream(Ascii(ThreeRecords)), new FixedWidthExtractorStreamOptions<Rec>
        {
            StartByteOffset = 9,
        });

        await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await extractor.ExtractAsync(CancellationToken.None).ToListAsync());
    }


    [Fact]
    public async Task Tracking_with_a_bomless_encoding_reports_offsets_from_zero()
    {
        // ASCII has no byte-order-mark preamble, exercising the preamble short-circuit.
        using var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(Ascii(ThreeRecords)), new FixedWidthExtractorStreamOptions<Rec>
        {
            Encoding = Encoding.ASCII,
            TrackByteOffset = true,
        });

        var offsets = new List<long>();
        await foreach (var _ in extractor.ExtractAsync(CancellationToken.None))
        {
            offsets.Add(extractor.CurrentByteOffset);
        }

        Assert.Equal(new long[] { 9, 18, 27 }, offsets);
    }


    [Fact]
    public async Task Byte_tracking_works_with_a_manual_progress_timer()
    {
        var timer = new ManualProgressTimerCore();
        var sink = new CollectingProgress();
        using var extractor = new FixedWidthExtractor<Rec>(new MemoryStream(Ascii(ThreeRecords)), new FixedWidthExtractorStreamOptions<Rec>
        {
            TrackByteOffset = true,
        });
        extractor.WithManualProgressTimer(timer);

        await foreach (var _ in extractor.ExtractAsync(sink, CancellationToken.None))
        {
            timer.Tick();
        }

        Assert.Equal(27, extractor.CurrentByteOffset);
        Assert.NotEmpty(sink.Reports);
    }



    private sealed class CollectingProgress : IProgress<FixedWidthReport>
    {
        public List<FixedWidthReport> Reports { get; } = new();

        public void Report(FixedWidthReport value) => Reports.Add(value);
    }
}
