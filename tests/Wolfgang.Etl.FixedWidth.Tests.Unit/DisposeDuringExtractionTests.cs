// .NET Core only: see the class summary.
#if NETCOREAPP
using System;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Text;
using System.Threading.Tasks;
using Wolfgang.Etl.FixedWidth.Attributes;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Disposing an extractor built over a <see cref="Stream"/> while it is being enumerated releases the
/// reader it created, so the next read fails instead of returning more records. .NET Core only: on
/// .NET Framework a <see cref="StreamReader"/> opened with <c>leaveOpen: true</c> ignores
/// <see cref="StreamReader.Dispose()"/> and keeps reading, so there is nothing to observe there.
/// </summary>
public sealed class DisposeDuringExtractionTests
{
    [ExcludeFromCodeCoverage]
    private sealed record Row
    {
        [FixedWidthField(0, 5)]
        public string Name { get; set; } = string.Empty;
    }



    private static MemoryStream ThreeRows() => new(Encoding.UTF8.GetBytes("Alice\nBob  \nCarol\n"));



    [Fact]
    public async Task Disposing_a_stream_extractor_mid_run_makes_the_next_read_fail()
    {
        var extractor = new FixedWidthExtractor<Row>(ThreeRows(), new FixedWidthExtractorStreamOptions<Row> { Encoding = Encoding.UTF8 });
        var rows = extractor.ExtractAsync().GetAsyncEnumerator();
        Assert.True(await rows.MoveNextAsync());

        extractor.Dispose();

        await Assert.ThrowsAsync<ObjectDisposedException>(() => rows.MoveNextAsync().AsTask());
    }



    [Fact]
    public async Task Disposing_a_stream_multi_record_extractor_mid_run_makes_the_next_read_fail()
    {
        var extractor = new FixedWidthMultiRecordExtractor(ThreeRows(), options: null)
            .When(_ => true, typeof(Row));
        var rows = extractor.ExtractAsync().GetAsyncEnumerator();
        Assert.True(await rows.MoveNextAsync());

        extractor.Dispose();

        await Assert.ThrowsAsync<ObjectDisposedException>(() => rows.MoveNextAsync().AsTask());
    }
}
#endif
