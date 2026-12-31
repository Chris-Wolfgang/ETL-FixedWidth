using System.Diagnostics.CodeAnalysis;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Generated;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Pins the cancellation, logging and context-free continuation behaviour of the binary extractor
/// and loader and of <see cref="AsyncEnumerableGate"/>, plus the accessor-registry key equality,
/// which surviving mutants showed were not asserted (#920).
/// </summary>
public sealed class MutantKillsBinaryStreamingTests
{
    public sealed class Pair
    {
        [FixedWidthBinaryField(0, 2, BinaryFieldType.Binary)]
        public short Id { get; set; }

        [FixedWidthBinaryField(1, 2, BinaryFieldType.Text)]
        public string Code { get; set; } = string.Empty;
    }



    private static readonly byte[] TwoRecords = { 0x00, 0x01, 0x41, 0x41, 0x00, 0x02, 0x42, 0x42 };



    [Fact]
    public async Task Extraction_with_an_already_cancelled_token_throws_before_logging_the_start()
    {
        var logger = new SpyLogger<FixedWidthBinaryExtractor<Pair>>();
        using var stream = new ControlledStream(TwoRecords);
        using var extractor = new FixedWidthBinaryExtractor<Pair>(stream, options: null, logger: logger);
        using var cts = new CancellationTokenSource();
        cts.Cancel();

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            async () => await extractor.ExtractAsync(cts.Token).ToListAsync()
        );

        // Nothing at all is logged, so the start message cannot have been.
        Assert.Empty(logger.Entries);
    }



    [Fact]
    public async Task Extraction_stops_with_a_cancellation_when_the_token_is_cancelled_between_records()
    {
        using var stream = new ControlledStream(TwoRecords);
        using var extractor = new FixedWidthBinaryExtractor<Pair>(stream);
        using var cts = new CancellationTokenSource();
        var read = new List<Pair>();

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            async () =>
            {
                await foreach (var record in extractor.ExtractAsync(cts.Token))
                {
                    read.Add(record);
                    cts.Cancel();
                }
            }
        );

        Assert.Single(read);
    }



    [Fact]
    public async Task Extraction_never_asks_the_stream_for_zero_bytes()
    {
        using var stream = new ControlledStream(TwoRecords);
        using var extractor = new FixedWidthBinaryExtractor<Pair>(stream);

        var read = await extractor.ExtractAsync(CancellationToken.None).ToListAsync();

        Assert.Equal
        (
            new short[] { 1, 2 },
            read.Select(r => r.Id).ToArray()
        );
    }



    [Fact]
    public async Task Extraction_does_not_resume_on_the_callers_synchronization_context()
    {
        using var stream = new ControlledStream(TwoRecords) { AsyncRead = true };
        using var extractor = new FixedWidthBinaryExtractor<Pair>(stream);

        var posts = await CountPostsAsync
        (
            async () =>
            {
                await foreach (var _ in extractor.ExtractAsync(CancellationToken.None).ConfigureAwait(false))
                {
                }
            }
        );

        Assert.Equal(0, posts);
    }



    [Fact]
    public async Task Loading_with_an_already_cancelled_token_throws_before_logging_the_start()
    {
        var logger = new SpyLogger<FixedWidthBinaryLoader<Pair>>();
        using var stream = new ControlledStream();
        using var loader = new FixedWidthBinaryLoader<Pair>(stream, options: null, logger: logger);
        using var cts = new CancellationTokenSource();
        cts.Cancel();

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            async () => await loader.LoadAsync(Array.Empty<Pair>().ToAsyncEnumerable(), cts.Token)
        );

        // Nothing at all is logged, so the start message cannot have been.
        Assert.Empty(logger.Entries);
    }



    [Fact]
    public async Task Loading_stops_with_a_cancellation_when_the_token_is_cancelled_between_records()
    {
        using var stream = new ControlledStream();
        using var loader = new FixedWidthBinaryLoader<Pair>(stream);
        using var cts = new CancellationTokenSource();

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            async () => await loader.LoadAsync(CancelAfterFirst(cts), cts.Token)
        );

        Assert.Equal(4, stream.Length);
    }



    [Fact]
    public async Task The_load_start_log_reports_the_record_length_and_item_budgets()
    {
        var logger = new SpyLogger<FixedWidthBinaryLoader<Pair>>();
        using var stream = new ControlledStream();
        using var loader = new FixedWidthBinaryLoader<Pair>
        (
            stream,
            new FixedWidthBinaryLoaderOptions { SkipItemCount = 1, MaximumItemCount = 5 },
            logger
        );

        await loader.LoadAsync(Array.Empty<Pair>().ToAsyncEnumerable(), CancellationToken.None);

        Assert.Contains
        (
            logger.Entries,
            e => e.Level == LogLevel.Information
                && string.Equals
                (
                    e.Message,
                    "Binary load started for Pair: RecordByteLength=4, SkipItemCount=1, MaximumItemCount=5",
                    StringComparison.Ordinal
                )
        );
    }



    [Fact]
    public async Task A_null_record_is_logged_with_its_item_position()
    {
        var logger = new SpyLogger<FixedWidthBinaryLoader<Pair>>();
        using var stream = new ControlledStream();
        using var loader = new FixedWidthBinaryLoader<Pair>(stream, options: null, logger: logger);
        var records = new[] { new Pair { Id = 1, Code = "AA" }, null! }.ToAsyncEnumerable();

        await Assert.ThrowsAsync<InvalidOperationException>
        (
            async () => await loader.LoadAsync(records, CancellationToken.None)
        );

        Assert.Contains
        (
            logger.Entries,
            e => e.Level == LogLevel.Error
                && string.Equals(e.Message, "Null record encountered at item 2", StringComparison.Ordinal)
        );
    }



    [Theory]
    [InlineData(true, false, false)]
    [InlineData(false, true, false)]
    [InlineData(false, false, true)]
    public async Task Loading_does_not_resume_on_the_callers_synchronization_context
    (
        bool asyncSource,
        bool asyncWrite,
        bool asyncFlush
    )
    {
        using var stream = new ControlledStream { AsyncWrite = asyncWrite, AsyncFlush = asyncFlush };
        using var loader = new FixedWidthBinaryLoader<Pair>(stream);
        var records = new[] { new Pair { Id = 1, Code = "AA" } };

        var posts = await CountPostsAsync
        (
            async () => await loader
                .LoadAsync(asyncSource ? DelayedAsync(records) : records.ToAsyncEnumerable(), CancellationToken.None)
                .ConfigureAwait(false)
        );

        Assert.Equal(0, posts);
    }



    [Fact]
    public async Task The_gate_does_not_resume_on_the_callers_context_after_pulling_an_item()
    {
        var source = new SlowSource(1);

        var posts = await CountPostsAsync
        (
            async () =>
            {
                await foreach (var _ in source.WhileAsync(() => true).ConfigureAwait(false))
                {
                }
            }
        );

        Assert.Equal(0, posts);
    }



    [Fact]
    public async Task The_gate_does_not_resume_on_the_callers_context_after_disposing_the_source()
    {
        var source = new SlowSource(1);

        var posts = await CountPostsAsync
        (
            async () =>
            {
                await foreach (var _ in source.WhileAsync(() => false).ConfigureAwait(false))
                {
                }
            }
        );

        Assert.Equal(0, posts);
        Assert.Equal(1, source.DisposeCalls);
    }



    [Fact]
    public void Accessor_keys_for_the_same_type_and_a_different_property_are_not_equal()
    {
        var same = CreateAccessorKey(typeof(Pair), "Id");
        var otherProperty = CreateAccessorKey(typeof(Pair), "Code");

        Assert.True(same.Equals(CreateAccessorKey(typeof(Pair), "Id")));
        Assert.False(same.Equals(otherProperty));
    }



    [Fact]
    public void Accessor_keys_for_a_different_type_and_the_same_property_are_not_equal()
    {
        var same = CreateAccessorKey(typeof(Pair), "Id");
        var otherType = CreateAccessorKey(typeof(MutantKillsBinaryStreamingTests), "Id");

        Assert.False(same.Equals(otherType));
    }



    // AccessorKey is a private struct of the registry; its equality decides which delegate a
    // (type, property) lookup returns, but a hash collision is needed to reach Equals through
    // the dictionary, so it is exercised directly.
    private static object CreateAccessorKey(Type declaringType, string propertyName)
    {
        var keyType = typeof(GeneratedAccessorRegistry).GetNestedType("AccessorKey", BindingFlags.NonPublic)!;

        return Activator.CreateInstance
        (
            keyType,
            BindingFlags.Instance | BindingFlags.NonPublic,
            binder: null,
            args: new object[] { declaringType, propertyName },
            culture: null
        )!;
    }



    // Runs the synchronous part of action with a counting SynchronizationContext installed and
    // returns how many continuations were posted back to it.
    private static async Task<int> CountPostsAsync(Func<Task> action)
    {
        var context = new CountingSynchronizationContext();
        var previous = SynchronizationContext.Current;
        Task task;

        SynchronizationContext.SetSynchronizationContext(context);
        try
        {
            task = action();
        }
        finally
        {
            SynchronizationContext.SetSynchronizationContext(previous);
        }

        await task.ConfigureAwait(false);

        return context.Posts;
    }



    private static async IAsyncEnumerable<Pair> CancelAfterFirst(CancellationTokenSource cts)
    {
        await Task.Yield();
        yield return new Pair { Id = 1, Code = "AA" };
        cts.Cancel();
        yield return new Pair { Id = 2, Code = "BB" };
    }



    private static async IAsyncEnumerable<T> DelayedAsync<T>(IEnumerable<T> items)
    {
        foreach (var item in items)
        {
            await Task.Delay(1, CancellationToken.None).ConfigureAwait(false);
            yield return item;
        }
    }



    [ExcludeFromCodeCoverage] // test double: members the tests must never reach
    private sealed class CountingSynchronizationContext : SynchronizationContext
    {
        private int _posts;



        public int Posts => Volatile.Read(ref _posts);



        public override void Post(SendOrPostCallback d, object? state)
        {
            Interlocked.Increment(ref _posts);
            ThreadPool.QueueUserWorkItem(d.Invoke, state);
        }
    }



    // A MemoryStream whose async operations ignore the cancellation token (so only the stage's own
    // checks can observe cancellation), can complete asynchronously, and rejects zero-byte reads.
    [ExcludeFromCodeCoverage] // test double: members the tests must never reach
    private sealed class ControlledStream : MemoryStream
    {
        public ControlledStream()
        {
        }



        public ControlledStream(byte[] buffer)
            : base(buffer)
        {
        }



        public bool AsyncRead { get; set; }



        public bool AsyncWrite { get; set; }



        public bool AsyncFlush { get; set; }



        public override async Task<int> ReadAsync(byte[] buffer, int offset, int count, CancellationToken cancellationToken)
        {
            if (count == 0)
            {
                throw new InvalidOperationException("A zero-byte read was requested.");
            }

            if (AsyncRead)
            {
                await Task.Delay(1, CancellationToken.None).ConfigureAwait(false);
            }

            return await base.ReadAsync(buffer, offset, count, CancellationToken.None).ConfigureAwait(false);
        }



        public override async Task WriteAsync(byte[] buffer, int offset, int count, CancellationToken cancellationToken)
        {
            if (AsyncWrite)
            {
                await Task.Delay(1, CancellationToken.None).ConfigureAwait(false);
            }

            await base.WriteAsync(buffer, offset, count, CancellationToken.None).ConfigureAwait(false);
        }



        public override async Task FlushAsync(CancellationToken cancellationToken)
        {
            if (AsyncFlush)
            {
                await Task.Delay(1, CancellationToken.None).ConfigureAwait(false);
            }

            await base.FlushAsync(CancellationToken.None).ConfigureAwait(false);
        }
    }



    // A source whose MoveNextAsync and DisposeAsync both complete asynchronously.
    private sealed class SlowSource : IAsyncEnumerable<int>
    {
        private readonly int _count;



        public SlowSource(int count) => _count = count;



        public int DisposeCalls { get; private set; }



        public IAsyncEnumerator<int> GetAsyncEnumerator(CancellationToken cancellationToken = default) => new Enumerator(this);



        private sealed class Enumerator : IAsyncEnumerator<int>
        {
            private readonly SlowSource _owner;
            private int _next = -1;



            public Enumerator(SlowSource owner) => _owner = owner;



            public int Current => _next;



            public async ValueTask<bool> MoveNextAsync()
            {
                await Task.Delay(1, CancellationToken.None).ConfigureAwait(false);
                _next++;
                return _next < _owner._count;
            }



            public async ValueTask DisposeAsync()
            {
                await Task.Delay(1, CancellationToken.None).ConfigureAwait(false);
                _owner.DisposeCalls++;
            }
        }
    }
}
