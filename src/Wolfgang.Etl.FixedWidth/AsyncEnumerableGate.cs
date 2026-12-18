using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;

namespace Wolfgang.Etl.FixedWidth;

/// <summary>
/// Pulls from an upstream sequence only while a condition holds, checking it BEFORE each
/// <see cref="IAsyncEnumerator{T}.MoveNextAsync"/>. An <c>await foreach</c> with a
/// <see langword="break"/> inside the body has already pulled the next item when the check runs,
/// so a stage capped at <c>MaximumItemCount</c> would consume one extra upstream item (advancing an
/// extractor's byte-offset checkpoint past a record that is never loaded).
/// </summary>
internal static class AsyncEnumerableGate
{
    /// <summary>
    /// Yields the items of <paramref name="source"/> while <paramref name="canPull"/> returns
    /// <see langword="true"/>; once it returns <see langword="false"/> no further item is requested.
    /// </summary>
    internal static async IAsyncEnumerable<T> WhileAsync<T>
    (
        this IAsyncEnumerable<T> source,
        Func<bool> canPull,
        [EnumeratorCancellation] CancellationToken token = default
    )
    {
        var enumerator = source.GetAsyncEnumerator(token);
        try
        {
            while (canPull() && await enumerator.MoveNextAsync().ConfigureAwait(false))
            {
                yield return enumerator.Current;
            }
        }
        finally
        {
            await enumerator.DisposeAsync().ConfigureAwait(false);
        }
    }
}
