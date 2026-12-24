using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// The gate every stage uses for <c>MaximumItemCount</c>: it must stop asking the source for items
/// once the cap is reached, and release the source enumerator however the loop ends.
/// </summary>
public sealed class AsyncEnumerableGateTests
{
    [Fact]
    public async Task The_gate_stops_requesting_items_once_canPull_returns_false()
    {
        var source = new CountingSource(5);
        var taken = new List<int>();

        await foreach (var item in source.WhileAsync(() => taken.Count < 2))
        {
            taken.Add(item);
        }

        Assert.Equal(new[] { 0, 1 }, taken);
        Assert.Equal(2, source.MoveNextCalls);
    }



    [Fact]
    public async Task The_gate_disposes_the_source_enumerator_when_it_stops_early()
    {
        var source = new CountingSource(5);

        await foreach (var _ in source.WhileAsync(() => false))
        {
        }

        Assert.Equal(1, source.DisposeCalls);
    }



    [Fact]
    public async Task The_gate_disposes_the_source_enumerator_when_the_source_ends()
    {
        var source = new CountingSource(2);
        var count = 0;

        await foreach (var _ in source.WhileAsync(() => true))
        {
            count++;
        }

        Assert.Equal(2, count);
        Assert.Equal(1, source.DisposeCalls);
    }



    private sealed class CountingSource : IAsyncEnumerable<int>
    {
        private readonly int _count;


        public CountingSource(int count) => _count = count;


        public int MoveNextCalls { get; private set; }


        public int DisposeCalls { get; private set; }


        public IAsyncEnumerator<int> GetAsyncEnumerator(CancellationToken cancellationToken = default) => new Enumerator(this);


        private sealed class Enumerator : IAsyncEnumerator<int>
        {
            private readonly CountingSource _owner;
            private int _next = -1;


            public Enumerator(CountingSource owner) => _owner = owner;


            public int Current => _next;


            public ValueTask<bool> MoveNextAsync()
            {
                _owner.MoveNextCalls++;
                _next++;
                return new ValueTask<bool>(_next < _owner._count);
            }


            public ValueTask DisposeAsync()
            {
                _owner.DisposeCalls++;
                return default;
            }
        }
    }
}
