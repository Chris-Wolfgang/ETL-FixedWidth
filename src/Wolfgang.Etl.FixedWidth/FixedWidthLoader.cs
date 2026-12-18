using System;
using System.ComponentModel;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Wolfgang.Etl.FixedWidth.Parsing;

namespace Wolfgang.Etl.FixedWidth;

/// <summary>
/// Writes records of type <typeparamref name="TRecord"/> to a fixed-width text stream
/// as an asynchronous operation.
/// </summary>
/// <remarks>
/// <para>
/// Two construction modes are supported, each with different ownership semantics:
/// </para>
/// <list type="bullet">
///   <item><b>TextWriter constructor</b> — the caller owns the <see cref="TextWriter"/>
///   lifetime. The loader does not dispose it, and calling <see cref="System.IDisposable.Dispose"/> is
///   optional (no-op). The caller is responsible for flushing the writer.</item>
///   <item><b>Stream constructor</b> — the loader creates an internal
///   <see cref="StreamWriter"/> with a 64 KB buffer for improved throughput.
///   The caller retains ownership of the <see cref="Stream"/> (it is not closed).
///   The internal writer is flushed automatically at the end of
///   <c>LoadWorkerAsync</c>, and <see cref="System.IDisposable.Dispose"/> must be called to release it.</item>
/// </list>
/// <para>
/// A record that fails to format (a <see cref="Exceptions.FieldOverflowException"/> for a value wider
/// than its field, or any exception the <c>ValueConverter</c> throws) is passed to the options'
/// <c>ErrorPolicy</c>. <see cref="ItemErrorAction.Abort"/>, the default, rethrows and stops the load;
/// <see cref="ItemErrorAction.Skip"/> writes no line for that record, counts it in
/// <c>CurrentErrorItemCount</c> and continues with the next one.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// // Stream-based (preferred for files — 64 KB buffer reduces syscall overhead):
/// await using var stream = File.OpenWrite("output.txt");
/// using var loader = new FixedWidthLoader&lt;MyRecord&gt;(stream);
///
/// // TextWriter-based (caller owns the writer):
/// var sw = new StringWriter();
/// var loader = new FixedWidthLoader&lt;MyRecord&gt;(sw);
/// var result = sw.ToString();
///
/// // Write a formatted table to the console
/// var loader = new FixedWidthLoader&lt;MyRecord&gt;(Console.Out, new FixedWidthLoaderOptions
/// {
///     WriteHeader    = true,
///     FieldSeparator = '-',
///     FieldDelimiter = " | ",
/// });
/// </code>
/// </example>
public class FixedWidthLoader<[DynamicallyAccessedMembers(TrimmedMembers.Record)] TRecord> : LoaderBase<TRecord, FixedWidthReport>
    where TRecord : notnull
{
    // ------------------------------------------------------------------
    // Fields
    // ------------------------------------------------------------------

    /// <summary>
    /// Default buffer size used when constructing a <see cref="StreamWriter"/>
    /// from a <see cref="Stream"/>. 64 KB reduces syscall frequency compared
    /// to the <see cref="StreamWriter"/> default of 1 KB.
    /// </summary>
    private const int DefaultBufferSize = 65536;

    private readonly TextWriter _writer;
    private readonly bool _ownsWriter;
    private readonly ILogger _logger;
    private readonly IProgressTimer? _progressTimer;
    private bool _progressTimerWired;

    // _currentLineNumber is read by CreateProgressReport on a Timer threadpool thread
    // and written by LoadWorkerAsync on the async continuation thread.
    // Interlocked.Read/Increment ensures atomicity on all targets including 32-bit net462.
    private long _currentLineNumber;



    // ------------------------------------------------------------------
    // Constructor
    // ------------------------------------------------------------------


    /// <summary>
    /// Initializes a new <see cref="FixedWidthLoader{TRecord}"/> that writes
    /// to the specified <see cref="TextWriter"/> with diagnostic logging.
    /// </summary>
    /// <param name="writer">
    /// The <see cref="TextWriter"/> to write fixed-width records to.
    /// </param>
    /// <param name="logger">
    /// An optional logger for diagnostic output. Pass <see langword="null"/> (the default) to disable logging.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="writer"/> is null.
    /// </exception>
    public FixedWidthLoader
    (
        TextWriter writer,
        ILogger<FixedWidthLoader<TRecord>>? logger = null
    )
        : this
        (
            writer: writer ?? throw new ArgumentNullException(nameof(writer)),
            stream: null,
            options: null,
            encoding: null,
            timer: null,
            logger: logger
        )
    {
    }



    /// <summary>
    /// Initializes a new instance that writes to <paramref name="writer"/> with the given configuration.
    /// </summary>
    /// <param name="writer">The writer receiving the fixed-width lines. The caller owns it.</param>
    /// <param name="options">The formatting configuration. <see langword="null"/> (the default) keeps every default. The writer already owns its encoding, so this is the base record without an <c>Encoding</c>.</param>
    /// <param name="logger">An optional logger.</param>
    /// <exception cref="ArgumentNullException"><paramref name="writer"/> is <see langword="null"/>.</exception>
    [SuppressMessage("ApiDesign", "RS0026:Do not add multiple public overloads with optional parameters", Justification = "Shipped shape: the Stream overload keeps its optional options/logger for source compatibility until the constructor set is settled in the 2026-12-15 removal wave (#373 / #343).")]
    public FixedWidthLoader
    (
        TextWriter writer,
        FixedWidthLoaderOptions? options = null,
        ILogger<FixedWidthLoader<TRecord>>? logger = null
    )
        : this(writer: writer ?? throw new ArgumentNullException(nameof(writer)), stream: null,
               options: options, encoding: null, timer: null, logger: logger)
    {
    }



    /// <summary>
    /// Test-only: injects the progress timer and a formatting configuration for a <see cref="TextWriter"/> sink.
    /// </summary>
    /// <param name="writer">The writer receiving the fixed-width lines.</param>
    /// <param name="timer">The progress timer to use instead of the default.</param>
    /// <param name="options">The formatting configuration.</param>
    /// <param name="logger">An optional logger.</param>
    internal FixedWidthLoader
    (
        TextWriter writer,
        IProgressTimer timer,
        FixedWidthLoaderOptions options,
        ILogger<FixedWidthLoader<TRecord>>? logger = null
    )
        : this(writer: writer ?? throw new ArgumentNullException(nameof(writer)), stream: null,
               options: options ?? throw new ArgumentNullException(nameof(options)), encoding: null,
               timer: timer ?? throw new ArgumentNullException(nameof(timer)), logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthLoader{TRecord}"/> that writes
    /// to the specified <see cref="TextWriter"/> and uses the supplied
    /// <see cref="IProgressTimer"/> instead of the default system timer.
    /// </summary>
    /// <param name="writer">
    /// The <see cref="TextWriter"/> to write fixed-width records to.
    /// </param>
    /// <param name="timer">
    /// The <see cref="IProgressTimer"/> to use for progress reporting.
    /// </param>
    /// <param name="logger">
    /// An optional <see cref="ILogger{TCategoryName}"/> for diagnostic output.
    /// Pass <see langword="null"/> to disable logging.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="writer"/> or <paramref name="timer"/> is null.
    /// </exception>
    internal FixedWidthLoader
    (
        TextWriter writer,
        IProgressTimer timer,
        ILogger<FixedWidthLoader<TRecord>>? logger = null
    )
        : this(writer: writer ?? throw new ArgumentNullException(nameof(writer)), stream: null, options: null, encoding: null,
               timer: timer ?? throw new ArgumentNullException(nameof(timer)), logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthLoader{TRecord}"/> from a <see cref="Stream"/> decoded with the
    /// supplied <see cref="Encoding"/>.
    /// </summary>
    /// <param name="stream">The stream to use.</param>
    /// <param name="encoding">
    /// The encoding to decode with, or <see langword="null"/> for the documented default.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is <see langword="null"/>.</exception>
    [Obsolete("Use the constructor that takes FixedWidthLoaderStreamOptions. This overload will be removed in a future release.")]
    public FixedWidthLoader(Stream stream, Encoding encoding)
        : this(stream, options: ToOptions(encoding), logger: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthLoader{TRecord}"/> from a <see cref="Stream"/> decoded with the
    /// supplied <see cref="Encoding"/>, with diagnostic logging.
    /// </summary>
    /// <param name="stream">The stream to use.</param>
    /// <param name="logger">The logger to use for diagnostic output.</param>
    /// <param name="encoding">
    /// The encoding to decode with, or <see langword="null"/> for the documented default.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is <see langword="null"/>.</exception>
    [Obsolete("Use the constructor that takes FixedWidthLoaderStreamOptions. This overload will be removed in a future release.")]
    public FixedWidthLoader(Stream stream, ILogger<FixedWidthLoader<TRecord>> logger, Encoding encoding)
        : this(stream, options: ToOptions(encoding), logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthLoader{TRecord}"/> over the specified
    /// <see cref="Stream"/>, with the logger as the trailing optional parameter.
    /// </summary>
    /// <param name="stream">The <see cref="Stream"/> to use.</param>
    /// <param name="options">
    /// Options that control behaviour, including the <see cref="FixedWidthLoaderStreamOptions.Encoding"/>
    /// to use. When <c>null</c>, the documented defaults apply.
    /// </param>
    /// <param name="logger">
    /// An optional logger for diagnostic output. When <c>null</c> — or omitted —
    /// <see cref="NullLogger.Instance"/> is used and logging is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is null.</exception>
    public FixedWidthLoader
    (
        Stream stream,
        FixedWidthLoaderStreamOptions? options = null,
        ILogger<FixedWidthLoader<TRecord>>? logger = null
    )
        : this
        (
            writer: null,
            stream: stream ?? throw new ArgumentNullException(nameof(stream)),
            options: options,
            encoding: options?.Encoding,
            timer: null,
            logger: logger
        )
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthLoader{TRecord}"/> that writes
    /// to the specified <see cref="Stream"/> and uses the supplied
    /// <see cref="IProgressTimer"/> instead of the default system timer.
    /// </summary>
    /// <param name="stream">
    /// The <see cref="Stream"/> to write fixed-width records to.
    /// </param>
    /// <param name="timer">
    /// The <see cref="IProgressTimer"/> to use for progress reporting.
    /// </param>
    /// <param name="logger">
    /// An optional <see cref="ILogger{TCategoryName}"/> for diagnostic output.
    /// Pass <see langword="null"/> to disable logging.
    /// </param>
    /// <param name="options">
    /// Options that control behaviour. When <c>null</c> — or omitted — the documented
    /// defaults apply.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="stream"/> or <paramref name="timer"/> is null.
    /// </exception>
    internal FixedWidthLoader
    (
        Stream stream,
        IProgressTimer timer,
        FixedWidthLoaderStreamOptions? options = null,
        ILogger<FixedWidthLoader<TRecord>>? logger = null
    )
        : this(writer: null, stream: stream ?? throw new ArgumentNullException(nameof(stream)), options: options, encoding: options?.Encoding,
               timer: timer ?? throw new ArgumentNullException(nameof(timer)), logger: logger)
    {
    }


    // The single initialization path. Every public and internal constructor delegates here,
    // so there is exactly one place that assigns the shared fields. The two input shapes
    // cannot chain to one another, which is why this takes the private-core form rather than
    // one constructor chaining into another. Exactly one of writer / stream is non-null:
    // each boundary constructor null-checks its own source before delegating, so the
    // ArgumentNullException names the parameter the caller actually passed.
    private FixedWidthLoader
    (
        TextWriter? writer,
        Stream? stream,
        FixedWidthLoaderOptions? options,
        Encoding? encoding,
        IProgressTimer? timer,
        ILogger<FixedWidthLoader<TRecord>>? logger
    )
        : base(options)
    {
        // Defensive invariant guard. Every caller-facing constructor null-checks its own source
        // before delegating here, so this cannot fire today — it exists so that a constructor added
        // later which forgets that check fails loudly at construction instead of NullReferencing
        // somewhere downstream. It deliberately does NOT throw ArgumentNullException: neither
        // parameter name would be the one the caller actually passed, which is the exact defect
        // this class of guard is here to prevent.
        if (writer is null && stream is null)
        {
            throw new InvalidOperationException
            (
                "Exactly one of writer or stream must be supplied."
            );
        }

        if (stream is not null)
        {
            _writer = CreateBufferedWriter(stream, encoding ?? Encoding.UTF8);
            _ownsWriter = true;
        }
        else
        {
            _writer = writer!;
        }

        _progressTimer = timer;
        _logger = logger ?? (ILogger)NullLogger.Instance;

        ApplyOptions(options);
    }



    /// <summary>
    /// Binary-compatibility overload for 0.10.x callers. Equivalent to the constructor above with
    /// no logger.
    /// </summary>
    /// <param name="writer">The source to use.</param>
    /// <remarks>
    /// 0.10.1 declared this as a separate constructor, so compiled assemblies reference
    /// <c>.ctor(TextWriter)</c> directly and would fail with <see cref="MissingMethodException"/>
    /// without it. It is deliberately <b>not</b> <c>[Obsolete]</c>: unlike the other compatibility
    /// overloads in this release, the call it serves — <c>new FixedWidthLoader(writer)</c> — is still
    /// correct, idiomatic code with nothing to migrate to, so warning on it would be noise. It is
    /// hidden from IntelliSense instead, which is the usual treatment for an overload that exists
    /// only to keep old binaries loading.
    /// </remarks>
    [EditorBrowsable(EditorBrowsableState.Never)]
    public FixedWidthLoader(TextWriter writer)
        : this(writer, logger: null)
    {
    }


    // The removed constructors took a loose Encoding. Callers reaching them through the obsolete
    // overloads above could legitimately pass null, which meant "use the default" - so null must
    // map to no options rather than to an options record carrying a null Encoding.
    private static FixedWidthLoaderStreamOptions? ToOptions(Encoding? encoding)
        => encoding is null ? null : new FixedWidthLoaderStreamOptions { Encoding = encoding };





    /// <summary>
    /// Copies every setting from <paramref name="options"/> onto the loader. Called once, at the end of
    /// construction; a <see langword="null"/> record keeps the documented defaults.
    /// </summary>
    private void ApplyOptions(FixedWidthLoaderOptions? options)
    {
        if (options is null)
        {
            return;
        }

        _valueConverter = options.ValueConverter;
        _headerConverter = options.HeaderConverter;
        _writeHeader = options.WriteHeader;
        _isDryRun = options.IsDryRun;
        _fieldSeparator = options.FieldSeparator;
        _fieldDelimiter = options.FieldDelimiter;
        _schema = options.Schema;
    }



    /// <summary>
    /// Creates the internal <see cref="StreamWriter"/> shared by the
    /// <see cref="Stream"/>-based constructors: the requested encoding (or
    /// <see cref="Encoding.UTF8"/>), a 64 KB buffer, and <c>leaveOpen: true</c>
    /// so the caller retains stream ownership.
    /// </summary>
    /// <remarks><paramref name="stream"/> is non-null: every caller has already checked it.</remarks>
    private static StreamWriter CreateBufferedWriter(Stream stream, Encoding? encoding)
    {
        return new StreamWriter
        (
            stream,
            encoding: encoding ?? Encoding.UTF8,
            bufferSize: DefaultBufferSize,
            leaveOpen: true
        );
    }



    // ------------------------------------------------------------------
    // Properties
    // ------------------------------------------------------------------

    private Func<object, FieldContext, string> _valueConverter = FixedWidthConverter.Strict;

    /// <summary>
    /// The function used to convert a field value to its string representation
    /// before padding and writing. Defaults to <see cref="FixedWidthConverter.Strict"/>.
    /// </summary>
    /// <remarks>
    /// The converter receives the raw boxed property value and a <see cref="FieldContext"/>
    /// describing the field. It must return a string no longer than
    /// <see cref="FieldContext.FieldLength"/>; otherwise the loader's field-width
    /// safety-net will throw a
    /// <see cref="Exceptions.FieldOverflowException"/>.
    /// </remarks>
    /// <example>
    /// <code>
    /// // Write booleans as "Y"/"N" instead of "True"/"False":
    /// new FixedWidthLoaderOptions
    /// {
    ///     ValueConverter = (value, ctx) =>
    ///         ctx.PropertyType == typeof(bool)
    ///             ? ((bool)value ? "Y" : "N")
    ///             : FixedWidthConverter.Strict(value, ctx),
    /// }
    ///
    /// // Silently truncate all values instead of throwing on overflow:
    /// new FixedWidthLoaderOptions { ValueConverter = FixedWidthConverter.Truncate }
    /// </code>
    /// </example>
    public Func<object, FieldContext, string> ValueConverter { get => _valueConverter; [Obsolete("Configure ValueConverter through FixedWidthLoaderOptions passed to the constructor instead. This setter will be removed in a future release.")] set => _valueConverter = value; }



    private Func<string, FieldContext, string> _headerConverter = FixedWidthConverter.StrictHeader;

    /// <summary>
    /// The function used to convert a header label to its string representation.
    /// Defaults to <see cref="FixedWidthConverter.StrictHeader"/>.
    /// </summary>
    /// <remarks>
    /// Only called when <see cref="WriteHeader"/> is <see langword="true"/>.
    /// Space-padding to <see cref="FieldContext.FieldLength"/> is applied by
    /// the framework after this converter returns — the converter must only
    /// ensure the returned string is not longer than the field width.
    /// </remarks>
    /// <example>
    /// <code>
    /// // Render all headers in upper-case:
    /// new FixedWidthLoaderOptions
    /// {
    ///     HeaderConverter = (label, ctx) =>
    ///         FixedWidthConverter.StrictHeader(label.ToUpperInvariant(), ctx),
    /// }
    ///
    /// // Silently truncate headers that are too long:
    /// new FixedWidthLoaderOptions { HeaderConverter = FixedWidthConverter.TruncateHeader }
    /// </code>
    /// </example>
    public Func<string, FieldContext, string> HeaderConverter { get => _headerConverter; [Obsolete("Configure HeaderConverter through FixedWidthLoaderOptions passed to the constructor instead. This setter will be removed in a future release.")] set => _headerConverter = value; }



    private bool _writeHeader;

    /// <summary>
    /// When <see langword="true"/>, a header line is written before any records.
    /// Defaults to <see langword="false"/>.
    /// </summary>
    /// <remarks>
    /// The header label for each field is taken from
    /// <see cref="Attributes.FixedWidthFieldAttribute.Header"/> if set, or the
    /// property name otherwise. Labels are passed through
    /// <see cref="HeaderConverter"/> before being written.
    /// </remarks>
    /// <example>
    /// <code>
    /// // Supplied through FixedWidthLoaderOptions, passed to the constructor:
    /// WriteHeader = true,
    /// // Produces a header line like: "FirstName LastName  Age  "
    /// </code>
    /// </example>
    public bool WriteHeader { get => _writeHeader; [Obsolete("Configure WriteHeader through FixedWidthLoaderOptions passed to the constructor instead. This setter will be removed in a future release.")] set => _writeHeader = value; }



    private bool _isDryRun;

    /// <summary>
    /// Gets or sets a value indicating whether the run is a dry run that exercises the pipeline without
    /// writing any output.
    /// </summary>
    /// <remarks>
    /// When <see langword="true"/>, the loader enumerates the source and evaluates
    /// <see cref="Abstractions.LoaderBase{TDestination,TProgress}.SkipItemCount"/> /
    /// <see cref="Abstractions.LoaderBase{TDestination,TProgress}.MaximumItemCount"/>,
    /// increments progress counters, fires the progress-timer callback, and logs as
    /// usual — but writes nothing to the output fixed-width stream. Field-width
    /// validation still runs, so a dry run surfaces
    /// <see cref="Exceptions.FieldOverflowException"/> the same way a real run would.
    /// Defaults to <see langword="false"/>.
    /// </remarks>
    public bool IsDryRun { get => _isDryRun; [Obsolete("Configure IsDryRun through FixedWidthLoaderOptions passed to the constructor instead. This setter will be removed in a future release.")] set => _isDryRun = value; }



    private char? _fieldSeparator;

    /// <summary>
    /// When non-null, a separator line is written after the header, consisting of
    /// the specified character repeated to each field's width.
    /// Set to <see langword="null"/> (default) to write no separator.
    /// Has no effect if <see cref="WriteHeader"/> is <see langword="false"/>.
    /// Mirrors <see cref="FixedWidthExtractor{TRecord}.FieldSeparator"/>.
    /// </summary>
    /// <example>
    /// <code>
    /// // Supplied through FixedWidthLoaderOptions, passed to the constructor:
    /// FieldSeparator = '-',  // writes "----------"
    /// FieldSeparator = '=',  // writes "=========="
    /// FieldSeparator = null, // no separator (default)
    /// </code>
    /// </example>
    public char? FieldSeparator { get => _fieldSeparator; [Obsolete("Configure FieldSeparator through FixedWidthLoaderOptions passed to the constructor instead. This setter will be removed in a future release.")] set => _fieldSeparator = value; }



    private string? _fieldDelimiter;

    /// <summary>
    /// An optional string written between fields on every line including headers,
    /// separators, and data rows. Set to <see langword="null"/> (default) for pure
    /// fixed-width output with no delimiter. Use a value like <c>" | "</c> for
    /// human-readable report output.
    /// </summary>
    /// <remarks>
    /// When set, the delimiter is inserted between every adjacent pair of fields — it
    /// is not appended after the last field. The
    /// <see cref="FixedWidthExtractor{TRecord}.FieldDelimiter"/> on the
    /// corresponding extractor must be set to the same value so that field boundaries
    /// are correctly identified during extraction.
    /// </remarks>
    /// <example>
    /// <code>
    /// // Supplied through FixedWidthLoaderOptions, passed to the constructor:
    /// FieldDelimiter = " | ",   // human-readable table: "John       | Smith      |  42 "
    /// FieldDelimiter = null,    // pure fixed-width (default): "John      Smith        42 "
    /// </code>
    /// </example>
    public string? FieldDelimiter { get => _fieldDelimiter; [Obsolete("Configure FieldDelimiter through FixedWidthLoaderOptions passed to the constructor instead. This setter will be removed in a future release.")] set => _fieldDelimiter = value; }



    private FixedWidthSchema? _schema;

    /// <summary>
    /// An optional layout that overrides the <c>[FixedWidthField]</c> / <c>[FixedWidthSkip]</c> attributes
    /// on <typeparamref name="TRecord"/> (#23). Build one with <see cref="FixedWidthSchemaBuilder{T}"/> to
    /// map a type you cannot decorate, or to define the layout in code. When <see langword="null"/> (the
    /// default) the attribute-based layout is used. The schema's <see cref="FixedWidthSchema.RecordType"/>
    /// must be <typeparamref name="TRecord"/>.
    /// </summary>
    public FixedWidthSchema? Schema { get => _schema; [Obsolete("Configure Schema through FixedWidthLoaderOptions passed to the constructor instead. This setter will be removed in a future release.")] set => _schema = value; }



    /// <summary>
    /// The 1-based physical line number of the line most recently written to the output.
    /// Set just before each line is written (after its record has been formatted), so while a
    /// line is being written this is that line's number. Includes the header line and separator line
    /// if written. Matches the line number shown in a text editor.
    /// </summary>
    /// <remarks>
    /// Thread-safe: reads are performed with <see cref="Interlocked"/>
    /// so this property may be sampled from a progress-reporting timer thread
    /// without a data race.
    /// </remarks>
    public long CurrentLineNumber => Interlocked.Read(ref _currentLineNumber);



    /// <summary>
    /// Creates a progress report snapshot for the current loader state.
    /// </summary>
    /// <returns>
    /// A <see cref="FixedWidthReport"/> snapshot containing
    /// <see cref="LoaderBase{TRecord,FixedWidthReport}.CurrentItemCount"/>,
    /// <see cref="LoaderBase{TRecord,FixedWidthReport}.CurrentSkippedItemCount"/>,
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
                CurrentLineNumber = Interlocked.Read(ref _currentLineNumber)
            }
        );
    }



    /// <summary>
    /// Returns a snapshot progress report. Visible to the test assembly via InternalsVisibleTo.
    /// </summary>
    internal FixedWidthReport GetProgressReport() => CreateProgressReport();



    /// <inheritdoc/>
    protected override IProgressTimer CreateProgressTimer(IProgress<FixedWidthReport> progress)
    {
        if (_progressTimer != null)
        {
            if (!_progressTimerWired)
            {
                _progressTimerWired = true;
                _progressTimer.Elapsed += () => progress.Report(CreateProgressReport());
            }

            return _progressTimer;
        }

        return base.CreateProgressTimer(progress);
    }



    /// <summary>
    /// Releases the internal <see cref="StreamWriter"/> when this instance was
    /// constructed from a <see cref="Stream"/>, then defers to the base class.
    /// Has no effect on a caller-owned <see cref="TextWriter"/>.
    /// </summary>
    /// <param name="disposing">
    /// <see langword="true"/> when called from <see cref="System.IDisposable"/>;
    /// <see langword="false"/> when called from a finalizer.
    /// </param>
    protected override void Dispose(bool disposing)
    {
        // In dry-run mode the owned writer is not disposed: StreamWriter.Dispose flushes, and the
        // first flush emits the encoding's preamble (a UTF-8 BOM by default) into the caller's
        // stream, which the dry-run contract forbids. The writer holds no handle of its own
        // (leaveOpen: true), so leaving it to the GC releases nothing the caller needs.
        if (disposing && _ownsWriter && !IsDryRun)
        {
            _writer.Dispose();
        }

        base.Dispose(disposing);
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
                $"The supplied Schema describes '{Schema.RecordType.FullName}' but this loader is " +
                $"typed for '{typeof(TRecord).FullName}'."
            );
        }

        return Schema.MapResult;
    }



    /// <inheritdoc/>
#pragma warning disable MA0051 // hot-path load loop; the metric guards (#275) are inlined intentionally so the default metrics-off path calls and allocates nothing
    protected override async Task LoadWorkerAsync
    (
        IAsyncEnumerable<TRecord> items,
        CancellationToken token
    )
    {
        // Honor an already-cancelled token before consuming the source or writing a header, so a
        // pre-cancelled load reads nothing (TestKit LoaderBase cancellation contract).
        token.ThrowIfCancellationRequested();

        if (items == null)
        {
            // LoaderBase.LoadAsync already rejects null; this guard documents the contract for the
            // pull gate below.
            throw new ArgumentNullException(nameof(items));
        }

        var fieldMap = ResolveFieldMap();
        LogLoadingStarted(fieldMap);

        // Metrics (#30, #275): sampled once per operation from the instruments. When no MeterListener
        // is subscribed the load loop runs no metric code — the per-record calls below are skipped and
        // neither the tag set nor the duration scope is allocated — so telemetry is zero-cost and
        // zero-config: it activates automatically when a listener subscribes.
        var metricsEnabled = FixedWidthMetrics.AnyEnabled;
        var metricTags = metricsEnabled
            ? FixedWidthMetrics.CreateTags(FixedWidthMetrics.LoadOperation, typeof(TRecord))
            : default;
        using var operationScope = FixedWidthMetrics.DurationEnabled
            ? FixedWidthMetrics.MeasureDuration(metricTags)
            : null;

        // In dry-run mode, route all formatting through a throwaway writer so the
        // pipeline — including field-width validation — still runs, but nothing
        // reaches the output stream. The real writer is left untouched and so
        // flushes nothing below.
        var target = IsDryRun ? TextWriter.Null : _writer;

        // Each record is formatted into this reusable buffer and written to the target in one call
        // only after every field succeeded, so a field that fails mid-record (overflow, converter
        // exception) never leaves a truncated, unterminated line in the output.
        var lineBuffer = new StringBuilder();
        using var lineWriter = new StringWriter(lineBuffer, System.Globalization.CultureInfo.InvariantCulture);

        if (WriteHeader)
        {
            await WriteHeaderAsync(fieldMap, target).ConfigureAwait(false);
        }

        // The cap is checked before the next item is requested (see AsyncEnumerableGate), so the
        // loader never pulls an item it will not write.
        await foreach (var item in items.WhileAsync(BelowMaximumItemCount, token).ConfigureAwait(false))
        {
            token.ThrowIfCancellationRequested();

            if (EqualityComparer<TRecord>.Default.Equals(item, default!))
            {
                throw LogAndCreateNullRecordError();
            }

            if (CurrentSkippedItemCount < SkipItemCount)
            {
                IncrementCurrentSkippedItemCount();
                if (metricsEnabled)
                {
                    FixedWidthMetrics.RecordSkipped(metricTags);
                }
                LogDebugItemSkipped();
                continue;
            }

            if (!TryFormatRecord(lineWriter, lineBuffer, item, fieldMap))
            {
                continue;   // the error policy chose Skip for a record that failed to format
            }

            Interlocked.Increment(ref _currentLineNumber);
#if NET6_0_OR_GREATER
            foreach (var chunk in lineBuffer.GetChunks())
            {
                await target.WriteAsync(chunk, token).ConfigureAwait(false);
            }
#else
            await target.WriteAsync(lineBuffer.ToString()).ConfigureAwait(false);
#endif
#if NET11_0_OR_GREATER
            await target.WriteLineAsync(token).ConfigureAwait(false);
#else
            await target.WriteLineAsync().ConfigureAwait(false);
#endif
            IncrementCurrentItemCount();
            if (metricsEnabled)
            {
                FixedWidthMetrics.RecordLoaded(metricTags);
            }
            LogDebugRecordWritten();
        }

        await FlushIfOwnedAsync(token).ConfigureAwait(false);

        LogLoadingCompleted();
    }
#pragma warning restore MA0051



    // Formats one record into the line buffer. A failure while formatting it (a FieldOverflowException
    // from a value wider than its field, or any exception the ValueConverter throws) is routed through
    // the base per-item error policy (#681): Abort (the default ErrorPolicy) rethrows, and Skip counts
    // the record in CurrentErrorItemCount and returns false. Nothing reaches the output for a skipped
    // record, because the line is only written after every field has been formatted.
    private bool TryFormatRecord(TextWriter lineWriter, StringBuilder lineBuffer, TRecord item, FieldMapResult fieldMap)
    {
        lineBuffer.Clear();
        try
        {
            FixedWidthLineParser.WriteRecord
            (
                lineWriter,
                item,
                fieldMap,
                ValueConverter,
                FieldDelimiter
            );
            return true;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            var itemNumber = CurrentSkippedItemCount + CurrentItemCount + CurrentErrorItemCount + 1;
            if (HandleItemError(new ItemErrorContext(itemNumber, ex)) == ItemErrorAction.Abort)
            {
                throw;
            }

            lineBuffer.Clear();
            return false;
        }
    }



    /// <summary>
    /// Flushes the internal writer when the loader owns it (the <see cref="Stream"/>
    /// constructors). No-op for caller-supplied writers, which the caller flushes.
    /// In dry-run mode the writer received no writes, so this flushes nothing.
    /// </summary>
    private async Task FlushIfOwnedAsync(CancellationToken token)
    {
        // In dry-run mode nothing was written to the owned writer, so there is
        // nothing to flush. Flushing anyway would emit the StreamWriter's UTF-8
        // preamble (BOM) to the stream on .NET Framework, which the dry-run
        // contract treats as a side effect.
        if (!_ownsWriter || IsDryRun)
        {
            return;
        }

#if NET8_0_OR_GREATER
        await _writer.FlushAsync(token).ConfigureAwait(false);
#else
        token.ThrowIfCancellationRequested();
        await _writer.FlushAsync().ConfigureAwait(false);
#endif
    }



    /// <summary>
    /// Writes the header line and, if <see cref="FieldSeparator"/> is set, the
    /// separator line that follows it.
    /// </summary>
    private async Task WriteHeaderAsync(FieldMapResult fieldMap, TextWriter target)
    {
        FixedWidthLineParser.WriteHeader
        (
            target,
            fieldMap,
            HeaderConverter,
            FieldDelimiter
        );
        Interlocked.Increment(ref _currentLineNumber);
        await target.WriteLineAsync().ConfigureAwait(false);

        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug("Wrote header at line {LineNumber}", _currentLineNumber);
        }

        if (FieldSeparator.HasValue)
        {
            FixedWidthLineParser.WriteSeparator
            (
                target,
                fieldMap,
                FieldSeparator.Value,
                FieldDelimiter
            );
            Interlocked.Increment(ref _currentLineNumber);
            await target.WriteLineAsync().ConfigureAwait(false);

            if (_logger.IsEnabled(LogLevel.Debug))
            {
                _logger.LogDebug
                (
                    "Wrote separator at line {LineNumber} (char='{SeparatorChar}')",
                    _currentLineNumber,
                    FieldSeparator.Value
                );
            }
        }
    }



    // ------------------------------------------------------------------
    // Logging helpers
    // ------------------------------------------------------------------

    private void LogLoadingStarted(FieldMapResult fieldMap)
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "Loading started for {RecordType}. WriteHeader={WriteHeader}, " +
                "FieldSeparator={FieldSeparator}, FieldDelimiter={FieldDelimiter}, " +
                "SkipItemCount={SkipItemCount}, MaximumItemCount={MaximumItemCount}",
                typeof(TRecord).Name,
                WriteHeader,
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



    private void LogLoadingCompleted()
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "Loading completed for {RecordType}: {ItemCount} items loaded, " +
                "{SkippedCount} skipped, {LineCount} lines written",
                typeof(TRecord).Name,
                CurrentItemCount,
                CurrentSkippedItemCount,
                Interlocked.Read(ref _currentLineNumber)
            );
        }
    }



    /// <summary>
    /// The pull condition for the worker loop: <see langword="true"/> while fewer than
    /// <c>MaximumItemCount</c> items have been loaded; logs once when the cap is reached.
    /// </summary>
    private bool BelowMaximumItemCount()
    {
        if (CurrentItemCount < MaximumItemCount)
        {
            return true;
        }

        LogDebugMaxReached();
        return false;
    }



    private void LogDebugMaxReached()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "MaximumItemCount ({MaximumItemCount}) reached, stopping loading",
                MaximumItemCount
            );
        }
    }



    private void LogDebugItemSkipped()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Skipping item ({SkippedCount}/{SkipItemCount})",
                CurrentSkippedItemCount,
                SkipItemCount
            );
        }
    }



    private void LogDebugRecordWritten()
    {
        if (_logger.IsEnabled(LogLevel.Debug))
        {
            _logger.LogDebug
            (
                "Wrote record at line {LineNumber} (item #{ItemCount})",
                _currentLineNumber,
                CurrentItemCount
            );
        }
    }



    private InvalidOperationException LogAndCreateNullRecordError()
    {
        var ex = new InvalidOperationException
        (
            $"A null record was encountered at item {CurrentItemCount + CurrentSkippedItemCount + 1}. " +
            "The loader writes what it is given — null records are not permitted."
        );

        _logger.LogError
        (
            ex,
            "Null record encountered at item {ItemPosition}",
            CurrentItemCount + CurrentSkippedItemCount + 1
        );

        return ex;
    }
}
