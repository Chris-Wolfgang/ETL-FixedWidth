using System;
using System.Collections;
using System.Data;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.IO;
using System.Text;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Wolfgang.Etl.FixedWidth.Diagnostics;
using Wolfgang.Etl.FixedWidth.Enums;
using Wolfgang.Etl.FixedWidth.Exceptions;
using Wolfgang.Etl.FixedWidth.Parsing;

namespace Wolfgang.Etl.FixedWidth;

/// <summary>
/// A forward-only, read-only <see cref="IDataReader"/> over a fixed-width text source, with the
/// field layout taken from the <c>[FixedWidthField]</c> / <c>[FixedWidthSkip]</c> attributes on
/// <typeparamref name="TRecord"/> (#26). Serves each field's value directly from the parsed line —
/// <b>no <typeparamref name="TRecord"/> instance is created per row</b> — which is the optimal shape
/// for <c>SqlBulkCopy</c>, <see cref="DataTable.Load(IDataReader)"/>, and other ADO.NET consumers
/// that would otherwise discard a POCO per row.
/// </summary>
/// <typeparam name="TRecord">
/// The type whose <see cref="Attributes.FixedWidthFieldAttribute"/>-decorated properties define the
/// column layout. It is used only for its layout metadata; instances are never constructed.
/// </typeparam>
/// <example>
/// <code>
/// using var reader = new FixedWidthDataReader&lt;CustomerRecord&gt;(fileStream);
/// using var bulkCopy = new SqlBulkCopy(connection) { DestinationTableName = "Customers" };
/// await bulkCopy.WriteToServerAsync(reader);
/// </code>
/// </example>
public sealed class FixedWidthDataReader<[DynamicallyAccessedMembers(TrimmedMembers.Record)] TRecord> : IDataReader
    where TRecord : notnull
{
    private const int DefaultBufferSize = 65536;

    private readonly Stream? _stream;   // set by the Stream constructor; wrapped lazily using ResolvedEncoding
    // Null when the caller supplied no options - the signal to fall back to the
    // [Obsolete] Encoding property.
    private readonly Encoding? _optionsEncoding;
    private readonly FixedWidthDataReaderOptions _options;
    private readonly bool _ownsReader;
    private readonly ILogger _logger;
    private readonly FieldMapResult _fieldMap;
    private readonly string[] _names;
    private readonly object?[] _current;

    private TextReader? _reader;        // supplied directly (TextReader) or created from _stream on first Read
    private bool _startedLogged;
    private bool _hasRow;
    private bool _closed;
    private long _recordsRead;
    private long _dataLinesSkipped;
    private int _headerLinesConsumed;
    private long _currentLineNumber;



    /// <summary>
    /// Initializes a new <see cref="FixedWidthDataReader{TRecord}"/> reading from a
    /// <see cref="TextReader"/>. The caller owns the reader's lifetime — it is not disposed.
    /// </summary>
    /// <param name="reader">The fixed-width text source.</param>
    /// <param name="logger">
    /// An optional <see cref="ILogger{TCategoryName}"/> for diagnostic output. Pass
    /// <see langword="null"/> (the default) to disable logging.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="reader"/> is <see langword="null"/>.</exception>
    public FixedWidthDataReader(TextReader reader, ILogger<FixedWidthDataReader<TRecord>>? logger = null)
        : this(reader ?? throw new ArgumentNullException(nameof(reader)), stream: null, options: null, logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthDataReader{TRecord}"/> reading from a
    /// <see cref="TextReader"/>, with its configuration taken from <paramref name="options"/>
    /// (ETL-Abstractions ADR-0009). The caller owns the reader's lifetime — it is not disposed.
    /// <see cref="FixedWidthDataReaderOptions.Encoding"/> is not used for a <see cref="TextReader"/> source.
    /// </summary>
    /// <param name="reader">The fixed-width text source.</param>
    /// <param name="options">The reader configuration; <see langword="null"/> keeps the defaults.</param>
    /// <param name="logger">
    /// An optional <see cref="ILogger{TCategoryName}"/> for diagnostic output. Pass
    /// <see langword="null"/> (the default) to disable logging.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="reader"/> is <see langword="null"/>.</exception>
    [SuppressMessage("ApiDesign", "RS0026:Do not add multiple public overloads with optional parameters", Justification = "Mirrors FixedWidthMultiRecordExtractor: the shipped (TextReader, logger) overload keeps its optional logger, so dropping either default is a source break. The constructor set is settled in the removal wave (#373, not before 2027-01-15).")]
    public FixedWidthDataReader
    (
        TextReader reader,
        FixedWidthDataReaderOptions? options,
        ILogger<FixedWidthDataReader<TRecord>>? logger = null
    )
        : this(reader ?? throw new ArgumentNullException(nameof(reader)), stream: null, options, logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthDataReader{TRecord}"/> from a <see cref="Stream"/> using the
    /// default options, with diagnostic logging.
    /// </summary>
    /// <param name="stream">The stream to use.</param>
    /// <param name="logger">The logger to use for diagnostic output.</param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is <see langword="null"/>.</exception>
    [Obsolete("Use the constructor that takes FixedWidthDataReaderOptions. This overload will be removed in a future release.")]
    public FixedWidthDataReader(Stream stream, ILogger<FixedWidthDataReader<TRecord>> logger)
        : this(stream, options: null, logger: logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthDataReader{TRecord}"/> reading from a
    /// <see cref="Stream"/> via an internal 64 KB-buffered <see cref="StreamReader"/>. The caller
    /// retains ownership of the stream (it is not closed), but <see cref="Dispose"/> must be called
    /// to release the internal reader. Pass <see cref="FixedWidthDataReaderOptions.Encoding"/> to
    /// decode with a specific encoding (defaults to <see cref="Encoding.UTF8"/>).
    /// </summary>
    /// <param name="stream">The readable fixed-width stream.</param>
    /// <param name="options">
    /// Optional stream-decoding options. When <see langword="null"/> (the default), the documented
    /// defaults on <see cref="FixedWidthDataReaderOptions"/> apply.
    /// </param>
    /// <param name="logger">
    /// An optional <see cref="ILogger{TCategoryName}"/> for diagnostic output. Pass
    /// <see langword="null"/> (the default) to disable logging.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="stream"/> is <see langword="null"/>.</exception>
    public FixedWidthDataReader
    (
        Stream stream,
        FixedWidthDataReaderOptions? options = null,
        ILogger<FixedWidthDataReader<TRecord>>? logger = null
    )
        : this(reader: null, stream ?? throw new ArgumentNullException(nameof(stream)), options, logger)
    {
    }



    /// <summary>
    /// The single initialization path for <see cref="FixedWidthDataReader{TRecord}"/>. Every other
    /// constructor chains into this one, so the shared fields are assigned in exactly one place.
    /// </summary>
    /// <param name="reader">The supplied <see cref="TextReader"/>, or <see langword="null"/> when constructed from a stream.</param>
    /// <param name="stream">The supplied <see cref="Stream"/>, or <see langword="null"/> when constructed from a reader.</param>
    /// <param name="options">The reader configuration; its <c>Encoding</c> is ignored on the reader path.</param>
    /// <param name="logger">The logger to use, or <see langword="null"/> for <see cref="NullLogger.Instance"/>.</param>
    private FixedWidthDataReader
    (
        TextReader? reader,
        Stream? stream,
        FixedWidthDataReaderOptions? options,
        ILogger<FixedWidthDataReader<TRecord>>? logger
    )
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
            _stream = stream;
            _ownsReader = true;
        }
        else
        {
            _reader = reader;
        }

        _optionsEncoding = options?.Encoding;
        _options = options ?? new FixedWidthDataReaderOptions();
        _logger = logger ?? (ILogger)NullLogger.Instance;
        _fieldMap = FieldMap.GetResult<TRecord>();
        _names = BuildNames(_fieldMap);
        _current = new object?[_fieldMap.Descriptors.Count];
    }



    /// <summary>
    /// The <see cref="System.Text.Encoding"/> used by this instance. Superseded by
    /// <see cref="FixedWidthDataReaderOptions.Encoding"/>.
    /// </summary>
    /// <remarks>
    /// Retained for source compatibility with 0.10.x. It is honoured only when the constructor was
    /// given no options object; a caller who passes options is using the supported route and that
    /// value wins. The two cannot conflict in existing code, because the options constructor did
    /// not exist before 0.11.0.
    /// </remarks>
    [Obsolete("Set Encoding on FixedWidthDataReaderOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public Encoding Encoding { get; init; } = Encoding.UTF8;



    // Options win when supplied; otherwise fall back to the obsolete property. Resolved at the
    // point of use rather than in the constructor: an init property is assigned AFTER the
    // constructor body runs, so capturing it there would always read the default.
#pragma warning disable CS0618 // reading the obsolete property is the entire point of this member
    private Encoding ResolvedEncoding => _optionsEncoding ?? Encoding;
#pragma warning restore CS0618




    // ------------------------------------------------------------------
    // Configuration (mirrors FixedWidthExtractor<TRecord>)
    // ------------------------------------------------------------------

    // The settings below moved to FixedWidthDataReaderOptions (#914, ADR-0009). Each obsolete
    // property keeps a nullable "set by the caller" slot: a value assigned through the property
    // wins, otherwise the options record's value (or its default) applies. Property-wins keeps
    // existing code that passes options for Encoding AND sets, say, HeaderLineCount through an
    // object initializer working unchanged; options-wins would silently reset that header count to
    // the record's default. Reads go through the Effective* members, never the properties.
    private int? _headerLineCount;
    private long? _skipItemCount;
    private long? _maximumItemCount;
    private BlankLineHandling? _blankLineHandling;
    private MalformedLineHandling? _malformedLineHandling;
    private bool _fieldDelimiterSet;
    private string? _fieldDelimiter;



    private int EffectiveHeaderLineCount => _headerLineCount ?? _options.HeaderLineCount;

    private long EffectiveSkipItemCount => _skipItemCount ?? _options.SkipItemCount;

    private long EffectiveMaximumItemCount => _maximumItemCount ?? _options.MaximumItemCount;

    private BlankLineHandling EffectiveBlankLineHandling => _blankLineHandling ?? _options.BlankLineHandling;

    private MalformedLineHandling EffectiveMalformedLineHandling => _malformedLineHandling ?? _options.MalformedLineHandling;

    private string? EffectiveFieldDelimiter => _fieldDelimiterSet ? _fieldDelimiter : _options.FieldDelimiter;



    /// <summary>
    /// The number of leading lines to treat as a header and skip. Superseded by
    /// <see cref="FixedWidthDataReaderOptions.HeaderLineCount"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    [Obsolete("Set HeaderLineCount on FixedWidthDataReaderOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public int HeaderLineCount
    {
        get => EffectiveHeaderLineCount;
        init => _headerLineCount = value;
    }



    /// <summary>
    /// The number of data rows to skip before the first row is served. Superseded by
    /// <see cref="FixedWidthDataReaderOptions.SkipItemCount"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    /// <exception cref="ArgumentOutOfRangeException">The value is negative.</exception>
    [Obsolete("Set SkipItemCount on FixedWidthDataReaderOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public long SkipItemCount
    {
        get => EffectiveSkipItemCount;
        init => _skipItemCount = value >= 0
            ? value
            : throw new ArgumentOutOfRangeException(nameof(value), value, "SkipItemCount cannot be negative.");
    }



    /// <summary>
    /// The maximum number of data rows to serve. Superseded by
    /// <see cref="FixedWidthDataReaderOptions.MaximumItemCount"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    /// <exception cref="ArgumentOutOfRangeException">The value is less than one.</exception>
    [Obsolete("Set MaximumItemCount on FixedWidthDataReaderOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public long MaximumItemCount
    {
        get => EffectiveMaximumItemCount;
        init => _maximumItemCount = value >= 1
            ? value
            : throw new ArgumentOutOfRangeException(nameof(value), value, "MaximumItemCount must be at least 1.");
    }



    /// <summary>
    /// How blank lines are handled. Superseded by <see cref="FixedWidthDataReaderOptions.BlankLineHandling"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    [Obsolete("Set BlankLineHandling on FixedWidthDataReaderOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public BlankLineHandling BlankLineHandling
    {
        get => EffectiveBlankLineHandling;
        init => _blankLineHandling = value;
    }



    /// <summary>
    /// How malformed lines are handled. Superseded by <see cref="FixedWidthDataReaderOptions.MalformedLineHandling"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here wins over the options record.
    /// </remarks>
    [Obsolete("Set MalformedLineHandling on FixedWidthDataReaderOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public MalformedLineHandling MalformedLineHandling
    {
        get => EffectiveMalformedLineHandling;
        init => _malformedLineHandling = value;
    }



    /// <summary>
    /// The inter-field delimiter used when the file was written, or <see langword="null"/> for none.
    /// Superseded by <see cref="FixedWidthDataReaderOptions.FieldDelimiter"/>.
    /// </summary>
    /// <remarks>
    /// Reading it returns the value in effect. A value set here, <see langword="null"/> included,
    /// wins over the options record.
    /// </remarks>
    [Obsolete("Set FieldDelimiter on FixedWidthDataReaderOptions and pass it to the constructor instead. This property will be removed in a future release.")]
    public string? FieldDelimiter
    {
        get => _fieldDelimiterSet ? _fieldDelimiter : _options.FieldDelimiter;
        init
        {
            _fieldDelimiter = value;
            _fieldDelimiterSet = true;
        }
    }



    // ------------------------------------------------------------------
    // IDataReader — forward-only iteration
    // ------------------------------------------------------------------

    /// <inheritdoc/>
#pragma warning disable MA0051 // the line-reading loop reads best as one method — same call as FixedWidthExtractor.ExtractWorkerAsync
    public bool Read()
    {
        if (_closed)
        {
            throw new InvalidOperationException("The data reader is closed.");
        }

        // Wrap the stream on first use rather than in the constructor, so a reader that is never
        // read allocates nothing. A TextReader source is used as supplied.
        var reader = _reader ??= new StreamReader(_stream!, ResolvedEncoding, detectEncodingFromByteOrderMarks: true, DefaultBufferSize, leaveOpen: true);

        if (!_startedLogged)
        {
            _startedLogged = true;
            LogReadStarted();
        }

        while (true)
        {
            if (_recordsRead >= EffectiveMaximumItemCount)
            {
                _hasRow = false;
                return false;
            }

            var line = reader.ReadLine();
            if (line == null)
            {
                _hasRow = false;
                return false;
            }

            _currentLineNumber++;

            // Leading header lines are consumed first and never served.
            if (_headerLinesConsumed < EffectiveHeaderLineCount)
            {
                _headerLinesConsumed++;
                continue;
            }

            if (IsBlank(line))
            {
                if (EffectiveBlankLineHandling == BlankLineHandling.Skip)
                {
                    continue;
                }

                if (EffectiveBlankLineHandling == BlankLineHandling.ThrowException)
                {
                    // Same TFM-conditional nullability as the FillRow path below.
#pragma warning disable S8969 // Remove this null-forgiving operator
                    var delimiterWidth = EffectiveFieldDelimiter is { Length: > 0 } delimiter ? delimiter.Length : 0;
#pragma warning restore S8969
                    var expectedWidth = _fieldMap.ExpectedLineWidth + (delimiterWidth * Math.Max(0, _fieldMap.TotalColumnCount - 1));
                    throw new LineTooShortException
                    (
                        $"Blank line encountered at line {_currentLineNumber}.",
                        _currentLineNumber,
                        string.Empty,
                        expectedWidth,
                        0
                    );
                }

                // ReturnDefault — participates in the skip/max budgets like a data row.
                if (_dataLinesSkipped < EffectiveSkipItemCount)
                {
                    _dataLinesSkipped++;
                    continue;
                }

                FillDefaultRow();
                _recordsRead++;
                _hasRow = true;
                return true;
            }

            if (_dataLinesSkipped < EffectiveSkipItemCount)
            {
                _dataLinesSkipped++;
                continue;
            }

            try
            {
                FillRow(line);
            }
            catch (MalformedLineException)
            {
                // FillRow may have overwritten some columns before it threw: the buffer now mixes
                // two rows, so there is no valid current row until a later Read succeeds.
                _hasRow = false;

                if (EffectiveMalformedLineHandling == MalformedLineHandling.Skip)
                {
                    continue;
                }

                if (EffectiveMalformedLineHandling == MalformedLineHandling.ReturnDefault)
                {
                    FillDefaultRow();
                    _recordsRead++;
                    _hasRow = true;
                    return true;
                }

                throw;
            }

            _recordsRead++;
            _hasRow = true;
            return true;
        }
    }
#pragma warning restore MA0051



    /// <inheritdoc/>
    public bool NextResult() => false;



    /// <inheritdoc/>
    public int Depth => 0;



    /// <inheritdoc/>
    public bool IsClosed => _closed;



    /// <inheritdoc/>
    public int RecordsAffected => -1;



    /// <inheritdoc/>
    public void Close()
    {
        if (_closed)
        {
            return;
        }

        _closed = true;
        _hasRow = false;

        // Many ADO.NET consumers call Close() rather than Dispose(); release the internal
        // StreamReader here too. It was created with leaveOpen:true, so the caller's stream stays open.
        if (_ownsReader)
        {
            // _reader is null if the reader was never read; the caller-owned stream stays open.
            _reader?.Dispose();
        }
    }



    // ------------------------------------------------------------------
    // IDataRecord — field metadata
    // ------------------------------------------------------------------

    /// <inheritdoc/>
    public int FieldCount => _fieldMap.Descriptors.Count;



    /// <inheritdoc/>
    public string GetName(int i) => _names[i];



    /// <inheritdoc/>
    public int GetOrdinal(string name)
    {
        if (name == null)
        {
            throw new ArgumentNullException(nameof(name));
        }

        for (var i = 0; i < _names.Length; i++)
        {
            if (string.Equals(_names[i], name, StringComparison.Ordinal))
            {
                return i;
            }
        }

        for (var i = 0; i < _names.Length; i++)
        {
            if (string.Equals(_names[i], name, StringComparison.OrdinalIgnoreCase))
            {
                return i;
            }
        }

        // IDataReader.GetOrdinal contract: throw IndexOutOfRangeException when the
        // named column doesn't exist. .NET's own SqlDataReader / DbDataReader throw
        // exactly this exception type; MA0012 (reserved exception) and S112 (general
        // exception) fire despite the ADO.NET convention.
#pragma warning disable MA0012, S112
        throw new IndexOutOfRangeException($"No field named '{name}'.");
#pragma warning restore MA0012, S112
    }



    /// <inheritdoc/>
#if NET8_0_OR_GREATER
    [UnconditionalSuppressMessage("Trimming", "IL2073",
        Justification = "The returned type is a mapped property's type, which cannot be annotated. IDataRecord.GetFieldType asks the caller to keep its public fields/properties; the mapped types are the scalar CLR types FixedWidth parses (#358).")]
    [return: DynamicallyAccessedMembers(DynamicallyAccessedMemberTypes.PublicFields | DynamicallyAccessedMemberTypes.PublicProperties)]
#endif
    public Type GetFieldType(int i)
    {
        // ADO.NET convention: report the underlying value type for a nullable column (nullness is
        // signalled through IsDBNull), and DataColumn.DataType rejects Nullable&lt;T&gt; outright.
        var type = _fieldMap.Descriptors[i].Context.PropertyType;
        return Nullable.GetUnderlyingType(type) ?? type;
    }



    /// <inheritdoc/>
    public string GetDataTypeName(int i) => GetFieldType(i).Name;



    // ------------------------------------------------------------------
    // IDataRecord — value access
    // ------------------------------------------------------------------

    /// <inheritdoc/>
    public object GetValue(int i)
    {
        EnsureRow();
        return _current[i] ?? DBNull.Value;
    }



    /// <inheritdoc/>
    public int GetValues(object[] values)
    {
        if (values == null)
        {
            throw new ArgumentNullException(nameof(values));
        }

        EnsureRow();
        var count = Math.Min(values.Length, _current.Length);
        for (var i = 0; i < count; i++)
        {
            values[i] = _current[i] ?? DBNull.Value;
        }

        return count;
    }



    /// <inheritdoc/>
    public bool IsDBNull(int i)
    {
        EnsureRow();
        return _current[i] == null;
    }



    /// <inheritdoc/>
    public object this[int i] => GetValue(i);



    /// <inheritdoc/>
    public object this[string name] => GetValue(GetOrdinal(name));



    /// <inheritdoc/>
    public bool GetBoolean(int i) => (bool)GetValue(i);



    /// <inheritdoc/>
    public byte GetByte(int i) => (byte)GetValue(i);



    /// <inheritdoc/>
    public char GetChar(int i) => (char)GetValue(i);



    /// <inheritdoc/>
    public DateTime GetDateTime(int i) => (DateTime)GetValue(i);



    /// <inheritdoc/>
    public decimal GetDecimal(int i) => (decimal)GetValue(i);



    /// <inheritdoc/>
    public double GetDouble(int i) => (double)GetValue(i);



    /// <inheritdoc/>
    public float GetFloat(int i) => (float)GetValue(i);



    /// <inheritdoc/>
    public Guid GetGuid(int i) => (Guid)GetValue(i);



    /// <inheritdoc/>
    public short GetInt16(int i) => (short)GetValue(i);



    /// <inheritdoc/>
    public int GetInt32(int i) => (int)GetValue(i);



    /// <inheritdoc/>
    public long GetInt64(int i) => (long)GetValue(i);



    /// <inheritdoc/>
    public string GetString(int i) => (string)GetValue(i);



    /// <inheritdoc/>
    public long GetBytes(int i, long fieldOffset, byte[]? buffer, int bufferoffset, int length)
        => throw new NotSupportedException("Binary field access is not supported by the fixed-width data reader.");

    /// <inheritdoc/>
    public long GetChars(int i, long fieldoffset, char[]? buffer, int bufferoffset, int length)
    {
        var text = GetString(i);
        if (fieldoffset < 0 || fieldoffset > text.Length)
        {
            throw new ArgumentOutOfRangeException(nameof(fieldoffset));
        }

        if (buffer == null)
        {
            return text.Length;
        }

        if (bufferoffset < 0 || bufferoffset > buffer.Length)
        {
            throw new ArgumentOutOfRangeException(nameof(bufferoffset));
        }

        var available = text.Length - (int)fieldoffset;
        var count = Math.Max(0, Math.Min(length, available));
        text.CopyTo((int)fieldoffset, buffer, bufferoffset, count);
        return count;
    }



    /// <inheritdoc/>
    public IDataReader GetData(int i)
        => throw new NotSupportedException("Nested data readers are not supported by the fixed-width data reader.");



    // ------------------------------------------------------------------
    // Schema
    // ------------------------------------------------------------------

    /// <inheritdoc/>
#if NET8_0_OR_GREATER
    [UnconditionalSuppressMessage("Trimming", "IL2111",
        Justification = "DataColumnCollection.Add(string, Type) keeps every member of typeof(System.Type) for the DataType column, including Type.TypeInitializer; this code never calls it (#358).")]
#endif
    public DataTable GetSchemaTable()
    {
        var table = new DataTable("SchemaTable") { Locale = CultureInfo.InvariantCulture };
        table.Columns.Add("ColumnName", typeof(string));
        table.Columns.Add("ColumnOrdinal", typeof(int));
        table.Columns.Add("ColumnSize", typeof(int));
        table.Columns.Add("DataType", typeof(Type));
        table.Columns.Add("AllowDBNull", typeof(bool));

        for (var i = 0; i < _fieldMap.Descriptors.Count; i++)
        {
            var descriptor = _fieldMap.Descriptors[i];
            var type = descriptor.Context.PropertyType;
            var nullable = !type.IsValueType || Nullable.GetUnderlyingType(type) != null;
            table.Rows.Add(_names[i], i, descriptor.Context.FieldLength, Nullable.GetUnderlyingType(type) ?? type, nullable);
        }

        return table;
    }



    // ------------------------------------------------------------------
    // IDisposable
    // ------------------------------------------------------------------

    /// <inheritdoc/>
    public void Dispose() => Close();



    // ------------------------------------------------------------------
    // Internals
    // ------------------------------------------------------------------

    private void EnsureRow()
    {
        if (_closed)
        {
            throw new InvalidOperationException("Invalid attempt to read from a closed data reader.");
        }

        if (!_hasRow)
        {
            throw new InvalidOperationException("No current row. Call Read() first, and check that it returned true.");
        }
    }

    // A "blank" line is zero-length only, matching FixedWidthExtractor. A whitespace-only line is a
    // valid data line and flows through normal parsing (so a short one raises LineTooShortException
    // with its actual content/length, not the blank-line path).
    private static bool IsBlank(string line) => line.Length == 0;



    private void LogReadStarted()
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "FixedWidthDataReader started for {RecordType}: HeaderLineCount={HeaderLineCount}, " +
                "SkipItemCount={SkipItemCount}, MaximumItemCount={MaximumItemCount}",
                typeof(TRecord).Name,
                EffectiveHeaderLineCount,
                EffectiveSkipItemCount,
                EffectiveMaximumItemCount
            );
        }
    }



    private static string[] BuildNames(FieldMapResult fieldMap)
    {
        var names = new string[fieldMap.Descriptors.Count];
        for (var i = 0; i < names.Length; i++)
        {
            names[i] = fieldMap.Descriptors[i].Context.PropertyName;
        }

        return names;
    }



    private void FillRow(string line)
    {
        // `!` needed on net462 / netstandard2.0 / net481 where string.IsNullOrEmpty
        // lacks [NotNullWhen(false)]; nullable flow-analysis on modern TFMs sees it as
        // redundant (S8969). Keep the `!` and silence on the newer TFMs.
#pragma warning disable S8969 // Remove this null-forgiving operator
        var delimiterWidth = EffectiveFieldDelimiter is { Length: > 0 } delimiter ? delimiter.Length : 0;
#pragma warning restore S8969
        var delimiterCount = Math.Max(0, _fieldMap.TotalColumnCount - 1);
        var fullExpectedWidth = _fieldMap.ExpectedLineWidth + (delimiterWidth * delimiterCount);

        if (line.Length < fullExpectedWidth)
        {
            throw new LineTooShortException
            (
                $"Line {_currentLineNumber} is too short. Expected {fullExpectedWidth} characters but found {line.Length}.",
                _currentLineNumber,
                line,
                fullExpectedWidth,
                line.Length
            );
        }

        for (var i = 0; i < _fieldMap.Descriptors.Count; i++)
        {
            var descriptor = _fieldMap.Descriptors[i];
            var start = descriptor.Start + (delimiterWidth * descriptor.AbsoluteColumnIndex);
            var raw = line.AsMemory().Slice(start, descriptor.Attribute.Length);
            var value = descriptor.Attribute.TrimValue ? raw.TrimField(descriptor.Attribute) : raw;

            try
            {
                _current[i] = FixedWidthConverter.ParseValue
                (
                    value,
                    descriptor.Context.PropertyType,
                    descriptor.Context.Format,
                    descriptor.TypeConverter,
                    descriptor.Context.NumberStyles
                );
            }
            catch (Exception ex) when (ex is not MalformedLineException)
            {
                throw new FieldConversionException
                (
                    $"Line {_currentLineNumber}: could not convert value '{value}' to type " +
                    $"'{descriptor.Context.PropertyType.Name}' for field '{descriptor.Context.PropertyName}'.",
                    _currentLineNumber,
                    line,
                    descriptor.Context.PropertyName,
                    descriptor.Context.PropertyType,
                    value.ToString(),
                    ex
                );
            }
        }
    }



    private void FillDefaultRow()
    {
        for (var i = 0; i < _fieldMap.Descriptors.Count; i++)
        {
            var type = _fieldMap.Descriptors[i].Context.PropertyType;
            _current[i] = type.IsValueType && Nullable.GetUnderlyingType(type) == null
                ? TrimSafeReflection.CreateValueTypeDefault(type)
                : null;
        }
    }
}
