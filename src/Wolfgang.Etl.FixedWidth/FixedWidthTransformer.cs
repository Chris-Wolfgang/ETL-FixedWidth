using System;
using System.ComponentModel;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Linq;
using System.Linq.Expressions;
using System.Reflection;
using System.Runtime.CompilerServices;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth.Diagnostics;

namespace Wolfgang.Etl.FixedWidth;

/// <summary>
/// Transforms a stream of <typeparamref name="TSource"/> records into
/// <typeparamref name="TDestination"/> records in a single streaming pass (#14) —
/// the middle stage of an extract → transform → load pipeline. Compose it between
/// a <see cref="FixedWidthExtractor{TRecord}"/> reading one fixed-width layout and
/// a <see cref="FixedWidthLoader{TRecord}"/> writing another to reformat a file
/// (reorder, add/remove, or reformat fields).
/// </summary>
/// <typeparam name="TSource">The source record type.</typeparam>
/// <typeparam name="TDestination">The destination record type.</typeparam>
/// <remarks>
/// An exception thrown by the projection is passed to the options' <c>ErrorPolicy</c>.
/// <see cref="ItemErrorAction.Abort"/>, the default, rethrows and stops the run;
/// <see cref="ItemErrorAction.Skip"/> drops that item, counts it in <c>CurrentErrorItemCount</c> and
/// continues with the next source item. Cancellation is never treated as an item failure.
/// </remarks>
/// <example>
/// <code>
/// using var extractor = new FixedWidthExtractor&lt;LegacyRecord&gt;(sourceReader);
/// using var transformer = new FixedWidthTransformer&lt;LegacyRecord, ModernRecord&gt;(
///     legacy =&gt; new ModernRecord { Id = legacy.OldId, Name = legacy.FullName });
/// using var loader = new FixedWidthLoader&lt;ModernRecord&gt;(destinationWriter);
///
/// var modern = transformer.TransformAsync(extractor.ExtractAsync(token), token);
/// await loader.LoadAsync(modern, token);
/// </code>
/// </example>
public sealed class FixedWidthTransformer
<
    [DynamicallyAccessedMembers(DynamicallyAccessedMemberTypes.PublicProperties)] TSource,
    [DynamicallyAccessedMembers(TrimmedMembers.Record)] TDestination
> : TransformerBase<TSource, TDestination, FixedWidthReport>
    where TSource : notnull
    where TDestination : notnull
{
    private readonly Func<TSource, TDestination> _transform;

    private readonly ILogger _logger;

    private readonly IProgressTimer? _progressTimer;

    private bool _progressTimerWired;

    private static Func<TSource, TDestination>? _propertyMapper;



    /// <summary>
    /// Creates a transformer that projects each source record with <paramref name="transform"/>.
    /// The projection handles every reformatting case — reordered, added, removed, or
    /// format-converted fields.
    /// </summary>
    /// <param name="transform">The per-record projection.</param>
    /// <param name="logger">
    /// An optional <see cref="ILogger{TCategoryName}"/> for diagnostic output. When
    /// <see langword="null"/> — or omitted — <see cref="NullLogger.Instance"/> is used and logging
    /// is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="transform"/> is <see langword="null"/>.</exception>
    public FixedWidthTransformer
    (
        Func<TSource, TDestination> transform,
        ILogger<FixedWidthTransformer<TSource, TDestination>>? logger = null
    )
        : this(transform, options: null, logger)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FixedWidthTransformer{TSource, TDestination}"/> with the base-stage
    /// configuration taken from <paramref name="options"/> (ETL-Abstractions ADR-0009).
    /// </summary>
    /// <param name="transform">The per-record transformation.</param>
    /// <param name="options">
    /// The stage configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>,
    /// <c>ErrorPolicy</c>); <see langword="null"/> keeps the defaults.
    /// </param>
    /// <param name="logger">The logger; <see langword="null"/> logs nothing.</param>
    /// <exception cref="ArgumentNullException"><paramref name="transform"/> is <see langword="null"/>.</exception>
    public FixedWidthTransformer
    (
        Func<TSource, TDestination> transform,
        FixedWidthTransformerOptions? options,
        ILogger<FixedWidthTransformer<TSource, TDestination>>? logger = null
    )
        : base(options)
    {
        _transform = transform ?? throw new ArgumentNullException(nameof(transform));
        _logger = logger ?? (ILogger)NullLogger.Instance;
    }



    // Test-only constructor that injects a deterministic progress timer.
    internal FixedWidthTransformer
    (
        Func<TSource, TDestination> transform,
        IProgressTimer timer,
        ILogger<FixedWidthTransformer<TSource, TDestination>>? logger = null
    )
        : this(transform, logger)
    {
        _progressTimer = timer ?? throw new ArgumentNullException(nameof(timer));
    }



    /// <summary>
    /// Binary-compatibility overload for 0.10.x callers. Equivalent to the constructor above with
    /// no logger.
    /// </summary>
    /// <param name="transform">The source to use.</param>
    /// <remarks>
    /// 0.10.1 declared this as a separate constructor, so compiled assemblies reference
    /// <c>.ctor(Func)</c> directly and would fail with <see cref="MissingMethodException"/>
    /// without it. It is deliberately <b>not</b> <c>[Obsolete]</c>: unlike the other compatibility
    /// overloads in this release, the call it serves — <c>new FixedWidthTransformer&lt;TSource, TDestination&gt;(transform)</c> — is still
    /// correct, idiomatic code with nothing to migrate to, so warning on it would be noise. It is
    /// hidden from IntelliSense instead, which is the usual treatment for an overload that exists
    /// only to keep old binaries loading.
    /// </remarks>
    [EditorBrowsable(EditorBrowsableState.Never)]
    public FixedWidthTransformer(Func<TSource, TDestination> transform)
        : this(transform, logger: null)
    {
    }



    /// <summary>
    /// Creates a transformer that copies every source property to the destination
    /// property of the same name and an assignable type. <typeparamref name="TDestination"/>
    /// must have a public parameterless constructor. Use the projection constructor for
    /// anything beyond a straight same-name copy (reordering, format conversion, combining
    /// fields).
    /// </summary>
#pragma warning disable CA1000 // static factory on a generic type is the natural call site — both type args are required regardless
    public static FixedWidthTransformer<TSource, TDestination> ByMatchingProperties()
        => new(_propertyMapper ??= BuildPropertyMapper());
#pragma warning restore CA1000



    /// <inheritdoc/>
    // S927: the override keeps the descriptive parameter names (source, cancellationToken) that are the
    // convention in this repo although the base class uses shorter ones. S4456: the argument check sits
    // inside the async iterator, so like the rest of the iterator body it runs on the first
    // MoveNextAsync, not at the call site. That is accepted: this protected worker is only called by the
    // base class, and the throw still happens before any item is produced.
#pragma warning disable S927, S4456
    protected override async IAsyncEnumerable<TDestination> TransformWorkerAsync
    (
        IAsyncEnumerable<TSource> source,
        [EnumeratorCancellation] CancellationToken cancellationToken
    )
#pragma warning restore S927, S4456
    {
        if (source == null)
        {
            throw new ArgumentNullException(nameof(source));
        }

        // Honor an already-cancelled token before consuming the source, so a pre-cancelled transform
        // reads nothing (TestKit TransformerBase cancellation contract).
        cancellationToken.ThrowIfCancellationRequested();

        LogTransformationStarted();

        // The cap is checked before the next item is requested (see AsyncEnumerableGate), so the
        // transformer never pulls an item it will not yield.
        await foreach (var item in source.WhileAsync(() => CurrentItemCount < MaximumItemCount, cancellationToken).ConfigureAwait(false))
        {
            cancellationToken.ThrowIfCancellationRequested();

            if (EqualityComparer<TSource>.Default.Equals(item, default!))
            {
                throw new InvalidOperationException("Cannot transform a null source record.");
            }

            if (CurrentSkippedItemCount < SkipItemCount)
            {
                IncrementCurrentSkippedItemCount();
                continue;
            }

            if (!TryTransform(item, out var result))
            {
                continue;   // the error policy chose Skip for an item the projection failed on
            }

            IncrementCurrentItemCount();
            yield return result;
        }

        LogTransformationCompleted();
    }



    // Runs the projection for one item. An exception it throws is routed through the base per-item
    // error policy (#681): Abort (the default ErrorPolicy) rethrows, and Skip counts the item in
    // CurrentErrorItemCount and returns false so the worker moves on to the next source item.
    // Cancellation is never treated as an item failure.
    private bool TryTransform(TSource item, out TDestination result)
    {
        try
        {
            result = _transform(item);
            return true;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            var itemNumber = CurrentSkippedItemCount + CurrentItemCount + CurrentErrorItemCount + 1;
            if (HandleItemError(new ItemErrorContext(itemNumber, ex)) == ItemErrorAction.Abort)
            {
                throw;
            }

            result = default!;
            return false;
        }
    }



    // ------------------------------------------------------------------
    // Logging helpers
    // ------------------------------------------------------------------

    private void LogTransformationStarted()
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "Transformation started for {SourceType} -> {DestinationType}. " +
                "SkipItemCount={SkipItemCount}, MaximumItemCount={MaximumItemCount}",
                typeof(TSource).Name,
                typeof(TDestination).Name,
                SkipItemCount,
                MaximumItemCount
            );
        }
    }



    private void LogTransformationCompleted()
    {
        if (_logger.IsEnabled(LogLevel.Information))
        {
            _logger.LogInformation
            (
                "Transformation completed for {SourceType} -> {DestinationType}: " +
                "{ItemCount} items transformed, {SkippedCount} skipped",
                typeof(TSource).Name,
                typeof(TDestination).Name,
                CurrentItemCount,
                CurrentSkippedItemCount
            );
        }
    }



    /// <inheritdoc/>
    protected override FixedWidthReport CreateProgressReport()
    {
        return new FixedWidthReport
        (
            new FixedWidthReportOptions
            {
                CurrentCount = CurrentItemCount,
                CurrentSkippedItemCount = CurrentSkippedItemCount,
                CurrentLineNumber = CurrentItemCount + CurrentSkippedItemCount
            }
        );
    }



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



#if NET8_0_OR_GREATER
    [System.Diagnostics.CodeAnalysis.UnconditionalSuppressMessage("AOT", "IL3050",
        Justification = "Expression.Compile is RequiresDynamicCode but falls back to the interpreter when RuntimeFeature.IsDynamicCodeSupported is false, so the compiled property mapper still runs correctly under Native AOT (without JIT speed). See #153.")]
#endif
    private static Func<TSource, TDestination> BuildPropertyMapper()
    {
        // A value type always has a default value even without a declared parameterless
        // constructor (GetConstructor returns null for it), so it is created with Expression.New(Type).
        var construct = typeof(TDestination).IsValueType
            ? Expression.New(typeof(TDestination))
            : Expression.New
            (
                typeof(TDestination).GetConstructor(Type.EmptyTypes)
                    ?? throw new InvalidOperationException
                    (
                        $"Type '{typeof(TDestination).FullName}' needs a public parameterless constructor " +
                        "for FixedWidthTransformer.ByMatchingProperties()."
                    )
            );

        var destinationProperties = typeof(TDestination).GetProperties(BindingFlags.Public | BindingFlags.Instance)
            .Where(p => p.SetMethod != null && p.SetMethod.IsPublic && p.GetIndexParameters().Length == 0)
            .ToDictionary(p => p.Name, StringComparer.Ordinal);

        var source = Expression.Parameter(typeof(TSource), "source");
        var destination = Expression.Variable(typeof(TDestination), "destination");

        var body = new List<Expression> { Expression.Assign(destination, construct) };

        foreach (var sourceProperty in typeof(TSource).GetProperties(BindingFlags.Public | BindingFlags.Instance)
                     .Where(p => p.GetMethod != null && p.GetMethod.IsPublic && p.GetIndexParameters().Length == 0))
        {
            if (destinationProperties.TryGetValue(sourceProperty.Name, out var destinationProperty)
                && destinationProperty.PropertyType.IsAssignableFrom(sourceProperty.PropertyType))
            {
                // IsAssignableFrom is also true for int -> int? and value type -> object/interface,
                // which need an explicit conversion node in an expression tree.
                Expression value = Expression.Property(source, sourceProperty);
                if (destinationProperty.PropertyType != sourceProperty.PropertyType)
                {
                    value = Expression.Convert(value, destinationProperty.PropertyType);
                }

                body.Add
                (
                    Expression.Assign
                    (
                        Expression.Property(destination, destinationProperty),
                        value
                    )
                );
            }
        }

        body.Add(destination);

        var block = Expression.Block(new[] { destination }, body);
        return Expression.Lambda<Func<TSource, TDestination>>(block, source).Compile();
    }
}
