using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Xunit;

namespace Wolfgang.Etl.FixedWidth.Tests.Unit;

// ------------------------------------------------------------------
// Extractor — Stream constructor
// ------------------------------------------------------------------

public class FixedWidthExtractorStreamCtorTests
{
    private static readonly string PersonLine = "John      Smith     042";



    private static MemoryStream ToStream(string content)
    {
        return new MemoryStream(Encoding.UTF8.GetBytes(content));
    }



    [Fact]
    public void Constructor_when_stream_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => new FixedWidthExtractor<PersonRecord>((Stream)null!)
        );
    }



    [Fact]
    public async Task Constructor_TextReader_Logger_when_logger_is_null_uses_NullLogger()
    {
        // logger is now an optional trailing parameter: null means "no logging"
        // (NullLogger.Instance) rather than an argument error.
        using var sut = new FixedWidthExtractor<PersonRecord>
        (
            new StringReader(PersonLine),
            logger: null
        );

        // Run it: the stage logs as it works, so a stored null logger would throw here.
        var results = await sut.ExtractAsync().ToListAsync();

        Assert.Equal("John", Assert.Single(results).FirstName);
    }



    [Fact]
    public void Constructor_Stream_named_options_and_logger_nulls_is_unambiguous()
    {
        // Regression guard. An earlier shape had (Stream, ILogger, Encoding?) coexisting with a
        // second Stream overload; `<second arg>: null, logger: null` matched BOTH exactly, so
        // neither won and it did not compile (CS0121). Today only one Stream overload has an
        // `options` parameter; the two [Obsolete] Stream overloads take a required Encoding instead.
        // If this stops compiling, a competing overload has been reintroduced.
        using var stream = ToStream(PersonLine);

        var sut = new FixedWidthExtractor<PersonRecord>
        (
            stream,
            options: null,
            logger: null
        );

        Assert.NotNull(sut);
    }



    [Fact]
    public async Task Constructor_Stream_Options_Logger_when_logger_is_null_uses_NullLogger()
    {
        using var stream = ToStream(PersonLine);

        // Unambiguous because this is the only Stream overload whose second parameter takes an
        // options record; the two [Obsolete] Stream overloads take a required Encoding instead.
        using var sut = new FixedWidthExtractor<PersonRecord>
        (
            stream,
            new FixedWidthExtractorStreamOptions<PersonRecord> { Encoding = Encoding.UTF8 },
            logger: null
        );

        // Run it: the stage logs as it works, so a stored null logger would throw here.
        var results = await sut.ExtractAsync().ToListAsync();

        Assert.Equal("John", Assert.Single(results).FirstName);
    }



    [Fact]
    public async Task ExtractAsync_from_Stream_yields_records()
    {
        using var stream = ToStream(PersonLine + "\n" + PersonLine);
        using var extractor = new FixedWidthExtractor<PersonRecord>(stream);

        var results = await extractor.ExtractAsync().ToListAsync();

        Assert.Equal(2, results.Count);
        Assert.Equal("John", results[0].FirstName);
    }



    [Fact]
    public void Dispose_leaves_the_caller_stream_open()
    {
        var stream = ToStream(PersonLine);
        var extractor = new FixedWidthExtractor<PersonRecord>(stream);

        extractor.Dispose();

        // The internal StreamReader is created with leaveOpen: true, so disposing the
        // extractor leaves the caller's Stream open. (Whether the internal reader itself
        // was disposed is not observable through the public surface on every TFM.)
        Assert.True(stream.CanRead);
    }



    [Fact]
    public void Dispose_when_constructed_from_TextReader_does_not_dispose_reader()
    {
        var reader = new StringReader(PersonLine);
        var extractor = new FixedWidthExtractor<PersonRecord>(reader);

        extractor.Dispose();

        // The caller-owned reader should still be usable.
        var line = reader.ReadLine();
        Assert.Equal(PersonLine, line);
    }



    [Fact]
    public void Dispose_when_called_more_than_once_does_not_throw()
    {
        using var stream = ToStream(PersonLine);
        var extractor = new FixedWidthExtractor<PersonRecord>(stream);

        extractor.Dispose();
        var second = Record.Exception(() => extractor.Dispose());

        Assert.Null(second);
    }
}



// ------------------------------------------------------------------
// Loader — Stream constructor
// ------------------------------------------------------------------

public class FixedWidthLoaderStreamCtorTests
{
    [Fact]
    public void Constructor_when_stream_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => new FixedWidthLoader<PersonRecord>((Stream)null!)
        );
    }



    [Fact]
    public async Task Constructor_TextWriter_Logger_when_logger_is_null_uses_NullLogger()
    {
        // logger is now an optional trailing parameter: null means "no logging"
        // (NullLogger.Instance) rather than an argument error.
        using var writer = new StringWriter();
        using var sut = new FixedWidthLoader<PersonRecord>
        (
            writer,
            logger: null
        );

        // Run it: the stage logs as it works, so a stored null logger would throw here.
        await sut.LoadAsync
        (
            new[]
            {
                new PersonRecord { FirstName = "John", LastName = "Smith", Age = 42 },
            }.ToAsyncEnumerable()
        );

        Assert.StartsWith("John      Smith     042", writer.ToString(), StringComparison.Ordinal);
    }



    [Fact]
    public async Task Constructor_Stream_Options_Logger_when_logger_is_null_uses_NullLogger()
    {
        using var stream = new MemoryStream();

        // Unambiguous because this is the only Stream overload whose second parameter takes an
        // options record; the two [Obsolete] Stream overloads take a required Encoding instead.
        using var sut = new FixedWidthLoader<PersonRecord>
        (
            stream,
            new FixedWidthLoaderStreamOptions { Encoding = new UTF8Encoding(false) },
            logger: null
        );

        // Run it: the stage logs as it works, so a stored null logger would throw here.
        await sut.LoadAsync
        (
            new[]
            {
                new PersonRecord { FirstName = "John", LastName = "Smith", Age = 42 },
            }.ToAsyncEnumerable()
        );

        Assert.StartsWith("John      Smith     042", Encoding.UTF8.GetString(stream.ToArray()), StringComparison.Ordinal);
    }



    [Fact]
    public async Task LoadAsync_to_Stream_writes_records()
    {
        using var stream = new MemoryStream();
        using var loader = new FixedWidthLoader<PersonRecord>(stream);

        await loader.LoadAsync
        (
            new[]
            {
                new PersonRecord { FirstName = "John", LastName = "Smith", Age = 42 },
            }.ToAsyncEnumerable()
        );

        // Data should be in the stream after LoadAsync flushes.
        Assert.True(stream.Length > 0);
    }



    [Fact]
    public async Task LoadAsync_flushes_owned_StreamWriter_at_completion()
    {
        using var stream = new MemoryStream();
        var loader = new FixedWidthLoader<PersonRecord>(stream);

        await loader.LoadAsync
        (
            new[]
            {
                new PersonRecord { FirstName = "John", LastName = "Smith", Age = 42 },
            }.ToAsyncEnumerable()
        );

        // Verify content is flushed to the stream without needing manual flush.
        stream.Position = 0;
        using var reader = new StreamReader(stream, encoding: System.Text.Encoding.UTF8, detectEncodingFromByteOrderMarks: true, bufferSize: 1024, leaveOpen: true);
        var content = await reader.ReadToEndAsync();
        Assert.Contains("John", content, StringComparison.Ordinal);

        loader.Dispose();
    }



    [Fact]
    public void Dispose_leaves_the_caller_stream_open()
    {
        var stream = new MemoryStream();
        var loader = new FixedWidthLoader<PersonRecord>(stream);

        loader.Dispose();

        // The internal StreamWriter is created with leaveOpen: true, so disposing the
        // loader leaves the caller's Stream open. (Whether the internal writer itself
        // was disposed is not observable through the public surface on every TFM.)
        Assert.True(stream.CanWrite);
    }



    [Fact]
    public void Dispose_when_constructed_from_TextWriter_does_not_dispose_writer()
    {
        var writer = new StringWriter();
        var loader = new FixedWidthLoader<PersonRecord>(writer);

        loader.Dispose();

        // The caller-owned writer should still be usable.
        writer.Write("test");
        Assert.Contains("test", writer.ToString(), StringComparison.Ordinal);
    }



    [Fact]
    public void Dispose_when_called_more_than_once_does_not_throw()
    {
        using var stream = new MemoryStream();
        var loader = new FixedWidthLoader<PersonRecord>(stream);

        loader.Dispose();
        loader.Dispose();
    }
}
