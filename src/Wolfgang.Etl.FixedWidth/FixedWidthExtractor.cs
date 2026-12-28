using System;
using System.ComponentModel;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Runtime.CompilerServices;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Wolfgang.Etl.FixedWidth.Parsing;

namespace Wolfgang.Etl.FixedWidth;

/// <summary>
/// Reads a fixed-width text file and yields records of type <typeparamref name="TRecord"/>
/// as an asynchronous stream.
/// </summary>
/// <typeparam name="TRecord">
/// The POCO type representing a single record. Properties decorated with
/// <see cref="Attributes.FixedWidthFieldAttribute"/> are populated from each line.
/// The type must have a public parameterless constructor.
/// </typeparam>
/// <remarks>
/// <para>
/// Two construction modes are supported, each with different ownership semantics:
/// </para>
/// <list type="bullet">
///   <item><b>TextReader constructor</b> — the caller owns the <see cref="TextReader"/>
///   lifetime. The extractor does not dispose it. Calling <see cref="System.IDisposable.Dispose"/> is
///   optional and has no effect.</item>
///   <item><b>Stream constructor</b> — the extractor creates an internal
///   <see cref="StreamReader"/> with a 64 KB buffer for improved throughput on large files.
///   The caller retains ownership of the <see cref="Stream"/> (it is not closed), but
///   <see cref="System.IDisposable.Dispose"/> must be called to release the internal reader.</item>
/// </list>
/// </remarks>
/// <example>
/// <code>
/// // Stream-based (preferred for files — 64 KB buffer reduces syscall overhead):
/// await using var stream = File.OpenRead("data.txt");
/// using var extractor = new FixedWidthExtractor&lt;CustomerRecord&gt;(stream);
///
/// // TextReader-based (caller owns the reader):
/// var extractor = new FixedWidthExtractor&lt;CustomerRecord&gt;(reader);
/// </code>
/// </example>
public class FixedWidthExtractor<[DynamicallyAccessedMembers(TrimmedMembers.Record)] TRecord> : ExtractorBase<TRecord, FixedWidthReport>
    where TRecord : notnull, new()
{
    // ------------------------------------------------------------------
    // Fields
    // ------------------------------------------------------------------

    /// <summary>
    /// Default buffer size used when constructing a <see cref="StreamReader"/>
    /// from a <see cref="Stream"/>. 64 KB reduces syscall frequency compared
    /// to the <see cref="StreamReader"/> default of 1 KB.
    /// </summary>
    private const int DefaultBufferSize = 65536;

    private readonly TextReader _reader;
    private readonly bool _ownsReader;
    private readonly ILogger _logger;
    // _currentLineNumber is read by CreateProgressReport on a Timer threadpool thread
    // and written by ExtractWorkerAsync on the async continuation thread.
    // Interlocked.Read/Increment ensures atomicity on all targets including 32-bit net462.
    private long _currentLineNumber;
    private int _currentRejectedItemCount;
    private int _currentFilteredLineCount;

    // Byte-offset checkpoint/resume (#31). Non-null only for the Stream constructors — a
    // caller-owned TextReader has no addressable byte stream. Tracking is opt-in (see
    // TrackByteOffset) because wrapping the reader changes the read path.
    private readonly Stream? _offsetStream;
    private readonly Encoding? _offsetEncoding;
    private long _currentByteOffset;
    private long _startByteOffset;
    private IDisposable? _resumeReader;   // the StreamReader re-created after a resume seek, disposed with this instance



    // ------------------------------------------------------------------
    // Constructor
    // ------------------------------------------------------------------


    /// <summary>
    /// Initializes a new <see cref="FixedWidthExtractor{TRecord}"/> that reads
    /// from the specified <see cref="TextReader"/> with diagnostic logging.
    /// </summary>
    /// <param name="reader">
    /// The <see cref="TextReader"/> to read fixed-width records from.
    /// </param>
    /// <param name="logger">
    /// An optional logger for diagnostic output. Pass <see langword="null"/> (the default) to disable logging.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="reader"/> is null.
    /// </exception>
    public FixedWidthExtractor
    (
        TextReader reader,
        ILogger<FixedWidthExtractor<TRecord>>? logger = null
    )
        : this
        (
            reader: reader ?? throw new ArgumentNullException(nameof(reader)),
            stream: null,
            options: null,
            encoding: null,
            logger: logger
        )
    {
    }



    /// <summary>
    /// Initializes a new instance that reads from <paramref name="reader"/> with the given configuration.
    /// </summary>
    /// <param name="reader">The reader supplying the fixed-width lines. The caller owns it.</param>
    /// <param name="options">The parsing configuration. <see langword="null"/> (the default) keeps every default. The reader has already decoded its bytes, so this is the base record without an <c>Encoding</c>.</param>
    /// <param name="logger">An optional logger.</param>
    /// <exception cref="ArgumentNullException"><paramref name="reader"/> is <see langword="null"/>.</exception>
    [SuppressMessage("ApiDesign", "RS0026:Do not add multiple public overloads with optional parameters", Justification = "Shipped shape: the Stream overload keeps its optional options/logger for source compatibility until the constructor set is settled in the removal wave (#373 / #343, not before 2027-01-15).")]
    public FixedWidthExtractor
    (
        TextReader reader,
        FixedWidthExtractorOptions<TRecord>? options = null,
        ILogger<FixedWidthExtractor<TRecord>>? logger = null
    )
        : this(reader: reader ?? throw new ArgumentNullException(nameof(reader)), stream: null,
               options: options, encoding: null, logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthExtractor{TRecord}"/> from a <see cref="Stream"/> decoded with the
    /// supplied <see cref="Encoding"/>.
    /// </summary>
    /// <param name="stream">The stream to use.</param>
    /// <param name="encoding">
    /// The encoding to decode with, or <see langword="null"/> for the documented default.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is <see langword="null"/>.</exception>
    [Obsolete("Use the constructor that takes FixedWidthExtractorStreamOptions. This overload will be removed in a future release.")]
    public FixedWidthExtractor(Stream stream, Encoding encoding)
        : this(stream, options: ToOptions(encoding), logger: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthExtractor{TRecord}"/> from a <see cref="Stream"/> decoded with the
    /// supplied <see cref="Encoding"/>, with diagnostic logging.
    /// </summary>
    /// <param name="stream">The stream to use.</param>
    /// <param name="logger">The logger to use for diagnostic output.</param>
    /// <param name="encoding">
    /// The encoding to decode with, or <see langword="null"/> for the documented default.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is <see langword="null"/>.</exception>
    [Obsolete("Use the constructor that takes FixedWidthExtractorStreamOptions. This overload will be removed in a future release.")]
    public FixedWidthExtractor(Stream stream, ILogger<FixedWidthExtractor<TRecord>> logger, Encoding encoding)
        : this(stream, options: ToOptions(encoding), logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthExtractor{TRecord}"/> over the specified
    /// <see cref="Stream"/>, with the logger as the trailing optional parameter.
    /// </summary>
    /// <param name="stream">The <see cref="Stream"/> to use.</param>
    /// <param name="options">
    /// Options that control behaviour, including the <see cref="FixedWidthExtractorStreamOptions{TRecord}.Encoding"/>
    /// to use. When <c>null</c>, the documented defaults apply.
    /// </param>
    /// <param name="logger">
    /// An optional logger for diagnostic output. When <c>null</c> — or omitted —
    /// <see cref="NullLogger.Instance"/> is used and logging is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is null.</exception>
    public FixedWidthExtractor
    (
        Stream stream,
        FixedWidthExtractorStreamOptions<TRecord>? options = null,
        ILogger<FixedWidthExtractor<TRecord>>? logger = null
    )
        : this
        (
            reader: null,
            stream: stream ?? throw new ArgumentNullException(nameof(stream)),
            options: options,
            encoding: options?.Encoding,
            logger: logger
        )
    {
    }



    // The single initialization path. Every public constructor delegates here,
    // so there is exactly one place that assigns the shared fields. The two input shapes
    // cannot chain to one another, which is why this takes the private-core form rather than
    // one constructor chaining into another. Exactly one of reader / stream is non-null:
    // each boundary constructor null-checks its own source before delegating, so the
    // ArgumentNullException names the parameter the caller actually passed.
    private FixedWidthExtractor
    (
        TextReader? reader,
        Stream? stream,
        FixedWidthExtractorOptions<TRecord>? options,
        Encoding? encoding,
        ILogger<FixedWidthExtractor<TRecord>>? logger
    )
        : base(options)
    {
        // Defensive invariant guard. Every caller-facing constructor null-checks its own source
        // before delegating here, so this cannot fire today — it exists so that a constructor added
        // later which forgets that check fails loudly at construction instead of NullReferencing
        // somewhere downstream. It deliberately does NOT throw ArgumentNullException: neither
        // parameter name would be the one the caller actually passed, which is the exact defect
        // this class of guard is here to prevent.
        if (reader is null && stream is null)
        {
            throw new InvalidOperationException
            (
                "Exactly one of reader or stream must be supplied."
            );
        }

        if (stream is not null)
        {
            var resolvedEncoding = encoding ?? Encoding.UTF8;
            _reader = CreateBufferedReader(stream, resolvedEncoding);
            _ownsReader = true;
            _offsetStream = stream;
            _offsetEncoding = resolvedEncoding;
        }
        else
        {
            _reader = reader!;
        }

        _logger = logger ?? (ILogger)NullLogger.Instance;

        ApplyOptions(options);
    }



    /// <summary>
    /// Binary-compatibility overload for 0.10.x callers. Equivalent to the constructor above with
    /// no logger.
    /// </summary>
    /// <param name="reader">The source to use.</param>
    /// <remarks>
    /// 0.10.1 declared this as a separate constructor, so compiled assemblies reference
    /// <c>.ctor(TextReader)</c> directly and would fail with <see cref="MissingMethodException"/>
    /// without it. It is deliberately <b>not</b> <c>[Obsolete]</c>: unlike the other compatibility
    /// overloads in this release, the call it serves — <c>new FixedWidthExtractor(reader)</c> — is still
    /// correct, idiomatic code with nothing to migrate to, so warning on it would be noise. It is
    /// hidden from IntelliSense instead, which is the usual treatment for an overload that exists
    /// only to keep old binaries loading.
    /// </remarks>
    [EditorBrowsable(EditorBrowsableState.Never)]
    public FixedWidthExtractor(TextReader reader)
        : this(reader, logger: null)
    {
    }


    // The removed constructors took a loose Encoding. Callers reaching them through the obsolete
    // overloads above could legitimately pass null, which meant "use the default" - so null must
    // map to no options rather than to an options record carrying a null Encoding.
    private static FixedWidthExtractorStreamOptions<TRecord>? ToOptions(Encoding? encoding)
        => encoding is null ? null : new FixedWidthExtractorStreamOptions<TRecord> { Encoding = encoding };





    /// <summary>
    /// Copies every setting from <paramref name="options"/> onto the extractor. Called once, at the end of
    /// construction; a <see langword="null"/> record keeps the documented defaults.
    /// </summary>
    private void ApplyOptions(FixedWidthExtractorOptions<TRecord>? options)
    {
        if (options is null)
        {
            return;
        }

        _malformedLineHandling = options.MalformedLineHandling;
        _blankLineHandling = options.BlankLineHandling;
        _lineFilter = options.LineFilter;
        _recordValidator = options.RecordValidator;
        _onError = options.OnError;
        _valueParser = options.ValueParser;
        _headerLineCount = options.HeaderLineCount;
        _fieldSeparator = options.FieldSeparator;
        _fieldDelimiter = options.FieldDelimiter;
        _schema = options.Schema;
        _trackByteOffset = options.TrackByteOffset;
        _startByteOffset = options.StartByteOffset;
    }



    /// <summary>
    /// Creates the internal <see cref="StreamReader"/> shared by the
    /// <see cref="Stream"/>-based constructors: the requested encoding (or
    /// <see cref="Encoding.UTF8"/>), BOM detection, a 64 KB buffer, and
    /// <c>leaveOpen: true</c> so the caller retains stream ownership.
    /// </summary>
    /// <remarks><paramref name="stream"/> is non-null: every caller has already checked it.</remarks>
    private static StreamReader CreateBufferedReader(Stream stream, Encoding? encoding)
    {
        return new StreamReader
        (
            stream,
            encoding: encoding ?? Encoding.UTF8,
            detectEncodingFromByteOrderMarks: true,
            bufferSize: DefaultBufferSize,
            leaveOpen: true
        );
    }



    // ------------------------------------------------------------------
    // Properties
    // ------------------------------------------------------------------

    private MalformedLineHandling _malformedLineHandling = MalformedLineHandling.ThrowException;

    /// <summary>
    /// Specifies what happens when a line is encountered that is too short or whose
    /// field values cannot be converted to the target property type.
    /// </summary>
    /// <remarks>
    /// Defaults to <see cref="MalformedLineHandling.ThrowException"/>.
    /// When set to <see cref="MalformedLineHandling.Skip"/>, the line is skipped and
    /// <c>CurrentRejectedItemCount</c> is incremented.
    /// When set to <see cref="MalformedLineHandling.ReturnDefault"/>, a default instance
    /// of <typeparamref name="TRecord"/> is yielded for the offending line.
    /// </remarks>
    public MalformedLineHandling MalformedLineHandling { get => _malformedLineHandling; [Obsolete("Configure MalformedLineHandling through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _malformedLineHandling = value; }



    private BlankLineHandling _blankLineHandling = BlankLineHandling.ThrowException;

    /// <summary>
    /// Specifies what happens when a truly blank line (zero length) is encountered
    /// in the file. Evaluated before the skip budget and <see cref="ExtractorBase{TRecord,FixedWidthReport}.MaximumItemCount"/>.
    /// </summary>
    /// <remarks>
    /// <list type="bullet">
    ///   <item><see cref="BlankLineHandling.ThrowException"/> (default) — always throws
    ///   a <see cref="Exceptions.LineTooShortException"/> regardless of position.</item>
    ///   <item><see cref="BlankLineHandling.Skip"/> — the line is invisible to all counting
    ///   logic. Does not count toward <see cref="ExtractorBase{TRecord,FixedWidthReport}.SkipItemCount"/>
    ///   or <see cref="ExtractorBase{TRecord,FixedWidthReport}.MaximumItemCount"/>.</item>
    ///   <item><see cref="BlankLineHandling.ReturnDefault"/> — a default
    ///   <typeparamref name="TRecord"/> instance is yielded. Counts toward the skip budget
    ///   if within <see cref="ExtractorBase{TRecord,FixedWidthReport}.SkipItemCount"/>, otherwise
    ///   counts toward <see cref="ExtractorBase{TRecord,FixedWidthReport}.MaximumItemCount"/>.</item>
    /// </list>
    /// <para>
    /// Note: a line consisting entirely of spaces is not blank — it is a valid data line
    /// that will parse to a record with all whitespace-trimmed (empty/default) fields.
    /// </para>
    /// <para>
    /// <see cref="LineFilter"/> is not invoked for blank lines.
    /// </para>
    /// </remarks>
    public BlankLineHandling BlankLineHandling { get => _blankLineHandling; [Obsolete("Configure BlankLineHandling through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _blankLineHandling = value; }



    private Func<string, LineAction> _lineFilter = _ => LineAction.Process;



    /// <summary>
    /// A delegate invoked for every data line (after header and separator lines have been
    /// skipped) before any parsing occurs. Return <see cref="LineAction.Process"/> to parse
    /// the line normally, <see cref="LineAction.Skip"/> to skip it, or
    /// <see cref="LineAction.Stop"/> to end the stream immediately without parsing the line.
    /// </summary>
    /// <remarks>
    /// Evaluated after <see cref="BlankLineHandling"/> — blank lines never reach the filter.
    /// Evaluated before the skip budget and <see cref="ExtractorBase{TRecord,FixedWidthReport}.MaximumItemCount"/>.
    /// Both <see cref="LineAction.Skip"/> and <see cref="LineAction.Stop"/> are invisible
    /// to all counting logic — they do not affect <see cref="ExtractorBase{TRecord,FixedWidthReport}.SkipItemCount"/>,
    /// <see cref="ExtractorBase{TRecord,FixedWidthReport}.MaximumItemCount"/>, or
    /// <c>CurrentSkippedItemCount</c>.
    /// Defaults to a function that always returns <see cref="LineAction.Process"/>.
    /// </remarks>
    /// <example>
    /// <code>
    /// // Footer string — stop when a known marker line is reached
    /// new FixedWidthExtractorOptions&lt;TRecord&gt; { LineFilter = line => line == "END" ? LineAction.Stop : LineAction.Process }
    ///
    /// // Trailing separator — stop when a line consists entirely of dashes
    /// new FixedWidthExtractorOptions&lt;TRecord&gt; { LineFilter = line => line.All(c => c == '-') ? LineAction.Stop : LineAction.Process }
    ///
    /// // EOF marker — stop when a line starts with a sentinel prefix
    /// new FixedWidthExtractorOptions&lt;TRecord&gt; { LineFilter = line => line.StartsWith("$$") ? LineAction.Stop : LineAction.Process }
    ///
    /// // Comment lines — skip lines that begin with '#'
    /// new FixedWidthExtractorOptions&lt;TRecord&gt; { LineFilter = line => line.StartsWith("#") ? LineAction.Skip : LineAction.Process }
    ///
    /// // Blank line as terminator — stop at the first empty line
    /// new FixedWidthExtractorOptions&lt;TRecord&gt; { LineFilter = line => string.IsNullOrWhiteSpace(line) ? LineAction.Stop : LineAction.Process }
    /// </code>
    /// </example>
    public Func<string, LineAction> LineFilter { get => _lineFilter; [Obsolete("Configure LineFilter through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _lineFilter = value; }



    private Func<TRecord, ValidationResult>? _recordValidator;

    /// <summary>
    /// An optional callback invoked for each fully parsed record, after
    /// <see cref="ValueParser"/> and field assignment but before the record is
    /// yielded. Return <see cref="ValidationResult.Accept"/> to yield it,
    /// <see cref="ValidationResult.Skip"/> to drop it (increments
    /// <c>CurrentRejectedItemCount</c>), or <see cref="ValidationResult.Stop"/> to
    /// end extraction. <see langword="null"/> (the default) applies no validation.
    /// </summary>
    /// <example>
    /// <code>
    /// // Supplied through FixedWidthExtractorOptions&lt;TRecord&gt;, passed to the constructor:
    /// RecordValidator = record =>
    ///     record.Balance &lt; 0
    ///         ? ValidationResult.Skip("Negative balance")
    ///         : ValidationResult.Accept(),
    /// </code>
    /// </example>
    public Func<TRecord, ValidationResult>? RecordValidator { get => _recordValidator; [Obsolete("Configure RecordValidator through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _recordValidator = value; }



    private Action<FixedWidthError>? _onError;

    /// <summary>
    /// An optional dead-letter sink invoked once for each record that fails to parse (#29). The
    /// failed line is reported as a <see cref="FixedWidthError"/> — its 1-based source line number, raw
    /// content, and exception — so the caller can log it, push it to a dead-letter queue, or collect it for
    /// post-run inspection. Set <see cref="MalformedLineHandling"/> to
    /// <see cref="Enums.MalformedLineHandling.Skip"/> to capture-and-continue; with the default
    /// <see cref="Enums.MalformedLineHandling.ThrowException"/> the failure is still reported here
    /// before the exception is re-thrown. Business rejects from <see cref="RecordValidator"/> are
    /// <b>not</b> reported here — they are not parse errors.
    /// </summary>
    /// <example>
    /// <code>
    /// var errors = new List&lt;FixedWidthError&gt;();
    /// var extractor = new FixedWidthExtractor&lt;Record&gt;(reader, new FixedWidthExtractorOptions&lt;Record&gt;
    /// {
    ///     MalformedLineHandling = MalformedLineHandling.Skip,
    ///     OnError = errors.Add,
    /// });
    /// await foreach (var ok in extractor.ExtractAsync(token)) { /* only good records */ }
    /// // errors now holds the dead letters
    /// </code>
    /// </example>
    public Action<FixedWidthError>? OnError { get => _onError; [Obsolete("Configure OnError through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _onError = value; }



    private FixedWidthValueParser _valueParser = FixedWidthConverter.DefaultParser;

    /// <summary>
    /// A delegate that converts a raw string read from the file into the target property
    /// type. The <see cref="FieldContext"/> provides the property type, format string, and
    /// other field metadata needed to perform the conversion.
    /// Defaults to <see cref="FixedWidthConverter.DefaultParser"/>.
    /// Mirrors <see cref="FixedWidthLoader{TRecord}.ValueConverter"/>.
    /// </summary>
    /// <remarks>
    /// The delegate must return a value that is assignable to the property's CLR type.
    /// Returning an incompatible type will cause an <see cref="InvalidCastException"/>
    /// when the framework attempts to set the property value.
    /// </remarks>
    /// <exception cref="Exceptions.FieldConversionException">
    /// The default <see cref="FixedWidthConverter.DefaultParser"/> wraps any parse
    /// failure in a <see cref="Exceptions.FieldConversionException"/>. Custom parsers
    /// should do the same so that <see cref="MalformedLineHandling"/> can handle them
    /// uniformly.
    /// </exception>
    /// <example>
    /// <code>
    /// // Treat "Y"/"N" as bool, fall back to DefaultParser for everything else:
    /// new FixedWidthExtractorOptions&lt;TRecord&gt;
    /// {
    ///     ValueParser = (text, ctx) =>
    ///         ctx.PropertyType == typeof(bool)
    ///             ? (object)(text.Span.SequenceEqual("Y".AsSpan()))
    ///             : FixedWidthConverter.DefaultParser(text, ctx),
    /// }
    ///
    /// // Parse a custom date format for a specific field:
    /// new FixedWidthExtractorOptions&lt;TRecord&gt;
    /// {
    ///     ValueParser = (text, ctx) =>
    ///         ctx.PropertyName == "BirthDate"
    ///             ? DateTime.ParseExact(text.ToString(), "dd/MM/yyyy", CultureInfo.InvariantCulture)
    ///             : FixedWidthConverter.DefaultParser(text, ctx),
    /// }
    /// </code>
    /// </example>
    public FixedWidthValueParser ValueParser { get => _valueParser; [Obsolete("Configure ValueParser through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _valueParser = value; }



    private int _headerLineCount;

    /// <summary>
    /// The number of header lines to skip at the beginning of the file before
    /// extracting records. Defaults to 0.
    /// For the common single-header case, use <see cref="HasHeader"/> instead.
    /// </summary>
    /// <remarks>
    /// Lines 1 through <see cref="HeaderLineCount"/> are skipped entirely without
    /// parsing. If <see cref="FieldSeparator"/> is also set, the line immediately
    /// after the last header line is additionally skipped as a separator line.
    /// </remarks>
    /// <example>
    /// <code>
    /// // File has two header lines followed by data:
    /// // Supplied through FixedWidthExtractorOptions&lt;TRecord&gt;, passed to the constructor:
    /// HeaderLineCount = 2,
    ///
    /// // Equivalent shorthand for the common single-header case:
    /// HeaderLineCount = 1,
    /// </code>
    /// </example>
    public int HeaderLineCount { get => _headerLineCount; [Obsolete("Configure HeaderLineCount through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _headerLineCount = value; }



    /// <summary>
    /// Convenience property — when set to <see langword="true"/>, sets
    /// <see cref="HeaderLineCount"/> to 1. When set to <see langword="false"/>,
    /// sets <see cref="HeaderLineCount"/> to 0.
    /// Returns <see langword="true"/> if <see cref="HeaderLineCount"/> is greater than zero.
    /// Mirrors <see cref="FixedWidthLoader{TRecord}.WriteHeader"/>.
    /// </summary>
    /// <example>
    /// <code>
    /// // Skip one header line before reading records:
    /// // Supplied through FixedWidthExtractorOptions&lt;TRecord&gt;, passed to the constructor:
    /// HeaderLineCount = 1,
    ///
    /// // Skip one header line and one separator line:
    /// HeaderLineCount    = 1,
    /// FieldSeparator = '-',
    /// </code>
    /// </example>
    public bool HasHeader
    {
        get => HeaderLineCount > 0;
        [Obsolete("Configure HeaderLineCount through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release. HasHeader is a projection of HeaderLineCount.")]
        set => HeaderLineCount = value
            ? 1
            : 0;
    }



    private char? _fieldSeparator;

    /// <summary>
    /// When non-null, the line immediately following the last header line is treated
    /// as a separator and skipped. Has no effect if <see cref="HeaderLineCount"/> is 0.
    /// The value of the character is not used for parsing — only its presence matters.
    /// Set to <see langword="null"/> (default) for no separator.
    /// Mirrors <see cref="FixedWidthLoader{TRecord}.FieldSeparator"/>.
    /// </summary>
    /// <example>
    /// <code>
    /// // Supplied through FixedWidthExtractorOptions&lt;TRecord&gt;, passed to the constructor:
    /// HeaderLineCount      = 1,
    /// FieldSeparator = '-',  // skips a "----------" separator line after the header
    /// FieldSeparator = null, // no separator line (default)
    /// </code>
    /// </example>
    public char? FieldSeparator { get => _fieldSeparator; [Obsolete("Configure FieldSeparator through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _fieldSeparator = value; }



    private string? _fieldDelimiter;

    /// <summary>
    /// The delimiter string present between fields in the source file, or
    /// <see langword="null"/> (default) for pure fixed-width input with no delimiter.
    /// Must match the <see cref="FixedWidthLoader{TRecord}.FieldDelimiter"/>
    /// used when the file was written.
    /// </summary>
    /// <remarks>
    /// When set, the extractor accounts for the delimiter width when calculating
    /// field start positions, ensuring each field is read from the correct offset.
    /// </remarks>
    /// <example>
    /// <code>
    /// // File was written with FieldDelimiter = " | " — set the same value on the extractor:
    /// // Supplied through FixedWidthExtractorOptions&lt;TRecord&gt;, passed to the constructor:
    /// FieldDelimiter = " | ",
    ///
    /// // Pure fixed-width file with no delimiter (default):
    /// FieldDelimiter = null,
    /// </code>
    /// </example>
    public string? FieldDelimiter { get => _fieldDelimiter; [Obsolete("Configure FieldDelimiter through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _fieldDelimiter = value; }



    private FixedWidthSchema? _schema;

    /// <summary>
    /// An optional layout that overrides the <c>[FixedWidthField]</c> / <c>[FixedWidthSkip]</c> attributes
    /// on <typeparamref name="TRecord"/> (#23). Build one with <see cref="FixedWidthSchemaBuilder{T}"/> to
    /// map a type you cannot decorate, or to define the layout in code. When <see langword="null"/> (the
    /// default) the attribute-based layout is used. The schema's <see cref="FixedWidthSchema.RecordType"/>
    /// must be <typeparamref name="TRecord"/>.
    /// </summary>
    public FixedWidthSchema? Schema { get => _schema; [Obsolete("Configure Schema through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _schema = value; }



    /// <summary>
    /// The 1-based physical line number of the line most recently read from the file.
    /// Updated before each line is parsed so that if an exception is thrown,
    /// this value points to the offending line. Matches the line number shown
    /// in a text editor — no adjustment is needed for header or separator lines.
    /// </summary>
    /// <remarks>
    /// Thread-safe: reads are performed with <see cref="Interlocked"/>
    /// so this property may be sampled from a progress-reporting timer thread
    /// without a data race.
    /// </remarks>
    public long CurrentLineNumber => Interlocked.Read(ref _currentLineNumber);



    private bool _trackByteOffset;

    /// <summary>
    /// Enables byte-offset tracking for checkpoint/resume (#31). When <see langword="true"/>,
    /// <see cref="CurrentByteOffset"/> reports the byte position of the next unread line so a
    /// pipeline can save a checkpoint after each record and resume via <see cref="StartByteOffset"/>
    /// after a crash. Defaults to <see langword="false"/> — tracking is opt-in because it wraps the
    /// reader in a byte-counting decoder, changing the read path. Requires the <see cref="Stream"/>
    /// constructor; a caller-owned <see cref="TextReader"/> has no addressable byte stream. Setting
    /// <see cref="StartByteOffset"/> to a non-zero value enables tracking implicitly.
    /// </summary>
    /// <remarks>
    /// Byte offsets are computed with the encoding passed to the <see cref="Stream"/> constructor
    /// (<see cref="Encoding.UTF8"/> by default), so tracking assumes the stream is actually encoded
    /// that way. A byte-order mark that would switch the internal <see cref="StreamReader"/> to a
    /// <em>different</em> encoding (for example a UTF-16 BOM when UTF-8 was specified) is not
    /// supported for tracking and would yield incorrect offsets — pass the stream's real encoding to
    /// the constructor when enabling tracking. A byte-order mark the reader skips (the encoding's own
    /// preamble, or a UTF-8 BOM read with a preamble-less UTF-8 encoding such as
    /// <c>new UTF8Encoding(false)</c>) is counted. Offsets are absolute stream positions: when the
    /// stream is not at position 0 at the start of extraction, the first offset is that position,
    /// which is what <see cref="StartByteOffset"/> seeks to on resume.
    /// </remarks>
    public bool TrackByteOffset { get => _trackByteOffset; [Obsolete("Configure TrackByteOffset through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")] set => _trackByteOffset = value; }



    /// <summary>
    /// The byte offset to seek to before extraction begins — a checkpoint saved from a prior run's
    /// <see cref="CurrentByteOffset"/>. Defaults to 0 (start of stream). A non-zero value requires a
    /// seekable <see cref="Stream"/>-constructed extractor and implicitly enables
    /// <see cref="TrackByteOffset"/>. On resume, header lines are <b>not</b> re-skipped (the checkpoint
    /// is past them); <see cref="ExtractorBase{TRecord,FixedWidthReport}.SkipItemCount"/> is applied
    /// from the resumed position.
    /// </summary>
    /// <exception cref="ArgumentOutOfRangeException">The value is negative.</exception>
    public long StartByteOffset
    {
        get => _startByteOffset;
        [Obsolete("Configure StartByteOffset through FixedWidthExtractorOptions<TRecord> passed to the constructor instead. This setter will be removed in a future release.")]
        set
        {
            if (value < 0)
            {
                throw new ArgumentOutOfRangeException(nameof(value), value, "StartByteOffset cannot be negative.");
            }

            _startByteOffset = value;
        }
    }



    /// <summary>
    /// The byte offset of the start of the next unread line — the value to persist as a checkpoint
    /// after processing each record. Advances as every physical line is consumed (including headers,
    /// blank, and skipped lines) so a resume continues exactly where reading stopped.
    /// </summary>
    /// <remarks>
    /// Thread-safe: read with <see cref="Interlocked"/> so it may be sampled from a progress timer thread.
    /// </remarks>
    /// <exception cref="InvalidOperationException">
    /// Byte-offset tracking is not enabled — set <see cref="TrackByteOffset"/> or
    /// <see cref="StartByteOffset"/> first, and construct the extractor from a <see cref="Stream"/>.
    /// </exception>
    public long CurrentByteOffset
    {
        get
        {
            if (!ByteOffsetTrackingEnabled)
            {
                throw new InvalidOperationException
                (
                    "Byte-offset tracking is not enabled. Set TrackByteOffset (or StartByteOffset) and " +
                    "construct the extractor from a Stream before reading CurrentByteOffset."
                );
            }

            return Interlocked.Read(ref _currentByteOffset);
        }
    }



    /// <summary>Whether byte-offset tracking has been requested (explicitly or via a resume offset).</summary>
    private bool ByteOffsetTrackingEnabled => TrackByteOffset || _startByteOffset > 0;



    /// <summary>
    /// The number of parsed records rejected so far: records discarded via
    /// <see cref="Enums.MalformedLineHandling.Skip"/> and records rejected by
    /// <see cref="RecordValidator"/>. Distinct from
    /// <see cref="ExtractorBase{TRecord,FixedWidthReport}.CurrentSkippedItemCount"/>
    /// (the <c>SkipItemCount</c> pagination budget).
    /// </summary>
    public int CurrentRejectedItemCount => Volatile.Read(ref _currentRejectedItemCount);



    /// <summary>
    /// The number of physical lines read that did not produce a record and were
    /// neither skipped by the budget nor rejected: header lines, the separator line,
    /// blank lines dropped per <see cref="BlankLineHandling"/>, lines dropped by
    /// <see cref="LineFilter"/>, and a line that stopped extraction (a <see cref="LineAction.Stop"/>
    /// from <see cref="LineFilter"/> or a validator stop). Reaching <c>MaximumItemCount</c> does not
    /// read or count a further line. With
    /// <see cref="CurrentLineNumber"/> this closes the line accounting:
    /// <c>CurrentLineNumber = CurrentItemCount + CurrentSkippedItemCount +
    /// CurrentRejectedItemCount + CurrentFilteredLineCount</c>.
    /// </summary>
    public int CurrentFilteredLineCount => Volatile.Read(ref _currentFilteredLineCount);



    private void IncrementRejectedItemCount() => Interlocked.Increment(ref _currentRejectedItemCount);



    private void IncrementFilteredLineCount() => Interlocked.Increment(ref _currentFilteredLineCount);



    /// <summary>
    /// Creates a progress report snapshot for the current extractor state.
    /// </summary>
    /// <returns>
    /// A <see cref="FixedWidthReport"/> snapshot containing
    /// <see cref="ExtractorBase{TRecord,FixedWidthReport}.CurrentItemCount"/>,
    /// <see cref="ExtractorBase{TRecord,FixedWidthReport}.CurrentSkippedItemCount"/>,
    /// <see cref="CurrentRejectedItemCount"/>, <see cref="CurrentFilteredLineCount"/>,
    /// and <see cref="CurrentLineNumber"/> at the moment of the call.
    /// </returns>
    protected override FixedWidthReport CreateProgressReport()
    {
        return new FixedWidthReport
        (
            new FixedWidthReportOptions
            {
                CurrentCount = CurrentItemCount,
                CurrentSkippedItemCount = CurrentSkippedItemCount,
                CurrentRejectedItemCount = CurrentRejectedItemCount,
                CurrentFilteredLineCount = CurrentFilteredLineCount,
                CurrentLineNumber = Interlocked.Read(ref _currentLineNumber)
            }
        );
    }



    /// <summary>
    /// Returns a snapshot progress report. Visible to the test assembly via InternalsVisibleTo.
    /// </summary>
    internal FixedWidthReport GetProgressReport() => CreateProgressReport();



    /// <summary>
    /// Releases the internal <see cref="StreamReader"/> when this instance was
    /// constructed from a <see cref="Stream"/>, then defers to the base class.
    /// Has no effect on a caller-owned <see cref="TextReader"/>.
    /// </summary>
    /// <param name="disposing">
    /// <see langword="true"/> when called from <see cref="System.IDisposable"/>;
    /// <see langword="false"/> when called from a finalizer.
    /// </param>
    protected override void Dispose(bool disposing)
    {
        if (disposing)
        {
            // A resume seek re-created the reader; dispose that too. Disposing the original _reader
            // again is harmless (StreamReader.Dispose is idempotent).
            _resumeReader?.Dispose();

            if (_ownsReader)
            {
                _reader.Dispose();
            }
        }

        base.Dispose(disposing);
    }



    /// <inheritdoc/>
#pragma warning disable MA0051 // async iterator methods cannot delegate 'yield return' to sub-methods
#pragma warning disable CS1998 // async method lacks 'await' — intentionally synchronous; see comment below
    protected override async IAsyncEnumerable<TRecord> ExtractWorkerAsync([EnumeratorCancellation] CancellationToken token)
#pragma warning restore CS1998
#pragma warning restore MA0051
    {
        // Use synchronous ReadLine to avoid async state machine overhead per line.
        // The TextReader/StreamReader already buffers internally, so async I/O adds
        // cost without benefit for file-based and memory-based streams.
        // The method remains async IAsyncEnumerable as required by the base class.

        var fieldMap = ResolveFieldMap();
        long dataLinesSkipped = 0;
        var separatorLineNo = HeaderLineCount > 0 && FieldSeparator.HasValue
            ? HeaderLineCount + 1
            : -1;

        // Byte-offset checkpoint/resume (#31): when tracking is enabled, read through a byte-counting
        // decorator (and seek first when resuming). When it is not, activeReader is the plain reader
        // and the hot path is unchanged. On resume the header is already behind us, so it is not re-skipped.
        // The byte-order mark is read on a resume too: the text after the checkpoint is in the encoding
        // that mark named on the first run (#882).
        var resuming = _startByteOffset > 0;
        var preamble = ByteOffsetTrackingEnabled && _offsetStream != null && _offsetEncoding != null
            ? await DetectPreambleAsync(_offsetStream, _offsetEncoding, token).ConfigureAwait(false)
            : null;
        var activeReader = InitializeReadPosition(preamble, out var byteCounter);

        // Metrics (#30, #275): sampled once per operation from the instruments. When no MeterListener
        // is subscribed the extract loop runs no metric code — the per-line/record calls below are
        // skipped and neither the tag set nor the duration scope is allocated — so telemetry is
        // zero-cost and zero-config: it activates automatically when a listener subscribes.
        var metricsEnabled = FixedWidthMetrics.AnyEnabled;
        var metricTags = metricsEnabled
            ? FixedWidthMetrics.CreateTags(FixedWidthMetrics.ExtractOperation, typeof(TRecord))
            : default;
        using var operationScope = FixedWidthMetrics.DurationEnabled
            ? FixedWidthMetrics.MeasureDuration(metricTags)
            : null;

        LogExtractionStarted(fieldMap);

        token.ThrowIfCancellationRequested();

        string? line;
#pragma warning disable CA1849, VSTHRD103, S6966 // ReadLine is intentionally synchronous — see comment above
        // The cap is checked BEFORE reading the next line: a line read past the cap would be
        // discarded, advancing CurrentByteOffset (and a caller-owned reader) past a record that was
        // never yielded and losing it on checkpoint resume.
        while (!IsMaximumReached(dataLinesSkipped) && (line = activeReader.ReadLine()) != null)
#pragma warning restore CA1849, VSTHRD103, S6966
        {
            token.ThrowIfCancellationRequested();

            // Update before any processing so that if an exception is thrown,
            // CurrentLineNumber points to the offending line in the file.
            Interlocked.Increment(ref _currentLineNumber);

            // byteCounter.BytesConsumed now spans through this line's terminator — the start of the
            // next unread line, which is exactly the checkpoint to persist after yielding this record.
            if (byteCounter != null)
            {
                Interlocked.Exchange(ref _currentByteOffset, byteCounter.BytesConsumed);
            }

            if (metricsEnabled)
            {
                FixedWidthMetrics.RecordLineRead(metricTags);
            }

            if (!resuming && IsStructuralLine(separatorLineNo))
            {
                IncrementFilteredLineCount();
                LogDebugStructuralLineSkipped();
                continue;
            }

            if (string.IsNullOrEmpty(line))
            {
                if (!HandleBlankLine(fieldMap, out var defaultRecord))
                {
                    IncrementFilteredLineCount();
                    LogDebugBlankLineSkipped();
                    continue;
                }

                // BlankLineHandling.ReturnDefault — participates in skip/max budgets
                // exactly like a normal data line.
                if (dataLinesSkipped < SkipItemCount)
                {
                    dataLinesSkipped++;
                    IncrementCurrentSkippedItemCount();
                    if (metricsEnabled)
                    {
                        FixedWidthMetrics.RecordSkipped(metricTags);
                    }
                    LogDebugBlankLineInSkipBudget(dataLinesSkipped);
                    continue;
                }

                LogDebugBlankLineYieldedAsDefault();
                IncrementCurrentItemCount();
                if (metricsEnabled)
                {
                    FixedWidthMetrics.RecordExtracted(metricTags);
                }
                yield return defaultRecord;
                continue;
            }

            var filterAction = LineFilter(line);
            if (filterAction == LineAction.Stop)
            {
                IncrementFilteredLineCount();
                LogDebugLineFilterStop();
                LogExtractionCompleted();
                yield break;
            }
            if (filterAction == LineAction.Skip)
            {
                IncrementFilteredLineCount();
                LogDebugLineFilterSkip();
                continue;
            }

            if (dataLinesSkipped < SkipItemCount)
            {
                dataLinesSkipped++;
                IncrementCurrentSkippedItemCount();
                if (metricsEnabled)
                {
                    FixedWidthMetrics.RecordSkipped(metricTags);
                }
                LogDebugDataLineSkipped(dataLinesSkipped);
                continue;
            }

            if (!TryParseLine(line, fieldMap, out var record))
            {
                continue;
            }

            var validation = ApplyRecordValidation(record);
            if (validation == ValidationAction.Skip)
            {
                continue;
            }
            if (validation == ValidationAction.Stop)
            {
                IncrementFilteredLineCount();
                LogExtractionCompleted();
                yield break;
            }

            LogDebugRecordParsed();
            IncrementCurrentItemCount();
            if (metricsEnabled)
            {
                FixedWidthMetrics.RecordExtracted(metricTags);
            }
            yield return record;
        }

        LogExtractionCompleted();
    }



    /// <summary>
    /// True once the skip budget is spent and <see cref="ExtractorBase{TSource, TProgress}.MaximumItemCount"/>
    /// records have been yielded, so the extractor can stop without reading another line.
    /// </summary>
    private bool IsMaximumReached(long dataLinesSkipped)
    {
        if (dataLinesSkipped < SkipItemCount || CurrentItemCount < MaximumItemCount)
        {
            return false;
        }

        LogDebugMaxReached();
        return true;
    }



    /// <summary>
    /// Runs the optional <see cref="RecordValidator"/> against a parsed record.
    /// For <see cref="ValidationAction.Skip"/> it increments the rejected count and
    /// logs; the caller performs the actual skip/stop control flow.
    /// </summary>
    private ValidationAction ApplyRecordValidation(TRecord record)
    {
        if (RecordValidator == null)
        {
            return ValidationAction.Accept;
        }

        var result = RecordValidator(record);
        switch (result.Action)
        {
            case ValidationAction.Skip:
                IncrementRejectedItemCount();
                if (_logger.IsEnabled(LogLevel.Debug))
                {
                    _logger.LogDebug
                    (
                        "Record at line {LineNumber} skipped by validator: {Reason}",
                        _currentLineNumber,
                        result.Reason ?? "(no reason given)"
                    );
                }
                return ValidationAction.Skip;

            case ValidationAction.Stop:
                if (_logger.IsEnabled(LogLevel.Debug))
                {
                    _logger.LogDebug
                    (
                        "Extraction stopped by validator at line {LineNumber}: {Reason}",
                        _currentLineNumber,
                        result.Reason ?? "(no reason given)"
                    );
                }
                return ValidationAction.Stop;

            default:
                return ValidationAction.Accept;
        }
    }



    // ------------------------------------------------------------------
    // Logging helpers
    // ------------------------------------------------------------------

    private void LogExtractionStarted(FieldMapResult fieldMap)
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "Extraction started for {RecordType}. HeaderLineCount={HeaderLineCount}, " +
                "FieldSeparator={FieldSeparator}, FieldDelimiter={FieldDelimiter}, " +
                "SkipItemCount={SkipItemCount}, MaximumItemCount={MaximumItemCount}",
                typeof(TRecord).Name,
                HeaderLineCount,
                FieldSeparator?.ToString() ?? "(none)",
                FieldDelimiter ?? "(none)",
                SkipItemCount,
                MaximumItemCount
            );
        }

        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Field map resolved for {RecordType}: {FieldCount} fields, " +
                "ExpectedLineWidth={ExpectedLineWidth}, TotalColumnCount={TotalColumnCount}",
                typeof(TRecord).Name,
                fieldMap.Descriptors.Count,
                fieldMap.ExpectedLineWidth,
                fieldMap.TotalColumnCount
            );
        }
    }



    private void LogExtractionCompleted()
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "Extraction completed for {RecordType}: {ItemCount} items extracted, " +
                "{SkippedCount} skipped, {LineCount} lines read",
                typeof(TRecord).Name,
                CurrentItemCount,
                CurrentSkippedItemCount,
                Interlocked.Read(ref _currentLineNumber)
            );
        }
    }



    private void LogDebugStructuralLineSkipped()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Skipping structural line {LineNumber} (header or separator)",
                _currentLineNumber
            );
        }
    }



    private void LogDebugBlankLineSkipped()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Blank line at line {LineNumber} skipped (BlankLineHandling=Skip)",
                _currentLineNumber
            );
        }
    }



    private void LogDebugBlankLineInSkipBudget(long dataLinesSkipped)
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Blank line at line {LineNumber} counted toward skip budget " +
                "({DataLinesSkipped}/{SkipItemCount})",
                _currentLineNumber,
                dataLinesSkipped,
                SkipItemCount
            );
        }
    }



    private void LogDebugBlankLineYieldedAsDefault()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Blank line at line {LineNumber} yielded as default {RecordType} " +
                "(BlankLineHandling=ReturnDefault, item #{ItemCount})",
                _currentLineNumber,
                typeof(TRecord).Name,
                CurrentItemCount + 1
            );
        }
    }



    private void LogDebugMaxReached()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "MaximumItemCount ({MaximumItemCount}) reached at line {LineNumber}, " +
                "stopping extraction",
                MaximumItemCount,
                _currentLineNumber
            );
        }
    }



    private void LogDebugLineFilterStop()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "LineFilter returned Stop at line {LineNumber}, ending extraction",
                _currentLineNumber
            );
        }
    }



    private void LogDebugLineFilterSkip()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "LineFilter returned Skip at line {LineNumber}",
                _currentLineNumber
            );
        }
    }



    private void LogDebugDataLineSkipped(long dataLinesSkipped)
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Skipping data line {LineNumber} ({DataLinesSkipped}/{SkipItemCount})",
                _currentLineNumber,
                dataLinesSkipped,
                SkipItemCount
            );
        }
    }



    private void LogDebugRecordParsed()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Parsed record at line {LineNumber} (item #{ItemCount})",
                _currentLineNumber,
                CurrentItemCount + 1
            );
        }
    }



    private void LogMalformedLine(MalformedLineException ex)
    {
        if (MalformedLineHandling == MalformedLineHandling.ThrowException)
        {
            _logger.LogError
            (
                ex,
                "Malformed line {LineNumber}: {ErrorMessage}",
                _currentLineNumber,
                ex.Message
            );
        }
        else if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                ex,
                "Malformed line {LineNumber} handled with {MalformedLineHandling}",
                _currentLineNumber,
                MalformedLineHandling
            );
        }
    }



    /// <summary>
    /// Translates this extractor's <see cref="MalformedLineHandling"/> knob into the base
    /// per-item error policy. <see cref="MalformedLineHandling.Skip"/> maps to
    /// <see cref="ItemErrorAction.Skip"/>; <see cref="MalformedLineHandling.ThrowException"/>
    /// maps to <see cref="ItemErrorAction.Abort"/>. <see cref="MalformedLineHandling.ReturnDefault"/>
    /// recovers with a substitute record before the give-up decision, so it never reaches this
    /// hook.
    /// </summary>
    /// <param name="context">The failure context supplied by the extract worker.</param>
    /// <returns>The action the base class should apply to the failed line.</returns>
    /// <exception cref="InvalidOperationException">
    /// Thrown when <see cref="MalformedLineHandling"/> holds an unrecognized value.
    /// </exception>
    protected override ItemErrorAction OnItemError(ItemErrorContext context)
    {
        // Dead-letter capture (#29): report every failure to the sink — on Skip and on Abort — so the
        // failing record is always observable, then apply the give-up decision below.
        // Defensive null check — see the sibling OnItemError in FixedWidthMultiRecordExtractor.
        // ReSharper disable once ConditionIsAlwaysTrueOrFalseAccordingToNullableAPIContract
        if (context != null)
        {
            OnError?.Invoke(new FixedWidthError(context.ItemNumber, context.RawContent?.Invoke(), context.Exception));
        }

        switch (MalformedLineHandling)
        {
            case MalformedLineHandling.Skip:
                return ItemErrorAction.Skip;

            case MalformedLineHandling.ThrowException:
                // The default: defer to the Abstractions-level ErrorPolicy (whose default aborts), so
                // a caller-supplied ErrorPolicy such as Skip is honoured instead of ignored.
                return base.OnItemError(context!);

            default:
                throw new InvalidOperationException
                (
                    $"Unexpected {nameof(MalformedLineHandling)} value: {MalformedLineHandling}"
                );
        }
    }



    // ------------------------------------------------------------------
    // Private helpers
    // ------------------------------------------------------------------

    /// <summary>
    /// Sets up the reader used for this extraction. When byte-offset tracking is off, returns the
    /// plain reader (the hot path is unchanged). When on, wraps it in a <see cref="ByteCountingLineReader"/>,
    /// seeking the stream first for a resume and accounting for any byte-order-mark preamble on a fresh run.
    /// Bytes are counted, and a resumed stream decoded, in the encoding the stream's byte-order mark names
    /// (<paramref name="preamble"/>), which is the encoding the internal reader decodes the first run with.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// Byte tracking was requested without a <see cref="Stream"/> constructor, or a non-zero
    /// <see cref="StartByteOffset"/> was set on a non-seekable stream.
    /// </exception>
    private TextReader InitializeReadPosition(StreamPreamble? preamble, out ByteCountingLineReader? counter)
    {
        counter = null;
        if (!ByteOffsetTrackingEnabled)
        {
            return _reader;
        }

        if (_offsetStream is null || _offsetEncoding is null || preamble is null)
        {
            throw new InvalidOperationException
            (
                "Byte-offset tracking requires the Stream constructor — a caller-owned TextReader has no " +
                "addressable byte stream. Construct the extractor from a Stream to use TrackByteOffset / StartByteOffset."
            );
        }

        if (_startByteOffset > 0)
        {
            if (!_offsetStream.CanSeek)
            {
                throw new InvalidOperationException("StartByteOffset requires a seekable stream.");
            }

            // Discard the original reader's buffer and re-read from the checkpoint. No BOM detection
            // mid-file; the byte offset already accounts for the preamble consumed on the first run, and
            // the text is decoded in the encoding that preamble named. A StreamReader still skips its
            // encoding's own preamble at its first read even with detection off, which would swallow a
            // U+FEFF that begins the checkpoint line (#929), so it reads with a preamble-free copy.
            _reader.Dispose();
            _offsetStream.Seek(_startByteOffset, SeekOrigin.Begin);
            var seekedReader = new StreamReader(_offsetStream, WithoutPreamble(preamble.Encoding), detectEncodingFromByteOrderMarks: false, bufferSize: DefaultBufferSize, leaveOpen: true);
            counter = new ByteCountingLineReader(seekedReader, preamble.Encoding, _startByteOffset);
            _resumeReader = counter;
        }
        else
        {
            // Fresh run: the original StreamReader will skip a leading BOM, so seed the counter with
            // the preamble length to keep reported offsets aligned with actual stream bytes.
            counter = new ByteCountingLineReader(_reader, preamble.Encoding, preamble.TextStart);
        }

        Interlocked.Exchange(ref _currentByteOffset, counter.BytesConsumed);
        return counter;
    }



    /// <summary>
    /// Reads the byte-order mark at the stream's current <see cref="Stream.Position"/> the way the internal
    /// <see cref="StreamReader"/> does, and returns where the text starts and which encoding it is in. The
    /// reader skips <paramref name="encoding"/>'s own preamble and, because it is created with
    /// <c>detectEncodingFromByteOrderMarks: true</c>, any UTF-8/16/32 BOM, even when the configured encoding
    /// has no preamble (for example <c>new UTF8Encoding(false)</c>). A BOM for another encoding switches the
    /// reader to that encoding (#882), so the byte counter must count with it too. Returns the stream's
    /// position and <paramref name="encoding"/> when the stream is not seekable. The stream position is restored.
    /// </summary>
    private static async Task<StreamPreamble> DetectPreambleAsync(Stream stream, Encoding encoding, CancellationToken token)
    {
        if (!stream.CanSeek)
        {
            return new StreamPreamble(0, encoding);
        }

        var origin = stream.Position;
        var probe = new byte[4];
        var read = 0;
        while (read < probe.Length)
        {
            var n = await stream.ReadAsync(probe, read, probe.Length - read, token).ConfigureAwait(false);
            if (n == 0)
            {
                break;
            }

            read += n;
        }

        stream.Seek(origin, SeekOrigin.Begin);

        var length = DetectByteOrderMark(probe, read, encoding, out var textEncoding);
        return new StreamPreamble(origin + length, textEncoding);
    }



    /// <summary>
    /// The number of leading bytes a <see cref="StreamReader"/> created with
    /// <c>detectEncodingFromByteOrderMarks: true</c> skips, and the encoding it then decodes with: the
    /// configured encoding when the data starts with its own preamble, otherwise the encoding of a detected
    /// UTF-32 LE/BE, UTF-8 or UTF-16 LE/BE byte-order mark (the configured encoding when it is that same
    /// encoding), and the configured encoding when there is no mark.
    /// </summary>
    private static int DetectByteOrderMark(byte[] probe, int read, Encoding configured, out Encoding textEncoding)
    {
        var preamble = configured.GetPreamble();
        if (preamble.Length > 0 && StartsWith(probe, read, preamble))
        {
            textEncoding = configured;
            return preamble.Length;
        }

        if (StartsWith(probe, read, 0xFF, 0xFE, 0x00, 0x00))
        {
            textEncoding = SameOrDetected(configured, Utf32LittleEndianCodePage, new UTF32Encoding(bigEndian: false, byteOrderMark: true));
            return 4;
        }

        if (StartsWith(probe, read, 0x00, 0x00, 0xFE, 0xFF))
        {
            textEncoding = SameOrDetected(configured, Utf32BigEndianCodePage, new UTF32Encoding(bigEndian: true, byteOrderMark: true));
            return 4;
        }

        if (StartsWith(probe, read, 0xEF, 0xBB, 0xBF))
        {
            textEncoding = SameOrDetected(configured, Utf8CodePage, Encoding.UTF8);
            return 3;
        }

        if (StartsWith(probe, read, 0xFF, 0xFE))
        {
            textEncoding = SameOrDetected(configured, Utf16LittleEndianCodePage, Encoding.Unicode);
            return 2;
        }

        if (StartsWith(probe, read, 0xFE, 0xFF))
        {
            textEncoding = SameOrDetected(configured, Utf16BigEndianCodePage, Encoding.BigEndianUnicode);
            return 2;
        }

        textEncoding = configured;
        return 0;
    }



    // Keeps the caller's encoding instance (its fallbacks and settings) when the mark names the same
    // encoding, and otherwise uses the encoding the mark names.
    private static Encoding SameOrDetected(Encoding configured, int codePage, Encoding detected)
        => configured.CodePage == codePage ? configured : detected;



    /// <summary>
    /// Returns <paramref name="encoding"/> without a preamble, so a <see cref="StreamReader"/> opened
    /// mid-stream decodes a leading U+FEFF as text instead of skipping it as a byte-order mark (#929).
    /// The UTF-8/16/32 encodings are rebuilt without a byte-order mark and keep the original's encoder
    /// and decoder fallbacks. An encoding with no preamble, or one that is not UTF-8/16/32, is returned
    /// unchanged.
    /// </summary>
    private static Encoding WithoutPreamble(Encoding encoding)
    {
        if (encoding.GetPreamble().Length == 0)
        {
            return encoding;
        }

        Encoding? bare = encoding.CodePage switch
        {
            Utf8CodePage => new UTF8Encoding(encoderShouldEmitUTF8Identifier: false),
            Utf16LittleEndianCodePage => new UnicodeEncoding(bigEndian: false, byteOrderMark: false),
            Utf16BigEndianCodePage => new UnicodeEncoding(bigEndian: true, byteOrderMark: false),
            Utf32LittleEndianCodePage => new UTF32Encoding(bigEndian: false, byteOrderMark: false),
            Utf32BigEndianCodePage => new UTF32Encoding(bigEndian: true, byteOrderMark: false),
            _ => null,
        };

        if (bare is null)
        {
            return encoding;
        }

        var copy = (Encoding)bare.Clone();
        copy.EncoderFallback = encoding.EncoderFallback;
        copy.DecoderFallback = encoding.DecoderFallback;
        return copy;
    }



    private const int Utf8CodePage = 65001;
    private const int Utf16LittleEndianCodePage = 1200;
    private const int Utf16BigEndianCodePage = 1201;
    private const int Utf32LittleEndianCodePage = 12000;
    private const int Utf32BigEndianCodePage = 12001;



    /// <summary>Where the text of a byte-tracked stream starts, and the encoding it is in.</summary>
    private sealed class StreamPreamble
    {
        public StreamPreamble(long textStart, Encoding encoding)
        {
            TextStart = textStart;
            Encoding = encoding;
        }

        /// <summary>The absolute stream offset just past the byte-order mark.</summary>
        public long TextStart { get; }

        /// <summary>The encoding the reader decodes the text with.</summary>
        public Encoding Encoding { get; }
    }



    private static bool StartsWith(byte[] probe, int read, params byte[] prefix)
    {
        if (read < prefix.Length)
        {
            return false;
        }

        for (var i = 0; i < prefix.Length; i++)
        {
            if (probe[i] != prefix[i])
            {
                return false;
            }
        }

        return true;
    }



    /// <summary>
    /// Resolves the field map to use: the caller-supplied <see cref="Schema"/> when set, otherwise the
    /// attribute-derived layout for <typeparamref name="TRecord"/>.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// <see cref="Schema"/> is set but describes a different record type.
    /// </exception>
    private FieldMapResult ResolveFieldMap()
    {
        if (Schema is null)
        {
            return FieldMap.GetResult<TRecord>();
        }

        if (Schema.RecordType != typeof(TRecord))
        {
            throw new InvalidOperationException
            (
                $"The supplied Schema describes '{Schema.RecordType.FullName}' but this extractor is " +
                $"typed for '{typeof(TRecord).FullName}'."
            );
        }

        return Schema.MapResult;
    }



    /// <summary>
    /// Returns <see langword="true"/> if the current line is a header or separator
    /// line that should be skipped without any further processing.
    /// </summary>
    private bool IsStructuralLine(long separatorLineNo)
    {
        return _currentLineNumber <= HeaderLineCount
            || _currentLineNumber == separatorLineNo;
    }



    /// <summary>
    /// Creates a default <typeparamref name="TRecord"/> instance via the field map's
    /// compiled factory. Used by the <see cref="BlankLineHandling.ReturnDefault"/> and
    /// <see cref="MalformedLineHandling.ReturnDefault"/> paths.
    /// </summary>
    private static TRecord CreateDefaultRecord(FieldMapResult fieldMap) => (TRecord)fieldMap.Factory();



    /// <summary>
    /// Handles a blank line according to <see cref="BlankLineHandling"/>.
    /// Returns <see langword="true"/> when a default record should be yielded,
    /// passing it back via <paramref name="defaultRecord"/>.
    /// Returns <see langword="false"/> when the line should be silently skipped.
    /// Throws <see cref="LineTooShortException"/> when the policy is
    /// <see cref="BlankLineHandling.ThrowException"/>.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// Thrown when <see cref="BlankLineHandling"/> holds an unrecognized value.
    /// </exception>
    /// <exception cref="LineTooShortException">
    /// Thrown when <see cref="BlankLineHandling"/> is
    /// <see cref="BlankLineHandling.ThrowException"/> (the default).
    /// </exception>
    private bool HandleBlankLine(FieldMapResult fieldMap, out TRecord defaultRecord)
    {
        defaultRecord = default!;

        switch (BlankLineHandling)
        {
            case BlankLineHandling.Skip:
                return false;

            case BlankLineHandling.ReturnDefault:
                defaultRecord = CreateDefaultRecord(fieldMap);
                return true;

            case BlankLineHandling.ThrowException:
                // Same TFM-conditional nullability as the sibling paths.
#pragma warning disable S8969 // Remove this null-forgiving operator
                var delimiterWidth = string.IsNullOrEmpty(FieldDelimiter) ? 0 : FieldDelimiter!.Length;
#pragma warning restore S8969
                var delimiterCount = Math.Max(0, fieldMap.TotalColumnCount - 1);
                var expectedWidth = fieldMap.ExpectedLineWidth + delimiterWidth * delimiterCount;

                var ex = new LineTooShortException
                (
                    $"Blank line encountered at line {_currentLineNumber}.",
                    _currentLineNumber,
                    string.Empty,
                    expectedWidth,
                    0
                );

                _logger.LogError
                (
                    ex,
                    "Blank line at line {LineNumber}. Expected width {ExpectedWidth}, got 0",
                    _currentLineNumber,
                    expectedWidth
                );

                throw ex;
            default:
                throw new InvalidOperationException
                (
                    $"Unexpected {nameof(BlankLineHandling)} value: {BlankLineHandling}"
                );
        }
    }



    /// <summary>
    /// Attempts to parse <paramref name="line"/> into a <typeparamref name="TRecord"/>.
    /// Returns <see langword="true"/> and sets <paramref name="record"/> on success.
    /// Returns <see langword="false"/> when <see cref="MalformedLineHandling"/> is
    /// <see cref="MalformedLineHandling.Skip"/> and the line cannot be parsed.
    /// Sets a default record and returns <see langword="true"/> when the policy
    /// is <see cref="MalformedLineHandling.ReturnDefault"/> (the caller performs
    /// the yield).
    /// Re-throws on <see cref="MalformedLineHandling.ThrowException"/>.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// Thrown when <see cref="MalformedLineHandling"/> holds an unrecognized value.
    /// </exception>
    private bool TryParseLine(string line, FieldMapResult fieldMap, out TRecord record)
    {
        record = default!;
        try
        {
            record = FixedWidthLineParser.ParseLine<TRecord>
            (
                line,
                _currentLineNumber,
                fieldMap,
                FieldDelimiter,
                ValueParser
            );
            return true;
        }
        catch (MalformedLineException ex)
        {
            LogMalformedLine(ex);

            // ReturnDefault recovers with a substitute record — it never reaches the
            // "give up on this item" decision, so it does not go through the base error
            // policy. The caller performs the yield and item-count increment.
            if (MalformedLineHandling == MalformedLineHandling.ReturnDefault)
            {
                record = CreateDefaultRecord(fieldMap);
                return true;
            }

            // Throw / Skip are the give-up decisions. Route them through the base
            // per-item error policy (OnItemError, translated from MalformedLineHandling)
            // so the failure is counted (CurrentErrorItemCount) and surfaced in the
            // pipeline (ErrorItemCount) rather than being silent.
            if (HandleItemError(new ItemErrorContext(_currentLineNumber, ex, () => line)) == ItemErrorAction.Abort)
            {
                throw;
            }

            IncrementRejectedItemCount();
            return false;
        }
    }
}
