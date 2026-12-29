using System;
using System.IO;
using System.Threading.Tasks;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Tests for <see cref="FixedWidthExtractorBuilder{T}"/> releasing the file it opened for a path source
/// when the extractor cannot be created. The extractor constructors cannot fail today, so the tests
/// replace the builder's internal factories with ones that throw.
/// </summary>
public sealed class FixedWidthExtractorBuilderTests : IDisposable
{
    private readonly string _path;
    private object? _opened;



    public FixedWidthExtractorBuilderTests()
    {
        _path = Path.Combine(Path.GetTempPath(), "etl-fixedwidth-builder-" + Guid.NewGuid().ToString("N") + ".txt");
        File.WriteAllText(_path, "Alice");
    }



    public void Dispose()
    {
        File.Delete(_path);
    }



    [Fact]
    public async Task A_path_source_releases_its_reader_when_the_extractor_cannot_be_created()
    {
        var builder = FixedWidthExtractorBuilder<PersonRecord>.FromPath(_path);
        builder.CreateFromReader = (reader, _) => throw Fail(reader);

        await Assert.ThrowsAsync<InvalidOperationException>(() => FirstMoveAsync(builder));

        Assert.Throws<ObjectDisposedException>(() => ((TextReader)_opened!).Peek());
    }



    [Fact]
    public async Task A_byte_offset_path_source_releases_its_file_when_the_extractor_cannot_be_created()
    {
        var builder = FixedWidthExtractorBuilder<PersonRecord>.FromPath(_path);
        builder.TrackByteOffset(trackByteOffset: true);
        builder.CreateFromStream = (stream, _) => throw Fail(stream);

        await Assert.ThrowsAsync<InvalidOperationException>(() => FirstMoveAsync(builder));

        Assert.False(((Stream)_opened!).CanRead);
    }



    // Records what the builder opened and returns the exception the factory throws. Expression-bodied
    // factories keep every line of this class reachable for the coverage gate.
    private InvalidOperationException Fail(object opened)
    {
        _opened = opened;
        return new InvalidOperationException("Extractor creation failed.");
    }



    // The builder creates the extractor on the first MoveNextAsync, which is where the factory throws.
    private static Task FirstMoveAsync(FixedWidthExtractorBuilder<PersonRecord> builder)
        => builder
            .AsAsyncEnumerable()
            .GetAsyncEnumerator()
            .MoveNextAsync()
            .AsTask();
}
