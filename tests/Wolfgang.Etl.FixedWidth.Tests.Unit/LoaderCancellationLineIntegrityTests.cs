using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// A cancellation that arrives while a line is being written must not leave a truncated,
/// uncounted line in the output (#951).
/// </summary>
public sealed class LoaderCancellationLineIntegrityTests
{
    public sealed class WideRecord
    {
        // Wider than a new StringBuilder's first chunk (16 characters), so the first line spans chunks.
        [FixedWidthField(0, 40)]
        public string Text { get; set; } = string.Empty;
    }



    // Cancels the token source on its first write and, like the framework writers, refuses any
    // write that is handed a cancelled token.
    private sealed class CancelOnFirstWriteWriter : StringWriter
    {
        private readonly CancellationTokenSource _source;



        public CancelOnFirstWriteWriter(CancellationTokenSource source)
        {
            _source = source;
        }



        public override void Write(string? value)
        {
            _source.Cancel();
            base.Write(value);
        }



#if NETCOREAPP3_0_OR_GREATER
        public override Task WriteAsync(ReadOnlyMemory<char> buffer, CancellationToken cancellationToken = default)
            => cancellationToken.IsCancellationRequested
                ? Task.FromCanceled(cancellationToken)
                : WriteChunkAsync(buffer.ToString());



        private Task WriteChunkAsync(string chunk)
        {
            Write(chunk);
            return Task.CompletedTask;
        }
#endif
    }



    // Cancels the token source when its third write starts and refuses a write handed a cancelled token.
    private sealed class CancelDuringWriteStream : MemoryStream
    {
        private readonly CancellationTokenSource _source;
        private int _writes;



        public CancelDuringWriteStream(CancellationTokenSource source)
        {
            _source = source;
        }



        public override Task WriteAsync(byte[] buffer, int offset, int count, CancellationToken cancellationToken)
        {
            CancelOnThirdWrite();
            return cancellationToken.IsCancellationRequested
                ? Task.FromCanceled(cancellationToken)
                : base.WriteAsync(buffer, offset, count, CancellationToken.None);
        }



        // MemoryStream names this parameter 'buffer' from .NET 6 and 'source' before that; an override
        // has to match the declaration it overrides on each target framework.
#if NET6_0_OR_GREATER
        public override ValueTask WriteAsync(ReadOnlyMemory<byte> buffer, CancellationToken cancellationToken = default)
            => new ValueTask(WriteAsync(buffer.ToArray(), 0, buffer.Length, cancellationToken));
#elif NETCOREAPP3_0_OR_GREATER
        public override ValueTask WriteAsync(ReadOnlyMemory<byte> source, CancellationToken cancellationToken = default)
            => new ValueTask(WriteAsync(source.ToArray(), 0, source.Length, cancellationToken));
#endif



        private void CancelOnThirdWrite()
        {
            if (Interlocked.Increment(ref _writes) == 3)
            {
                _source.Cancel();
            }
        }
    }



#pragma warning disable CS1998 // synchronous sample sequence — no await needed
    private static async IAsyncEnumerable<WideRecord> Records(int count)
    {
        for (var i = 0; i < count; i++)
        {
            yield return new WideRecord { Text = new string('x', 40) };
        }
    }
#pragma warning restore CS1998



    [Fact]
    public async Task A_cancellation_between_the_chunks_of_a_line_still_writes_the_whole_line()
    {
        using var source = new CancellationTokenSource();
        using var writer = new CancelOnFirstWriteWriter(source);
        using var loader = new FixedWidthLoader<WideRecord>(writer);

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            () => loader.LoadAsync(Records(5), source.Token)
        );

        Assert.Equal(new string('x', 40) + writer.NewLine, writer.ToString());
        Assert.Equal(1, loader.CurrentItemCount);
    }



    [Fact]
    public async Task A_cancellation_during_a_stream_write_leaves_only_complete_counted_lines()
    {
        using var source = new CancellationTokenSource();
        using var stream = new CancelDuringWriteStream(source);
        long counted;
        byte[] bytes;
        using (var loader = new FixedWidthLoader<WideRecord>(stream, new FixedWidthLoaderStreamOptions { Encoding = new UTF8Encoding(encoderShouldEmitUTF8Identifier: false) }))
        {
            await Assert.ThrowsAnyAsync<OperationCanceledException>
            (
                () => loader.LoadAsync(Records(100_000), source.Token)
            );

            counted = loader.CurrentItemCount;
        }

        bytes = stream.ToArray();
        var text = Encoding.UTF8.GetString(bytes);
        var lines = text.Split(new[] { Environment.NewLine }, StringSplitOptions.None);

        Assert.True(counted > 0 && counted < 100_000);
        Assert.Equal(string.Empty, lines[lines.Length - 1]);
        Assert.Equal(counted, lines.Length - 1);
        Assert.All(lines.Take(lines.Length - 1), line => Assert.Equal(40, line.Length));
    }
}
