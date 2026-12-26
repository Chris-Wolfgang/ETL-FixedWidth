using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Text;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

/// <summary>
/// Tests added for gaps the 2026-12-17 thorough review found in the suite: the configured encoding
/// on the pipeline builders and the extractor's <see cref="Stream"/> constructor was never pinned by a
/// case that only passes when the encoding is honoured (#791), and nothing asserted that
/// <see cref="FixedWidthDataReader{TRecord}"/> leaves a caller's stream or reader open (#797).
/// Every encoding case uses BOM-less UTF-16, so BOM detection cannot rescue an ignored setting.
/// </summary>
public sealed class OwnershipAndEncodingRegressionTests : IDisposable
{
    private static readonly Encoding Utf16NoBom = new UnicodeEncoding(bigEndian: false, byteOrderMark: false);

    private readonly string _tempDir;



    public OwnershipAndEncodingRegressionTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "etl-fixedwidth-ownership-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
    }



    public void Dispose()
    {
        Directory.Delete(_tempDir, recursive: true);
    }



    [Fact]
    public async Task The_extractor_builder_reads_a_path_source_in_the_configured_encoding()
    {
        var source = Path.Combine(_tempDir, "utf16.txt");
        File.WriteAllBytes(source, Utf16NoBom.GetBytes(Line("Alice", "Smith", 30) + "\n"));

        var records = new List<PersonRecord>();
        await foreach (var record in EtlPipeline.Create().FixedWidthExtractor<PersonRecord>(source).Encoding(Utf16NoBom).AsAsyncEnumerable())
        {
            records.Add(record);
        }

        Assert.Equal(new PersonRecord { FirstName = "Alice", LastName = "Smith", Age = 30 }, Assert.Single(records));
    }



    [Fact]
    public async Task The_loader_builder_writes_a_path_sink_in_the_configured_encoding()
    {
        var target = Path.Combine(_tempDir, "utf16-out.txt");

        await EtlPipeline
            .Create()
            .From(People())
            .FixedWidthLoader<PersonRecord>(target)
            .Encoding(Utf16NoBom)
            .RunAsync();

        var bytes = File.ReadAllBytes(target);

        Assert.Equal('A', (char)bytes[0]);
        Assert.Equal(0, bytes[1]);
        Assert.StartsWith(Line("Alice", "Smith", 30), Utf16NoBom.GetString(bytes), StringComparison.Ordinal);
    }



    [Fact]
    public async Task The_extractor_Stream_constructor_reads_in_the_encoding_on_its_options()
    {
        var stream = new MemoryStream(Utf16NoBom.GetBytes(Line("Alice", "Smith", 30) + "\n"));
        using var extractor = new FixedWidthExtractor<PersonRecord>
        (
            stream,
            new FixedWidthExtractorStreamOptions<PersonRecord> { Encoding = Utf16NoBom }
        );

        var records = new List<PersonRecord>();
        await foreach (var record in extractor.ExtractAsync())
        {
            records.Add(record);
        }

        Assert.Equal("Alice", Assert.Single(records).FirstName);
    }



    [Fact]
    public void Closing_a_data_reader_built_from_a_Stream_leaves_the_stream_open()
    {
        var stream = new MemoryStream(Encoding.ASCII.GetBytes(Line("Alice", "Smith", 30) + "\n"));
        var reader = new FixedWidthDataReader<PersonRecord>(stream, options: null);

        Assert.True(reader.Read());
        reader.Close();

        Assert.True(stream.CanRead);
    }



    [Fact]
    public void Closing_a_data_reader_built_from_a_Stream_without_reading_leaves_the_stream_open()
    {
        var stream = new MemoryStream(Encoding.ASCII.GetBytes(Line("Alice", "Smith", 30) + "\n"));
        var reader = new FixedWidthDataReader<PersonRecord>(stream, options: null);

        reader.Close();

        Assert.True(stream.CanRead);
    }



    [Fact]
    public void Disposing_a_data_reader_built_from_a_Stream_leaves_the_stream_open()
    {
        var stream = new MemoryStream(Encoding.ASCII.GetBytes(Line("Alice", "Smith", 30) + "\n"));
        var reader = new FixedWidthDataReader<PersonRecord>(stream, options: null);

        Assert.True(reader.Read());
        reader.Dispose();

        Assert.True(stream.CanRead);
    }



    [Fact]
    public void Disposing_a_data_reader_built_from_a_TextReader_leaves_the_TextReader_usable()
    {
        var text = new StringReader(Line("Alice", "Smith", 30) + "\n" + Line("Bob", "Jones", 25) + "\n");
        var reader = new FixedWidthDataReader<PersonRecord>(text);

        Assert.True(reader.Read());
        reader.Dispose();

        Assert.Equal('B', (char)text.Peek());
    }



    private static async IAsyncEnumerable<PersonRecord> People()
    {
        await Task.Yield();
        yield return new PersonRecord { FirstName = "Alice", LastName = "Smith", Age = 30 };
    }



    private static string Line(string first, string last, int age)
        => string.Format(CultureInfo.InvariantCulture, "{0,-10}{1,-10}{2:000}", first, last, age);
}
