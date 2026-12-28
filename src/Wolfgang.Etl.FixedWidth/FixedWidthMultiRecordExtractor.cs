using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Runtime.CompilerServices;
using System.Text;
using System.Threading;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Wolfgang.Etl.FixedWidth.Parsing;

namespace Wolfgang.Etl.FixedWidth;

/// <summary>
/// Reads a fixed-width file that interleaves <b>multiple record types</b> — for example a
/// mainframe batch file with a header, detail, and trailer layout on different lines — and
/// yields each line as the <see cref="object"/> it maps to (#19).
/// </summary>
/// <remarks>
/// <para>
/// Register one rule per record type with <see cref="When"/>: a predicate over the raw line
/// (typically a discriminator character such as <c>line[0] == 'D'</c>) and the POCO type to
/// materialize when it matches. Rules are evaluated in registration order — the first match
/// wins. A line that matches no rule is handled per <see cref="UnmatchedLineHandling"/>, unless
/// a fallback type was registered with <see cref="Otherwise"/>.
/// </para>
/// <para>
/// Each record type keeps its own independent <c>[FixedWidthField]</c> layout. The yielded
/// records are the concrete types you registered — pattern-match on them at the call site.
/// </para>
/// <para>
/// Ownership semantics match <see cref="FixedWidthExtractor{TRecord}"/>: a caller-supplied
/// <see cref="TextReader"/> is not disposed; a <see cref="Stream"/> is wrapped in an internal
/// 64&#160;KB <see cref="StreamReader"/> that <see cref="System.IDisposable.Dispose"/> releases
/// while the stream itself stays open.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// using var extractor = new FixedWidthMultiRecordExtractor(reader)
///     .When(line => line[0] == 'H', typeof(HeaderRecord))
///     .When(line => line[0] == 'D', typeof(DetailRecord))
///     .When(line => line[0] == 'T', typeof(TrailerRecord));
///
/// await foreach (var record in extractor.ExtractAsync(token))
/// {
///     switch (record)
///     {
///         case HeaderRecord h: /* ... */ break;
///         case DetailRecord d: /* ... */ break;
///         case TrailerRecord t: /* ... */ break;
///     }
/// }
/// </code>
/// </example>
public sealed class FixedWidthMultiRecordExtractor : ExtractorBase<object, FixedWidthReport>
{
    // ------------------------------------------------------------------
    // Fields
    // ------------------------------------------------------------------

    /// <summary>
    /// Default buffer size used when constructing a <see cref="StreamReader"/> from a
    /// <see cref="Stream"/>. 64&#160;KB reduces syscall frequency compared to the
    /// <see cref="StreamReader"/> default of 1&#160;KB.
    /// </summary>
    private const int DefaultBufferSize = 65536;

    private readonly Stream? _stream;   // set by the Stream constructor; wrapped lazily using Encoding
    private readonly bool _ownsReader;
    // Null when the caller supplied no options - the signal to fall back to the
    // [Obsolete] Encoding property.
    private readonly Encoding? _optionsEncoding;
    private readonly FixedWidthMultiRecordExtractorOptions _options;
    private readonly ILogger _logger;
    private TextReader? _reader;         // supplied directly (TextReader) or created from _stream at enumeration
    private readonly List<Rule> _rules = new();
    private Rule? _fallback;

    // _currentLineNumber is read by CreateProgressReport on a Timer threadpool thread and
    // written by ExtractWorkerAsync on the async continuation thread. Interlocked keeps the
    // read/write atomic on all targets including 32-bit net462.
    private long _currentLineNumber;
    private int _currentRejectedItemCount;
    private int _currentFilteredLineCount;



    // ------------------------------------------------------------------
    // Constructors
    // ------------------------------------------------------------------

    /// <summary>
    /// Initializes a new <see cref="FixedWidthMultiRecordExtractor"/> that reads from the specified
    /// <see cref="TextReader"/>. The caller owns the reader's lifetime.
    /// </summary>
    /// <param name="reader">The reader to pull fixed-width lines from.</param>
    /// <param name="logger">
    /// An optional <see cref="ILogger{TCategoryName}"/> for diagnostic output. Pass
    /// <see langword="null"/> (the default) to disable logging.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="reader"/> is <see langword="null"/>.</exception>
    public FixedWidthMultiRecordExtractor(TextReader reader, ILogger<FixedWidthMultiRecordExtractor>? logger = null)
        : this(reader: reader ?? throw new ArgumentNullException(nameof(reader)), stream: null,
               options: null, logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthMultiRecordExtractor"/> that reads lines from
    /// <paramref name="reader"/>, with the base-stage configuration taken from <paramref name="options"/>
    /// (ETL-Abstractions ADR-0009). <c>Encoding</c> on the record is not used for a <see cref="TextReader"/> source.
    /// </summary>
    /// <param name="reader">The text source to read lines from.</param>
    /// <param name="options">The stage configuration; <see langword="null"/> keeps the defaults.</param>
    /// <param name="logger">The logger; <see langword="null"/> logs nothing.</param>
    /// <exception cref="ArgumentNullException"><paramref name="reader"/> is <see langword="null"/>.</exception>
    [SuppressMessage("ApiDesign", "RS0026:Do not add multiple public overloads with optional parameters", Justification = "Shipped shape; unlike the single-record stages there is no hidden (TextReader) overload to fall back on, so dropping either default is a source break. The constructor set is settled in the removal wave (#373 / #343, not before 2027-01-15).")]
    public FixedWidthMultiRecordExtractor
    (
        TextReader reader,
        FixedWidthMultiRecordExtractorOptions? options,
        ILogger<FixedWidthMultiRecordExtractor>? logger = null
    )
        : this(reader: reader ?? throw new ArgumentNullException(nameof(reader)), stream: null,
               options: options, logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthMultiRecordExtractor"/> from a <see cref="Stream"/> using the
    /// default options, with diagnostic logging.
    /// </summary>
    /// <param name="stream">The stream to use.</param>
    /// <param name="logger">The logger to use for diagnostic output.</param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is <see langword="null"/>.</exception>
    [Obsolete("Use the constructor that takes FixedWidthMultiRecordExtractorOptions. This overload will be removed in a future release.")]
    public FixedWidthMultiRecordExtractor(Stream stream, ILogger<FixedWidthMultiRecordExtractor> logger)
        : this(stream, options: null, logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthMultiRecordExtractor"/> that reads from the specified
    /// <see cref="Stream"/> using an internal <see cref="StreamReader"/> with a 64&#160;KB buffer.
    /// The caller retains ownership of the stream. To decode with a specific encoding, set
    /// <see cref="FixedWidthMultiRecordExtractorOptions.Encoding"/> on <paramref name="options"/>
    /// (defaults to <see cref="System.Text.Encoding.UTF8"/>).
    /// </summary>
    /// <param name="stream">The readable source stream.</param>
    /// <param name="options">
    /// Options that control behaviour, including the encoding. When <c>null</c> — or omitted —
    /// the documented defaults apply.
    /// </param>
    /// <param name="logger">
    /// An optional <see cref="ILogger{TCategoryName}"/> for diagnostic output. Pass
    /// <see langword="null"/> (the default) to disable logging.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is <see langword="null"/>.</exception>
    public FixedWidthMultiRecordExtractor
    (
        Stream stream,
        FixedWidthMultiRecordExtractorOptions? options = null,
        ILogger<FixedWidthMultiRecordExtractor>? logger = null
    )
        : this(reader: null, stream: stream ?? throw new ArgumentNullException(nameof(stream)),
               options: options, logger: logger)
    {
    }



    // The single initialization path. Every public constructor delegates here, so
    // there is exactly one place that assigns fields and one definition of each default.
    // Exactly one of reader / stream is non-null: each caller-facing constructor null-checks its
    // own source before delegating, so the ArgumentNullException names the parameter the caller
    // actually passed rather than whichever branch this core happens to fall into.
    private FixedWidthMultiRecordExtractor
    (
        TextReader? reader,
        Stream? stream,
        FixedWidthMultiRecordExtractorOptions? options,
        ILogger<FixedWidthMultiRecordExtractor>? logger
    )
        : base(options?.ToExtractorOptions())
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

        _reader = reader;
        _stream = stream;

        // The Stream shape wraps the caller's stream in a StreamReader we own (and dispose). It is
        // created with leaveOpen:true, so the caller's stream itself is never closed — the caller
        // retains ownership. A caller-supplied TextReader leaves this false.
        _ownsReader = stream is not null;
        _optionsEncoding = options?.Encoding;
        _options = options ?? new FixedWidthMultiRecordExtractorOptions();
        _logger = logger ?? (ILogger)NullLogger.Instance;
    }



    /// <summary>
    /// The <see cref="System.Text.Encoding"/> used by this instance. Superseded by
    /// <see cref="FixedWidthMultiRecordExtractorOptions.Encoding"/>.
    /// </summary>
    /// <remarks>
    /// Retained for source compatibility with 0.10.x. It is honoured only when the constructor was
    /// given no options object; a caller who passes options is using the supported route and that
    /// value wins. The two cannot conflict in existing code, because the options constructor did
    /// not exist before 0.11.0.
    /// </remarks>
    [Obsolete("Set Encoding on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public Encoding Encoding { get; init; } = Encoding.UTF8;



    // Options win when supplied; otherwise fall back to the obsolete property. Resolved at the
    // point of use rather than in the constructor: an init property is assigned AFTER the
    // constructor body runs, so capturing it there would always read the default.
#pragma warning disable CS0618 // reading the obsolete property is the entire point of this member
    private Encoding ResolvedEncoding => _optionsEncoding ?? Encoding;
#pragma warning restore CS0618




    private static StreamReader CreateBufferedReader(Stream stream, Encoding encoding)
    {
        return new StreamReader(stream, encoding, detectEncodingFromByteOrderMarks: true, bufferSize: DefaultBufferSize, leaveOpen: true);
    }



    // ------------------------------------------------------------------
    // Registration
    // ------------------------------------------------------------------

    /// <summary>
    /// Registers a rule: when <paramref name="predicate"/> returns <see langword="true"/> for a
    /// line, that line is parsed as <paramref name="recordType"/>. Rules are evaluated in the
    /// order they are registered and the first match wins. Returns this extractor so calls can
    /// be chained.
    /// </summary>
    /// <param name="predicate">
    /// A discriminator over the raw line — for example <c>line =&gt; line[0] == 'D'</c>. Blank
    /// lines are not passed to the predicate when <see cref="SkipBlankLines"/> is
    /// <see langword="true"/> (the default), so a discriminator may index the line safely.
    /// </param>
    /// <param name="recordType">
    /// The POCO type to materialize, decorated with <c>[FixedWidthField]</c> attributes and
    /// having a public parameterless constructor.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="predicate"/> or <paramref name="recordType"/> is <see langword="null"/>.
    /// </exception>
    /// <exception cref="InvalidOperationException">
    /// <paramref name="recordType"/> has an invalid layout (for example duplicate column indexes
    /// or a mapped property with no public setter).
    /// </exception>
    public FixedWidthMultiRecordExtractor When(Func<string, bool> predicate, [DynamicallyAccessedMembers(TrimmedMembers.Record)] Type recordType)
    {
        if (predicate == null)
        {
            throw new ArgumentNullException(nameof(predicate));
        }

        if (recordType == null)
        {
            throw new ArgumentNullException(nameof(recordType));
        }

        _rules.Add(new Rule(predicate, recordType, FieldMap.GetResult(recordType)));
        return this;
    }



    /// <summary>
    /// Registers a fallback record type for lines that match no <see cref="When"/> rule. When a
    /// fallback is set it takes precedence over <see cref="UnmatchedLineHandling"/> — the
    /// otherwise-unmatched line is parsed as <paramref name="recordType"/> instead of being
    /// thrown or skipped. Returns this extractor so calls can be chained.
    /// </summary>
    /// <param name="recordType">The catch-all POCO type for unmatched lines.</param>
    /// <exception cref="ArgumentNullException"><paramref name="recordType"/> is <see langword="null"/>.</exception>
    /// <exception cref="InvalidOperationException"><paramref name="recordType"/> has an invalid layout.</exception>
    public FixedWidthMultiRecordExtractor Otherwise([DynamicallyAccessedMembers(TrimmedMembers.Record)] Type recordType)
    {
        if (recordType == null)
        {
            throw new ArgumentNullException(nameof(recordType));
        }

        _fallback = new Rule(_ => true, recordType, FieldMap.GetResult(recordType));
        return this;
    }



    // ------------------------------------------------------------------
    // Properties
    // ------------------------------------------------------------------




    // The settings below moved to FixedWidthMultiRecordExtractorOptions (#914, ADR-0009). Each
    // obsolete property keeps a nullable "set by the caller" slot: a value assigned through the
    // property wins, otherwise the options record's value (or its default) applies. Property-wins
    // keeps existing code that passes options for Encoding AND sets, say, HeaderLineCount through
    // an object initializer working unchanged; options-wins would silently reset that header count
    // to the record's default. Reads go through the Effective* members, never the properties.
    private UnmatchedLineHandling? _unmatchedLineHandling;
    private MalformedLineHandling? _malformedLineHandling;
    private bool? _skipBlankLines;
    private int? _headerLineCount;
    private bool _fieldDelimiterSet;
    private string? _fieldDelimiter;
    private FixedWidthValueParser? _valueParser;
    private bool _onErrorSet;
    private Action<FixedWidthError>? _onError;



    private UnmatchedLineHandling EffectiveUnmatchedLineHandling => _unmatchedLineHandling ?? _options.UnmatchedLineHandling;

    private MalformedLineHandling EffectiveMalformedLineHandling => _malformedLineHandling ?? _options.MalformedLineHandling;

    private bool EffectiveSkipBlankLines => _skipBlankLines ?? _options.SkipBlankLines;

    private int EffectiveHeaderLineCount => _headerLineCount ?? _options.HeaderLineCount;

    private string? EffectiveFieldDelimiter => _fieldDelimiterSet ? _fieldDelimiter : _options.FieldDelimiter;

    private FixedWidthValueParser EffectiveValueParser => _valueParser ?? _options.ValueParser;

    private Action<FixedWidthError>? EffectiveOnError => _onErrorSet ? _onError : _options.OnError;



    /// <summary>
    /// What to do with a data line that matches no <see cref="When"/> rule and for which no
    /// <see cref="Otherwise"/> fallback was registered. Superseded by
    /// <see cref="FixedWidthMultiRecordExtractorOptions.UnmatchedLineHandling"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    [Obsolete("Set UnmatchedLineHandling on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public UnmatchedLineHandling UnmatchedLineHandling
    {
        get => EffectiveUnmatchedLineHandling;
        init => _unmatchedLineHandling = value;
    }



    /// <summary>
    /// What to do when a matched line cannot be parsed into its record type. Superseded by
    /// <see cref="FixedWidthMultiRecordExtractorOptions.MalformedLineHandling"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// <see cref="MalformedLineHandling.ReturnDefault"/> is not supported and makes extraction throw
    /// <see cref="InvalidOperationException"/>.
    /// </remarks>
    [Obsolete("Set MalformedLineHandling on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public MalformedLineHandling MalformedLineHandling
    {
        get => EffectiveMalformedLineHandling;
        init => _malformedLineHandling = value;
    }



    /// <summary>
    /// Whether zero-length lines are skipped before any predicate runs. Superseded by
    /// <see cref="FixedWidthMultiRecordExtractorOptions.SkipBlankLines"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    [Obsolete("Set SkipBlankLines on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public bool SkipBlankLines
    {
        get => EffectiveSkipBlankLines;
        init => _skipBlankLines = value;
    }



    /// <summary>
    /// The number of header lines to skip at the start of the file before routing begins.
    /// Superseded by <see cref="FixedWidthMultiRecordExtractorOptions.HeaderLineCount"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    [Obsolete("Set HeaderLineCount on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public int HeaderLineCount
    {
        get => EffectiveHeaderLineCount;
        init => _headerLineCount = value;
    }



    /// <summary>
    /// Convenience wrapper over the header line count — <see langword="true"/> maps to 1,
    /// <see langword="false"/> to 0. Superseded by
    /// <see cref="FixedWidthMultiRecordExtractorOptions.HeaderLineCount"/>.
    /// </summary>
    [Obsolete("Set HeaderLineCount on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public bool HasHeader
    {
        get => EffectiveHeaderLineCount > 0;
        init => _headerLineCount = value ? 1 : 0;
    }



    /// <summary>
    /// The delimiter present between columns in the source file, or <see langword="null"/> for pure
    /// fixed-width input. Superseded by <see cref="FixedWidthMultiRecordExtractorOptions.FieldDelimiter"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here, <see langword="null"/> included,
    /// wins over the options record.
    /// </remarks>
    [Obsolete("Set FieldDelimiter on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public string? FieldDelimiter
    {
        get => _fieldDelimiterSet ? _fieldDelimiter : _options.FieldDelimiter;
        init
        {
            _fieldDelimiter = value;
            _fieldDelimiterSet = true;
        }
    }



    /// <summary>
    /// The value parser applied to every field of every record type. Superseded by
    /// <see cref="FixedWidthMultiRecordExtractorOptions.ValueParser"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    [Obsolete("Set ValueParser on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public FixedWidthValueParser ValueParser
    {
        get => _valueParser ?? _options.ValueParser;
        init => _valueParser = value;
    }



    /// <summary>
    /// An optional dead-letter sink invoked once for each line that fails to parse. Superseded by
    /// <see cref="FixedWidthMultiRecordExtractorOptions.OnError"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here, <see langword="null"/> included,
    /// wins over the options record.
    /// </remarks>
    [Obsolete("Set OnError on FixedWidthMultiRecordExtractorOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public Action<FixedWidthError>? OnError
    {
        get => _onErrorSet ? _onError : _options.OnError;
        init
        {
            _onError = value;
            _onErrorSet = true;
        }
    }



    /// <summary>
    /// The 1-based physical line number of the line most recently read. Thread-safe so it may be
    /// sampled from a progress timer thread.
    /// </summary>
    public long CurrentLineNumber => Interlocked.Read(ref _currentLineNumber);



    /// <summary>
    /// The number of matched lines dropped by <see cref="MalformedLineHandling.Skip"/>. Distinct
    /// from the <c>SkipItemCount</c> pagination budget.
    /// </summary>
    public int CurrentRejectedItemCount => Volatile.Read(ref _currentRejectedItemCount);



    /// <summary>
    /// The number of physical lines read that produced no record and were not counted as skipped
    /// or rejected: header lines, blank lines dropped by <see cref="SkipBlankLines"/>, and
    /// unmatched lines dropped by <see cref="UnmatchedLineHandling.Skip"/>.
    /// </summary>
    public int CurrentFilteredLineCount => Volatile.Read(ref _currentFilteredLineCount);



    // ------------------------------------------------------------------
    // ExtractorBase overrides
    // ------------------------------------------------------------------

    /// <inheritdoc/>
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



    /// <inheritdoc/>
    protected override void Dispose(bool disposing)
    {
        if (disposing && _ownsReader)
        {
            // _reader is null if the extractor was never enumerated; the caller-owned stream stays open.
            _reader?.Dispose();
        }

        base.Dispose(disposing);
    }



    /// <inheritdoc/>
#pragma warning disable MA0051 // async iterator methods cannot delegate 'yield return' to sub-methods
#pragma warning disable CS1998 // async method lacks 'await' — intentionally synchronous; see comment below
    protected override async IAsyncEnumerable<object> ExtractWorkerAsync([EnumeratorCancellation] CancellationToken token)
#pragma warning restore CS1998
#pragma warning restore MA0051
    {
        // Synchronous ReadLine — the TextReader/StreamReader buffers internally, so async I/O
        // adds state-machine cost without benefit for file- and memory-based sources.
        if (_rules.Count == 0 && _fallback == null)
        {
            throw new InvalidOperationException
            (
                "No record-type rules registered. Call When(...) at least once (or Otherwise(...)) " +
                "before extracting."
            );
        }

        if (EffectiveMalformedLineHandling == MalformedLineHandling.ReturnDefault)
        {
            throw new InvalidOperationException
            (
                $"{nameof(Enums.MalformedLineHandling)}.{nameof(MalformedLineHandling.ReturnDefault)} is not " +
                $"supported by {nameof(FixedWidthMultiRecordExtractor)} — the substitute record type is ambiguous."
            );
        }

        long dataLinesSkipped = 0;

        // Wrap the stream lazily so the Encoding init property is read here (after the object
        // initializer has run), not in the constructor. A TextReader source is used as supplied.
        var reader = _reader ??= CreateBufferedReader(_stream!, ResolvedEncoding);

        LogExtractionStarted();
        token.ThrowIfCancellationRequested();

        string? line;
#pragma warning disable CA1849, VSTHRD103, S6966 // ReadLine is intentionally synchronous
        // Check the cap BEFORE reading: a line read past it would be discarded, losing a record
        // for a caller-owned reader.
        while ((dataLinesSkipped < SkipItemCount || CurrentItemCount < MaximumItemCount)
            && (line = reader.ReadLine()) != null)
#pragma warning restore CA1849, VSTHRD103, S6966
        {
            token.ThrowIfCancellationRequested();

            Interlocked.Increment(ref _currentLineNumber);

            if (_currentLineNumber <= EffectiveHeaderLineCount)
            {
                IncrementFilteredLineCount();
                continue;
            }

            if (EffectiveSkipBlankLines && line.Length == 0)
            {
                IncrementFilteredLineCount();
                continue;
            }

            var rule = MatchRule(line);
            if (rule == null)
            {
                if (EffectiveUnmatchedLineHandling == UnmatchedLineHandling.Skip)
                {
                    IncrementFilteredLineCount();
                    continue;
                }

                // The line itself stays out of the message (it may hold personal data that ends up
                // in logs); callers that need it read it from Data["LineContent"].
                throw new InvalidDataException
                (
                    $"Line {_currentLineNumber} matched no registered record type."
                )
                {
                    Data = { ["LineContent"] = line },
                };
            }

            if (dataLinesSkipped < SkipItemCount)
            {
                dataLinesSkipped++;
                IncrementCurrentSkippedItemCount();
                continue;
            }

            if (!TryParseLine(line, rule, out var record))
            {
                continue;
            }

            IncrementCurrentItemCount();
            yield return record;
        }

        LogExtractionCompleted();
    }



    // ------------------------------------------------------------------
    // Logging helpers
    // ------------------------------------------------------------------

    private void LogExtractionStarted()
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "Multi-record extraction started. Rules={RuleCount}, Fallback={Fallback}, " +
                "HeaderLineCount={HeaderLineCount}, UnmatchedLineHandling={UnmatchedLineHandling}",
                _rules.Count,
                _fallback?.RecordType.Name ?? "(none)",
                EffectiveHeaderLineCount,
                EffectiveUnmatchedLineHandling
            );
        }
    }



    private void LogExtractionCompleted()
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "Multi-record extraction completed: {ItemCount} extracted, {SkippedCount} skipped, " +
                "{RejectedCount} rejected, {LineCount} lines read",
                CurrentItemCount,
                CurrentSkippedItemCount,
                CurrentRejectedItemCount,
                Interlocked.Read(ref _currentLineNumber)
            );
        }
    }



    // ------------------------------------------------------------------
    // Private helpers
    // ------------------------------------------------------------------

    /// <summary>
    /// Returns the first rule whose predicate matches <paramref name="line"/>, the registered
    /// <see cref="Otherwise"/> fallback if none match, or <see langword="null"/> when neither
    /// applies.
    /// </summary>
    private Rule? MatchRule(string line)
    {
        for (var i = 0; i < _rules.Count; i++)
        {
            if (_rules[i].Predicate(line))
            {
                return _rules[i];
            }
        }

        return _fallback;
    }



    /// <summary>
    /// Parses <paramref name="line"/> into <paramref name="record"/> using the matched rule.
    /// Returns <see langword="true"/> on success. On a parse failure, routes the error through the
    /// base per-item error policy (<see cref="OnItemError"/>), then either skips (returns
    /// <see langword="false"/>) or re-throws, per <see cref="MalformedLineHandling"/>.
    /// </summary>
    private bool TryParseLine(string line, Rule rule, [MaybeNullWhen(false)] out object record)
    {
        record = null;
        try
        {
            record = FixedWidthLineParser.ParseLine<object>
            (
                line,
                _currentLineNumber,
                rule.Map,
                EffectiveFieldDelimiter,
                EffectiveValueParser
            );
            return true;
        }
        catch (MalformedLineException ex)
        {
            // Route through the base per-item error policy (OnItemError, translated from
            // MalformedLineHandling) so the failure is counted (CurrentErrorItemCount) and surfaced in
            // the pipeline (ErrorItemCount) — matching FixedWidthExtractor. OnError is invoked from
            // OnItemError, so the dead-letter sink still sees every failure.
            if (HandleItemError(new ItemErrorContext(_currentLineNumber, ex, () => line)) == ItemErrorAction.Abort)
            {
                throw;
            }

            IncrementRejectedItemCount();
            return false;
        }
    }



    /// <summary>
    /// Translates <see cref="MalformedLineHandling"/> into the base per-item error policy and reports
    /// the failure to the <see cref="OnError"/> dead-letter sink. <see cref="MalformedLineHandling.Skip"/>
    /// maps to <see cref="ItemErrorAction.Skip"/>; <see cref="MalformedLineHandling.ThrowException"/>
    /// (the default) defers to the configured <c>ErrorPolicy</c>, which aborts unless replaced. <see cref="MalformedLineHandling.ReturnDefault"/>
    /// is rejected up front, so it never reaches this hook.
    /// </summary>
    protected override ItemErrorAction OnItemError(ItemErrorContext context)
    {
        // Defensive null check — the base contract declares non-null but Abstractions
        // implementations have historically passed null through the hook on certain
        // failure modes; keep the guard even when nullable analysis says it's redundant.
        // ReSharper disable once ConditionIsAlwaysTrueOrFalseAccordingToNullableAPIContract
        if (context != null)
        {
            EffectiveOnError?.Invoke(new FixedWidthError(context.ItemNumber, context.RawContent?.Invoke(), context.Exception));
        }

        // ThrowException (the default) defers to the Abstractions-level ErrorPolicy, whose default aborts.
        return EffectiveMalformedLineHandling == MalformedLineHandling.Skip
            ? ItemErrorAction.Skip
            : base.OnItemError(context!);
    }



    private void IncrementRejectedItemCount() => Interlocked.Increment(ref _currentRejectedItemCount);



    private void IncrementFilteredLineCount() => Interlocked.Increment(ref _currentFilteredLineCount);



    /// <summary>A registered discriminator rule: predicate, target type, and its resolved map.</summary>
    private sealed class Rule
    {
        public Rule(Func<string, bool> predicate, Type recordType, FieldMapResult map)
        {
            Predicate = predicate;
            RecordType = recordType;
            Map = map;
        }

        public Func<string, bool> Predicate { get; }

        public Type RecordType { get; }

        public FieldMapResult Map { get; }
    }
}
