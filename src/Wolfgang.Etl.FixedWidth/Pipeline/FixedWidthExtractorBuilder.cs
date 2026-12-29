using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Runtime.CompilerServices;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Wolfgang.Etl.FixedWidth.Enums;

namespace Wolfgang.Etl.FixedWidth;


/// <summary>
/// Default <see cref="IFixedWidthExtractorBuilder{T}"/> implementation. Records configuration until the
/// first pipeline operator, then materializes a <see cref="FixedWidthExtractor{T}"/> and delegates to a
/// generic <see cref="EtlPipeline"/> built from it. Any resource the builder itself opened (a file
/// reader for a path source, the extractor's internal reader for a stream source) is disposed once the
/// source is drained — on success, failure, or cancellation.
/// </summary>
/// <typeparam name="T">The record type produced by the extractor.</typeparam>
internal sealed class FixedWidthExtractorBuilder<[DynamicallyAccessedMembers(TrimmedMembers.Record)] T> : IFixedWidthExtractorBuilder<T>
    where T : notnull, new()
{
    // Same 64 KB buffer as the FixedWidthExtractor / FixedWidthLoader Stream constructors
    // ("preferred for files"); the StreamReader / StreamWriter path ctors default to a 1 K-char buffer (#594).
    private const int PathBufferSize = 65536;

    private readonly string? _path;
    private readonly Stream? _stream;
    private readonly TextReader? _reader;
    private readonly FixedWidthExtractor<T>? _existing;
    private FixedWidthExtractorOptions<T> _options = new();
    private Touched _touched;

    private Encoding _encoding = System.Text.Encoding.UTF8;
    private IEtlPipeline<T>? _pipeline;



    /// <summary>
    /// Creates the extractor for a reader source. Defaults to the <see cref="TextReader"/> constructor;
    /// tests replace it to make construction fail and check that the builder releases the file it opened.
    /// </summary>
    internal Func<TextReader, FixedWidthExtractorOptions<T>, FixedWidthExtractor<T>> CreateFromReader { get; set; }
        = (reader, options) => new FixedWidthExtractor<T>(reader, options);



    /// <summary>
    /// Creates the extractor for a stream source. Defaults to the <see cref="Stream"/> constructor;
    /// tests replace it to make construction fail and check that the builder releases the file it opened.
    /// </summary>
    internal Func<Stream, FixedWidthExtractorStreamOptions<T>, FixedWidthExtractor<T>> CreateFromStream { get; set; }
        = (stream, options) => new FixedWidthExtractor<T>(stream, options);


    private FixedWidthExtractorBuilder
    (
        string? path,
        Stream? stream,
        TextReader? reader,
        FixedWidthExtractor<T>? existing
    )
    {
        _path = path;
        _stream = stream;
        _reader = reader;
        _existing = existing;
    }



    internal static FixedWidthExtractorBuilder<T> FromPath(string path)
        => new FixedWidthExtractorBuilder<T>(path, stream: null, reader: null, existing: null);


    internal static IFixedWidthExtractorBuilder<T> FromStream(Stream stream)
        => new FixedWidthExtractorBuilder<T>(path: null, stream, reader: null, existing: null);


    internal static IFixedWidthExtractorBuilder<T> FromReader(TextReader reader)
        => new FixedWidthExtractorBuilder<T>(path: null, stream: null, reader, existing: null);


    internal static IFixedWidthExtractorBuilder<T> FromExtractor(FixedWidthExtractor<T> extractor)
        => new FixedWidthExtractorBuilder<T>(path: null, stream: null, reader: null, extractor);


    public IFixedWidthExtractorBuilder<T> Encoding(Encoding encoding)
    {
        if (encoding is null)
        {
            throw new ArgumentNullException(nameof(encoding));
        }

        ThrowIfMaterialized();
        _encoding = encoding;
        return this;
    }



    public IFixedWidthExtractorBuilder<T> HeaderLineCount(int count) => Set(o => o with { HeaderLineCount = count }, Touched.HeaderLineCount);



    public IFixedWidthExtractorBuilder<T> HasHeader(bool hasHeader) => Set(o => o with { HeaderLineCount = hasHeader ? 1 : 0 }, Touched.HeaderLineCount);



    public IFixedWidthExtractorBuilder<T> MalformedLineHandling(MalformedLineHandling handling) => Set(o => o with { MalformedLineHandling = handling }, Touched.MalformedLineHandling);



    public IFixedWidthExtractorBuilder<T> BlankLineHandling(BlankLineHandling handling) => Set(o => o with { BlankLineHandling = handling }, Touched.BlankLineHandling);



    public IFixedWidthExtractorBuilder<T> LineFilter(Func<string, LineAction> filter)
    {
        if (filter is null)
        {
            throw new ArgumentNullException(nameof(filter));
        }

        return Set(o => o with { LineFilter = filter }, Touched.LineFilter);
    }



    public IFixedWidthExtractorBuilder<T> RecordValidator(Func<T, ValidationResult> validator)
    {
        if (validator is null)
        {
            throw new ArgumentNullException(nameof(validator));
        }

        return Set(o => o with { RecordValidator = validator }, Touched.RecordValidator);
    }



    public IFixedWidthExtractorBuilder<T> ValueParser(FixedWidthValueParser parser)
    {
        if (parser is null)
        {
            throw new ArgumentNullException(nameof(parser));
        }

        return Set(o => o with { ValueParser = parser }, Touched.ValueParser);
    }



    public IFixedWidthExtractorBuilder<T> FieldSeparator(char? separator) => Set(o => o with { FieldSeparator = separator }, Touched.FieldSeparator);



    public IFixedWidthExtractorBuilder<T> FieldDelimiter(string? delimiter) => Set(o => o with { FieldDelimiter = delimiter }, Touched.FieldDelimiter);



    public IFixedWidthExtractorBuilder<T> Schema(FixedWidthSchema? schema) => Set(o => o with { Schema = schema }, Touched.Schema);



    public IFixedWidthExtractorBuilder<T> OnError(Action<FixedWidthError>? onError) => Set(o => o with { OnError = onError }, Touched.OnError);



    public IFixedWidthExtractorBuilder<T> TrackByteOffset(bool trackByteOffset) => Set(o => o with { TrackByteOffset = trackByteOffset }, Touched.TrackByteOffset);



    public IFixedWidthExtractorBuilder<T> StartByteOffset(long offset)
    {
        if (offset < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(offset), offset, "StartByteOffset cannot be negative.");
        }

        return Set(o => o with { StartByteOffset = offset }, Touched.StartByteOffset);
    }



    public IEtlPipeline<TOut> Through<TOut>(ITransformAsync<T, TOut> transformer) where TOut : notnull => Pipeline().Through(transformer);



    public IEtlPipeline<TOut> Through<TOut>(ITransformWithCancellationAsync<T, TOut> transformer) where TOut : notnull => Pipeline().Through(transformer);



    public IEtlPipeline<TOut> Through<TOut>(Func<IAsyncEnumerable<T>, IAsyncEnumerable<TOut>> stage) where TOut : notnull => Pipeline().Through(stage);



    public IEtlPipeline<TOut> Through<TOut>(Func<IAsyncEnumerable<T>, CancellationToken, IAsyncEnumerable<TOut>> stage) where TOut : notnull => Pipeline().Through(stage);



    public IEtlPipelineSink To<TProgress>(LoaderBase<T, TProgress> loader) where TProgress : notnull => Pipeline().To(loader);



    public IAsyncEnumerable<T> AsAsyncEnumerable(CancellationToken token = default) => Pipeline().AsAsyncEnumerable(token);



    private IFixedWidthExtractorBuilder<T> Set
    (
        Func<FixedWidthExtractorOptions<T>, FixedWidthExtractorOptions<T>> update,
        Touched member
    )
    {
        ThrowIfMaterialized();
        _options = update(_options);
        _touched |= member;
        return this;
    }



#pragma warning disable CS0618 // The only place the builder writes the deprecated setters: a caller-supplied instance (FromExtractor) is already configured, and a whole record cannot be applied to it without resetting what the caller set, so the members configured through the builder are copied one by one. Goes with the setters (#342). Constructed sources take the record.
    private void ApplyTo(FixedWidthExtractor<T> existing)
    {
        if (_touched.HasFlag(Touched.HeaderLineCount)) { existing.HeaderLineCount = _options.HeaderLineCount; }
        if (_touched.HasFlag(Touched.MalformedLineHandling)) { existing.MalformedLineHandling = _options.MalformedLineHandling; }
        if (_touched.HasFlag(Touched.BlankLineHandling)) { existing.BlankLineHandling = _options.BlankLineHandling; }
        if (_touched.HasFlag(Touched.LineFilter)) { existing.LineFilter = _options.LineFilter; }
        if (_touched.HasFlag(Touched.RecordValidator)) { existing.RecordValidator = _options.RecordValidator; }
        if (_touched.HasFlag(Touched.ValueParser)) { existing.ValueParser = _options.ValueParser; }
        if (_touched.HasFlag(Touched.FieldSeparator)) { existing.FieldSeparator = _options.FieldSeparator; }
        if (_touched.HasFlag(Touched.FieldDelimiter)) { existing.FieldDelimiter = _options.FieldDelimiter; }
        if (_touched.HasFlag(Touched.Schema)) { existing.Schema = _options.Schema; }
        if (_touched.HasFlag(Touched.OnError)) { existing.OnError = _options.OnError; }
        if (_touched.HasFlag(Touched.TrackByteOffset)) { existing.TrackByteOffset = _options.TrackByteOffset; }
        if (_touched.HasFlag(Touched.StartByteOffset)) { existing.StartByteOffset = _options.StartByteOffset; }
    }
#pragma warning restore CS0618



    [Flags]
    private enum Touched
    {
        // ReSharper disable once UnusedMember.Local -- a [Flags] enum declares its zero value (CA1008); it is the default, never named
        None = 0,
        HeaderLineCount = 1 << 0,
        MalformedLineHandling = 1 << 1,
        BlankLineHandling = 1 << 2,
        LineFilter = 1 << 3,
        RecordValidator = 1 << 4,
        ValueParser = 1 << 5,
        FieldSeparator = 1 << 6,
        FieldDelimiter = 1 << 7,
        Schema = 1 << 8,
        OnError = 1 << 9,
        TrackByteOffset = 1 << 10,
        StartByteOffset = 1 << 11,
    }



    private void ThrowIfMaterialized()
    {
        if (_pipeline is not null)
        {
            throw new InvalidOperationException
            (
                "The extractor has already been materialized by a pipeline operator; configuration setters can no longer be applied."
            );
        }
    }



    private IEtlPipeline<T> Pipeline()
    {
        if (_pipeline is null)
        {
            // The extractor (and, for a path source, the file) is created on first enumeration,
            // not here: composing a pipeline that later fails to compose further, or is never run,
            // must not hold a handle on the source.
            _pipeline = EtlPipeline.Create().From(BuildThenDrainAsync());
        }

        return _pipeline;
    }



    private FixedWidthExtractor<T> BuildExtractor(out object?[] ownedResources)
    {
        FixedWidthExtractor<T> extractor;

        if (_existing is not null)
        {
            // Caller-supplied instance — the caller owns its lifetime; dispose nothing.
            extractor = _existing;
            ownedResources = Array.Empty<object?>();
            ApplyTo(extractor);
        }
        else if (_reader is not null)
        {
            // Caller owns the reader; the extractor's Dispose is a no-op. Dispose nothing.
            extractor = CreateFromReader(_reader, _options);
            ownedResources = Array.Empty<object?>();
        }
        else if (_stream is not null)
        {
            // The extractor wraps the caller's stream with leaveOpen:true, so dispose only the
            // extractor (to release its internal reader); the caller retains the stream.
            extractor = CreateFromStream(_stream, new FixedWidthExtractorStreamOptions<T>(_options, _encoding));
            ownedResources = new object?[] { extractor };
        }
        else if (_options.TrackByteOffset || _options.StartByteOffset > 0)
        {
            // Path source with byte offsets: those need the Stream constructor (a reader has no byte
            // position), so open the file as a stream. The extractor leaves it open, so the builder
            // disposes the extractor (its internal reader) and then the file.
            var file = new FileStream(_path!, FileMode.Open, FileAccess.Read, FileShare.Read, PathBufferSize);
            try
            {
                extractor = CreateFromStream(file, new FixedWidthExtractorStreamOptions<T>(_options, _encoding));
            }
            catch
            {
                // The extractor could not be created: release the file the builder just opened.
                file.Dispose();
                throw;
            }
            ownedResources = new object?[] { extractor, file };
        }
        else
        {
            // Path source: the builder owns the reader it opens, so dispose it once drained.
            var reader = new StreamReader(_path!, _encoding, detectEncodingFromByteOrderMarks: true, bufferSize: PathBufferSize);
            try
            {
                extractor = CreateFromReader(reader, _options);
            }
            catch
            {
                // The extractor could not be created: release the file the builder just opened.
                reader.Dispose();
                throw;
            }
            ownedResources = new object?[] { reader };
        }

        return extractor;
    }



    /// <summary>
    /// Builds the extractor on first enumeration, yields every record from it, then disposes the
    /// owned resources in a <see langword="finally"/> block so they are released whether the run
    /// succeeds, throws, or is cancelled. The pipeline's cancellation token is forwarded here by the
    /// generic core.
    /// </summary>
    private async IAsyncEnumerable<T> BuildThenDrainAsync([EnumeratorCancellation] CancellationToken token = default)
    {
        var extractor = BuildExtractor(out var ownedResources);
        try
        {
            await foreach (var item in extractor.ExtractAsync(token).ConfigureAwait(false))
            {
                yield return item;
            }
        }
        finally
        {
            foreach (var resource in ownedResources)
            {
                (resource as IDisposable)?.Dispose();
            }
        }
    }
}
