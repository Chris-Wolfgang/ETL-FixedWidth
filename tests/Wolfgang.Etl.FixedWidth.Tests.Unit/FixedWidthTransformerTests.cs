using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Xunit;
using Wolfgang.Etl.TestKit;
using Wolfgang.Etl.TestKit.Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Covers <see cref="FixedWidthTransformer{TSource, TDestination}"/> (#14).
/// </summary>
public class FixedWidthTransformerTests
{
    private sealed record Src
    {
        public string Name { get; set; } = string.Empty;

        public int Value { get; set; }
    }



    private sealed record Dst
    {
        public string Name { get; set; } = string.Empty;

        public int Value { get; set; }

        public string Extra { get; set; } = "unset";
    }



    private sealed class NoParameterlessCtor
    {
        public NoParameterlessCtor(string name) => Name = name;

        public string Name { get; }
    }



    private static readonly IReadOnlyList<Src> Sources = new[]
    {
        new Src { Name = "alice", Value = 1 },
        new Src { Name = "bob", Value = 2 },
        new Src { Name = "carol", Value = 3 },
    };



    private static async IAsyncEnumerable<T> ToAsync<T>(IEnumerable<T> items)
    {
        foreach (var item in items)
        {
            yield return item;
        }

        await Task.CompletedTask;
    }



    [Fact]
    public async Task TransformAsync_projects_each_record()
    {
        using var transformer = new FixedWidthTransformer<Src, Dst>
        (
            s => new Dst { Name = s.Name.ToUpperInvariant(), Value = s.Value * 10, Extra = "mapped" }
        );

        var results = await transformer.TransformAsync(ToAsync(Sources), CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "ALICE", "BOB", "CAROL" }, results.Select(r => r.Name));
        Assert.Equal(new[] { 10, 20, 30 }, results.Select(r => r.Value));
        Assert.All(results, r => Assert.Equal("mapped", r.Extra));
        Assert.Equal(3, transformer.CurrentItemCount);
    }



    [Fact]
    public async Task ByMatchingProperties_copies_same_named_assignable_properties()
    {
        using var transformer = FixedWidthTransformer<Src, Dst>.ByMatchingProperties();

        var result = Assert.Single(await transformer.TransformAsync(ToAsync(Sources.Take(1)), CancellationToken.None).ToListAsync());

        Assert.Equal("alice", result.Name);   // copied
        Assert.Equal(1, result.Value);         // copied
        Assert.Equal("unset", result.Extra);   // no source property -> left at default
    }



    [System.Diagnostics.CodeAnalysis.ExcludeFromCodeCoverage]
    private sealed class IntSource
    {
        public int Foo { get; set; }

        public string Name { get; set; } = string.Empty;

        public string this[int index] => Name[index].ToString();

        public static int Shared { get; set; }
    }



    [System.Diagnostics.CodeAnalysis.ExcludeFromCodeCoverage]
    private sealed class NullableDestination
    {
        public int? Foo { get; set; }

        public string Name { get; set; } = string.Empty;

        public string this[int index]
        {
            get => Name[index].ToString();
            set => Name = value + index;
        }

        public static int Shared { get; set; }
    }



    private sealed class ObjectDestination
    {
        public object? Foo { get; set; }
    }



    [Fact]
    public async Task ByMatchingProperties_converts_a_value_type_to_its_nullable_form()
    {
        using var transformer = FixedWidthTransformer<IntSource, NullableDestination>.ByMatchingProperties();

        var result = Assert.Single
        (
            await transformer
                .TransformAsync(ToAsync(new[] { new IntSource { Foo = 7, Name = "x" } }), CancellationToken.None)
                .ToListAsync()
        );

        Assert.Equal(7, result.Foo);
        Assert.Equal("x", result.Name);
    }



    [Fact]
    public async Task ByMatchingProperties_boxes_a_value_type_into_an_object_property()
    {
        using var transformer = FixedWidthTransformer<IntSource, ObjectDestination>.ByMatchingProperties();

        var result = Assert.Single
        (
            await transformer
                .TransformAsync(ToAsync(new[] { new IntSource { Foo = 9 } }), CancellationToken.None)
                .ToListAsync()
        );

        Assert.Equal(9, result.Foo);
    }



    [Fact]
    public async Task SkipItemCount_and_MaximumItemCount_are_honored()
    {
        using var transformer = new FixedWidthTransformer<Src, Dst>
        (
            s => new Dst { Name = s.Name },
            new FixedWidthTransformerOptions
            {
                SkipItemCount = 1,
                MaximumItemCount = 1,
            }
        );

        var results = await transformer.TransformAsync(ToAsync(Sources), CancellationToken.None).ToListAsync();

        // First skipped by the budget, then exactly one emitted.
        Assert.Equal(new[] { "bob" }, results.Select(r => r.Name));
        Assert.Equal(1, transformer.CurrentItemCount);
        Assert.Equal(1, transformer.CurrentSkippedItemCount);
    }



    [Fact]
    public async Task TransformAsync_when_ErrorPolicy_returns_Skip_drops_the_failing_item_and_continues()
    {
        var contexts = new List<ItemErrorContext>();
        using var transformer = new FixedWidthTransformer<Src, Dst>
        (
            s => string.Equals(s.Name, "bob", StringComparison.Ordinal) ? throw new FormatException("bad bob") : new Dst { Name = s.Name },
            new FixedWidthTransformerOptions
            {
                ErrorPolicy = context =>
                {
                    contexts.Add(context);
                    return ItemErrorAction.Skip;
                },
            }
        );

        var results = await transformer.TransformAsync(ToAsync(Sources), CancellationToken.None).ToListAsync();

        Assert.Equal(new[] { "alice", "carol" }, results.Select(r => r.Name));
        var context = Assert.Single(contexts);
        Assert.Equal(2L, context.ItemNumber);
        Assert.IsType<FormatException>(context.Exception);
        Assert.Equal(1, transformer.CurrentErrorItemCount);
        Assert.Equal(2, transformer.CurrentItemCount);
    }



    [Fact]
    public async Task TransformAsync_when_the_default_ErrorPolicy_is_used_rethrows_the_projection_exception()
    {
        using var transformer = new FixedWidthTransformer<Src, Dst>
        (
            s => string.Equals(s.Name, "bob", StringComparison.Ordinal) ? throw new FormatException("bad bob") : new Dst { Name = s.Name }
        );

        await Assert.ThrowsAsync<FormatException>(async () =>
            await transformer.TransformAsync(ToAsync(Sources), CancellationToken.None).ToListAsync());

        Assert.Equal(0, transformer.CurrentErrorItemCount);
    }



    [Fact]
    public void Constructor_null_transform_throws()
    {
        Assert.Throws<ArgumentNullException>(() => new FixedWidthTransformer<Src, Dst>(null!));
    }



    [Fact]
    public async Task Transforming_a_null_source_record_throws()
    {
        using var transformer = new FixedWidthTransformer<Src, Dst>(s => new Dst { Name = s.Name });

        static async IAsyncEnumerable<Src> WithNull()
        {
            await Task.CompletedTask;
            yield return new Src { Name = "alice" };
            yield return null!;
        }

        await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await transformer.TransformAsync(WithNull(), CancellationToken.None).ToListAsync());
    }



    [Fact]
    public void ByMatchingProperties_without_parameterless_ctor_throws()
    {
        // The mapper is compiled eagerly by the factory, so it throws here.
        Assert.Throws<InvalidOperationException>(FixedWidthTransformer<Src, NoParameterlessCtor>.ByMatchingProperties);
    }



    [Fact]
    public async Task TransformAsync_reports_progress_via_the_injected_timer()
    {
        var timer = new ManualProgressTimerCore();
        var sink = new CollectingProgress();
        using var transformer = new FixedWidthTransformer<Src, Dst>(s => new Dst { Name = s.Name, Value = s.Value });
        transformer.WithManualProgressTimer(timer);

        await foreach (var _ in transformer.TransformAsync(ToAsync(Sources), sink, CancellationToken.None))
        {
            // Tick the manual timer mid-enumeration so the base's progress callback runs.
            timer.Tick();
        }

        // A report per Tick() proves the timer drives the progress callback; the tick after the
        // last item reports the full transformed count.
        Assert.NotEmpty(sink.Reports);
        Assert.Equal(Sources.Count, (int)sink.Reports.Max(r => r.CurrentItemCount));
    }



    [Fact]
    public async Task TransformAsync_when_token_already_cancelled_reads_nothing()
    {
        using var transformer = new FixedWidthTransformer<Src, Dst>(s => new Dst { Name = s.Name });
        using var cts = new CancellationTokenSource();
        cts.Cancel();

        var source = new TrackedSource();

        // The pre-cancellation guard throws before the source is touched.
        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
            await transformer.TransformAsync(source.ReadAsync(), cts.Token).ToListAsync());

        Assert.False(source.Enumerated);
    }



    private sealed class CollectingProgress : IProgress<FixedWidthReport>
    {
        public List<FixedWidthReport> Reports { get; } = new();

        public void Report(FixedWidthReport value) => Reports.Add(value);
    }



    [Fact]
    public void NoParameterlessCtor_when_constructed_keeps_its_name()
    {
        // ByMatchingProperties rejects this type by reflection; this pins its shape.
        Assert.Equal("a", new NoParameterlessCtor("a").Name);
    }



    [Fact]
    public async Task TransformAsync_when_token_not_cancelled_reads_the_tracked_source()
    {
        // Counterpart to the pre-cancelled test: the same tracked source IS read when
        // nothing is cancelled, so that test's "never enumerated" is down to the guard.
        using var transformer = new FixedWidthTransformer<Src, Dst>(s => new Dst { Name = s.Name });
        var source = new TrackedSource();

        var results = await transformer.TransformAsync(source.ReadAsync(), CancellationToken.None).ToListAsync();

        Assert.True(source.Enumerated);
        Assert.Equal("never", Assert.Single(results).Name);
    }



    // A one-record source that records whether anything pulled from it.
    private sealed class TrackedSource
    {
        public bool Enumerated { get; private set; }



        public async IAsyncEnumerable<Src> ReadAsync()
        {
            await Task.CompletedTask;
            Enumerated = true;
            yield return new Src { Name = "never" };
        }
    }
}
