using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Diagnostics.Metrics;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Runs <see cref="MutantKillsLoaderAndTransformerSurvivorsTests"/> on its own: one of its tests needs
/// the duration histogram to be disabled when a load starts, which a listener in a parallel test would
/// break.
/// </summary>
[CollectionDefinition(Name, DisableParallelization = true)]
public sealed class MetricsStateSensitiveCollection
{
    /// <summary>The collection name.</summary>
    public const string Name = "Metrics state sensitive";
}



/// <summary>
/// Pins behaviour of <see cref="FixedWidthLoader{TRecord}"/>, <see cref="FixedWidthTransformer{TSource, TDestination}"/>
/// and <see cref="FixedWidthMetrics"/> that the Stryker run on #920 showed no test observed: that the
/// load and transform loops never resume on the caller's <see cref="SynchronizationContext"/>, the
/// null-items guard of the load worker, the duration scope's double-dispose guard and the
/// operation-start sampling of the duration histogram.
/// </summary>
[Collection(MetricsStateSensitiveCollection.Name)]
public sealed class MutantKillsLoaderAndTransformerSurvivorsTests
{
    [ExcludeFromCodeCoverage] // test POCO
    private sealed record DurationGateRecord
    {
        [FixedWidthField(0, 5)]
        public string Name { get; set; } = string.Empty;
    }



    // Five characters wide, so a formatted line fits in the first StringBuilder chunk and the
    // loader writes it with exactly one WriteAsync call on every target framework.
    [ExcludeFromCodeCoverage] // test POCO
    private sealed record ShortRecord
    {
        [FixedWidthField(0, 5)]
        public string Name { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage] // test POCO
    private sealed record DoubleDisposeRecord
    {
        [FixedWidthField(0, 5)]
        public string Name { get; set; } = string.Empty;
    }



    // Counts every callback posted to it and runs each on the thread pool. A loop that awaits with
    // ConfigureAwait(false) never posts here; one that captured the context posts its continuation.
    [ExcludeFromCodeCoverage] // test double: SynchronizationContext that counts posts
    private sealed class PostCountingSynchronizationContext : SynchronizationContext
    {
        private int _postCount;



        public int PostCount => Volatile.Read(ref _postCount);



        public override void Post(SendOrPostCallback d, object? state)
        {
            Interlocked.Increment(ref _postCount);
            ThreadPool.QueueUserWorkItem(d.Invoke, state);
        }
    }



    // A StringWriter whose Nth asynchronous write stays pending until Release is called, so the
    // loader's await at that write is the first one that does not complete synchronously.
    [ExcludeFromCodeCoverage] // test double: writer with a pending write
    private sealed class GatedWriter : StringWriter
    {
        private readonly TaskCompletionSource<bool> _release = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private readonly int _gateAt;
        private int _asyncCallCount;



        public GatedWriter(int gateAt)
            : base(System.Globalization.CultureInfo.InvariantCulture)
        {
            _gateAt = gateAt;
        }



        public bool GateHit { get; private set; }



        public void Release() => _release.SetResult(true);



        public override Task WriteLineAsync()
        {
            WriteLine();
            return Next();
        }



#if NET6_0_OR_GREATER // matches the loader: chunked WriteAsync(ReadOnlyMemory<char>) from NET6
        public override Task WriteAsync(ReadOnlyMemory<char> buffer, CancellationToken cancellationToken = default)
        {
            Write(buffer.Span);
            return Next();
        }
#else
        public override Task WriteAsync(string? value)
        {
            Write(value);
            return Next();
        }
#endif



        private Task Next()
        {
            _asyncCallCount++;
            GateHit |= _asyncCallCount == _gateAt;
            return _asyncCallCount == _gateAt ? _release.Task : Task.CompletedTask;
        }
    }



    // A MemoryStream whose FlushAsync stays pending until Release is called.
    [ExcludeFromCodeCoverage] // test double: stream with a pending flush
    private sealed class GatedFlushStream : MemoryStream
    {
        private readonly TaskCompletionSource<bool> _release = new(TaskCreationOptions.RunContinuationsAsynchronously);



        public void Release() => _release.SetResult(true);



        public override Task FlushAsync(CancellationToken cancellationToken) => _release.Task;
    }



    // A one-item async source whose first MoveNextAsync stays pending until Release is called.
    [ExcludeFromCodeCoverage] // test double: source with a pending first item
    private sealed class GatedSource<T> : IAsyncEnumerable<T>, IAsyncEnumerator<T>
    {
        private readonly TaskCompletionSource<bool> _release = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private bool _pulled;



        public GatedSource(T item)
        {
            Current = item;
        }



        public T Current { get; }



        public void Release() => _release.SetResult(true);



        public IAsyncEnumerator<T> GetAsyncEnumerator(CancellationToken cancellationToken = default) => this;



        public ValueTask<bool> MoveNextAsync()
        {
            var first = !_pulled;
            _pulled = true;
            return first ? new ValueTask<bool>(_release.Task) : new ValueTask<bool>(false);
        }



        public ValueTask DisposeAsync() => default;
    }



    // Exposes the protected load worker so its own null-items guard can be reached; the public
    // LoadAsync rejects null before the worker runs.
    [ExcludeFromCodeCoverage] // test double: exposes the protected load worker
    private sealed class WorkerExposingLoader : FixedWidthLoader<PersonRecord>
    {
        public WorkerExposingLoader(TextWriter writer)
            : base(writer)
        {
        }



        public Task LoadWorkerWithNullItemsAsync() => LoadWorkerAsync(null!, CancellationToken.None);
    }



    // Counts duration-histogram measurements tagged with one record type.
    [ExcludeFromCodeCoverage] // test double: duration-histogram listener
    private sealed class DurationCollector : IDisposable
    {
        private readonly MeterListener _listener = new();
        private readonly string _recordType;
        private int _count;
        private int _allCount;



        public DurationCollector(Type recordType)
        {
            _recordType = recordType.Name;
            _listener.InstrumentPublished = Enable;
            _listener.SetMeasurementEventCallback<double>(OnMeasurement);
            _listener.Start();
        }



        public int Count => Volatile.Read(ref _count);



        // Every duration measurement, tagged or not: a load that started with metrics off has no tags.
        public int AllCount => Volatile.Read(ref _allCount);



        public void Dispose() => _listener.Dispose();



        private static void Enable(Instrument instrument, MeterListener listener)
        {
            if (ReferenceEquals(instrument, FixedWidthMetrics.OperationDuration))
            {
                listener.EnableMeasurementEvents(instrument);
            }
        }



        private void OnMeasurement
        (
            Instrument instrument,
            double measurement,
            ReadOnlySpan<KeyValuePair<string, object?>> tags,
            object? state
        )
        {
            Interlocked.Increment(ref _allCount);
            foreach (var tag in tags)
            {
                if (string.Equals(tag.Key, FixedWidthMetrics.RecordTypeTagName, StringComparison.Ordinal)
                    && Equals(tag.Value, _recordType))
                {
                    Interlocked.Increment(ref _count);
                }
            }
        }
    }



    private static PersonRecord Person() => new() { FirstName = "John", LastName = "Smith", Age = 42 };



    // Starts the operation with a counting context installed, so every await it reaches before the
    // first pending one runs with that context current; restores the caller's context, releases the
    // pending operation and returns how many continuations were posted to the counting context.
    private static async Task<int> PostsWhileRunningAsync(Func<Task> start, Action release)
    {
        var context = new PostCountingSynchronizationContext();
        var original = SynchronizationContext.Current;
        Task running;
        SynchronizationContext.SetSynchronizationContext(context);
        try
        {
            running = start();
        }
        finally
        {
            SynchronizationContext.SetSynchronizationContext(original);
        }

        release();
        await running;
        return context.PostCount;
    }



    private static async Task<(int Posts, string Output, bool GateHit)> LoadThroughGatedWriterAsync
    (
        int gateAt,
        FixedWidthLoaderOptions options
    )
    {
        using var writer = new GatedWriter(gateAt);
        using var loader = new FixedWidthLoader<ShortRecord>(writer, options);

        var posts = await PostsWhileRunningAsync
        (
            () => loader.LoadAsync(new[] { new ShortRecord { Name = "Ann" } }.ToAsyncEnumerable()),
            writer.Release
        );

        return (posts, writer.ToString(), writer.GateHit);
    }



    // ------------------------------------------------------------------
    // The detector itself
    // ------------------------------------------------------------------

    [Fact]
    public async Task The_post_counting_context_counts_and_runs_a_posted_callback()
    {
        var context = new PostCountingSynchronizationContext();
        var ran = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);

        context.Post(Complete, ran);

        Assert.True(await ran.Task);
        Assert.Equal(1, context.PostCount);
    }



    private static void Complete(object? state) => ((TaskCompletionSource<bool>)state!).SetResult(true);



    // ------------------------------------------------------------------
    // ConfigureAwait(false) on every loader await
    // ------------------------------------------------------------------

    [Fact]
    public async Task A_load_does_not_resume_on_the_callers_context_after_a_pending_header_write()
    {
        var (posts, output, gateHit) = await LoadThroughGatedWriterAsync
        (
            gateAt: 1,
            new FixedWidthLoaderOptions { WriteHeader = true }
        );

        Assert.True(gateHit);
        Assert.Equal(0, posts);
        Assert.Equal
        (
            $"Name {Environment.NewLine}Ann  {Environment.NewLine}",
            output
        );
    }



    [Fact]
    public async Task A_load_does_not_resume_on_the_callers_context_after_a_pending_separator_write()
    {
        var (posts, output, gateHit) = await LoadThroughGatedWriterAsync
        (
            gateAt: 2,
            new FixedWidthLoaderOptions { WriteHeader = true, FieldSeparator = '-' }
        );

        Assert.True(gateHit);
        Assert.Equal(0, posts);
        Assert.Equal
        (
            $"Name {Environment.NewLine}-----{Environment.NewLine}Ann  {Environment.NewLine}",
            output
        );
    }



    [Fact]
    public async Task A_load_does_not_resume_on_the_callers_context_after_a_pending_record_write()
    {
        var (posts, output, gateHit) = await LoadThroughGatedWriterAsync
        (
            gateAt: 1,
            new FixedWidthLoaderOptions()
        );

        Assert.True(gateHit);
        Assert.Equal(0, posts);
        Assert.Equal($"Ann  {Environment.NewLine}", output);
    }



    [Fact]
    public async Task A_load_does_not_resume_on_the_callers_context_after_a_pending_record_newline()
    {
        var (posts, output, gateHit) = await LoadThroughGatedWriterAsync
        (
            gateAt: 2,
            new FixedWidthLoaderOptions()
        );

        Assert.True(gateHit);
        Assert.Equal(0, posts);
        Assert.Equal($"Ann  {Environment.NewLine}", output);
    }



    [Fact]
    public async Task A_load_does_not_resume_on_the_callers_context_after_a_pending_source_item()
    {
        using var writer = new StringWriter();
        using var loader = new FixedWidthLoader<PersonRecord>(writer);
        var source = new GatedSource<PersonRecord>(Person());

        var posts = await PostsWhileRunningAsync
        (
            () => loader.LoadAsync(source),
            source.Release
        );

        Assert.Equal(0, posts);
        Assert.Equal($"John      Smith     042{Environment.NewLine}", writer.ToString());
    }



    [Fact]
    public async Task A_load_does_not_resume_on_the_callers_context_after_a_pending_flush_of_an_owned_stream()
    {
        using var stream = new GatedFlushStream();
        using var loader = new FixedWidthLoader<PersonRecord>
        (
            stream,
            new FixedWidthLoaderStreamOptions { Encoding = new UTF8Encoding(false) }
        );

        var posts = await PostsWhileRunningAsync
        (
            () => loader.LoadAsync(new[] { Person() }.ToAsyncEnumerable()),
            stream.Release
        );

        Assert.Equal(0, posts);
        Assert.Equal
        (
            $"John      Smith     042{Environment.NewLine}",
            Encoding.UTF8.GetString(stream.ToArray())
        );
    }



    // ------------------------------------------------------------------
    // ConfigureAwait(false) on the transformer's source loop
    // ------------------------------------------------------------------

    [Fact]
    public async Task A_transform_does_not_resume_on_the_callers_context_after_a_pending_source_item()
    {
        var transformer = new FixedWidthTransformer<PersonRecord, string>(p => p.FirstName);
        var source = new GatedSource<PersonRecord>(Person());
        var enumerator = transformer.TransformAsync(source).GetAsyncEnumerator();
        Task<bool> moving = Task.FromResult(false);

        var posts = await PostsWhileRunningAsync
        (
            () =>
            {
                // Keep the Task<bool> so its result is read below; the helper only needs it as a Task.
                moving = enumerator.MoveNextAsync().AsTask();
                return (Task)moving;
            },
            source.Release
        );
        var moved = await moving;
        var current = enumerator.Current;
        await enumerator.DisposeAsync();

        Assert.Equal(0, posts);
        Assert.True(moved);
        Assert.Equal("John", current);
    }



    // ------------------------------------------------------------------
    // Load worker null guard
    // ------------------------------------------------------------------

    [Fact]
    public async Task The_load_worker_rejects_null_items_with_an_argument_null_exception_naming_items()
    {
        using var loader = new WorkerExposingLoader(new StringWriter());

        var ex = await Assert.ThrowsAsync<ArgumentNullException>(loader.LoadWorkerWithNullItemsAsync);

        Assert.Equal("items", ex.ParamName);
    }



    // ------------------------------------------------------------------
    // Duration metric
    // ------------------------------------------------------------------

    [Fact]
    public void Disposing_a_duration_scope_twice_records_the_duration_once()
    {
        using var collector = new DurationCollector(typeof(DoubleDisposeRecord));
        var scope = FixedWidthMetrics.MeasureDuration
        (
            FixedWidthMetrics.CreateTags(FixedWidthMetrics.LoadOperation, typeof(DoubleDisposeRecord))
        );

        scope.Dispose();
        scope.Dispose();

        Assert.Equal(1, collector.Count);
    }



    [Fact]
    public async Task A_load_that_started_with_the_duration_histogram_disabled_records_no_duration()
    {
        Assert.False(FixedWidthMetrics.DurationEnabled);
        using var writer = new GatedWriter(gateAt: 1);
        using var loader = new FixedWidthLoader<DurationGateRecord>
        (
            writer,
            new FixedWidthLoaderOptions { WriteHeader = true }
        );

        var running = loader.LoadAsync(new[] { new DurationGateRecord { Name = "Ann" } }.ToAsyncEnumerable());
        using var collector = new DurationCollector(typeof(DurationGateRecord));
        writer.Release();
        await running;

        Assert.True(writer.GateHit);
        Assert.Equal(0, collector.AllCount);
    }
}
