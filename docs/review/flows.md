# Review flow map — ETL-FixedWidth

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

The library builds on ETL-Abstractions (`ExtractorBase`, `LoaderBase`, `TransformerBase`, `EtlPipeline`), so invariants I1–I4 are the ETL-Abstractions ones applied to this repo's workers; I5–I11 are specific to fixed-width text and binary records.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | src | `src/` (the library and the `Wolfgang.Etl.FixedWidth.Analyzers` analyzer / source generator) | 83 | 14.3k |
| 2 | tests | `tests/` (unit, concurrency, fuzz, snapshot, SourceLink, AOT smoke) | 65 | 16.7k |
| 3 | examples-docs | `examples/`, `samples/`, `benchmarks/`, `tools/`, `docs/`, `docfx_project/`, `changelog/`, `assets/`, root `*.md`, `LICENSE` | 108 | 9.1k |
| 4 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.slnx`, `*.slnx.DotSettings`, `coverlet.runsettings`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`) | 73 | 16.1k |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | count-exact | `IncrementCurrentItemCount` / `IncrementCurrentSkippedItemCount` run exactly once per record. `SkipItemCount` and `MaximumItemCount` are honoured exactly (0, `int.MaxValue`, beyond the input). Header lines, blank lines, filtered lines (`LineFilter`), rejected records (`RecordValidator`) and malformed lines each land in exactly one counter (`CurrentFilteredLineCount`, `CurrentRejectedItemCount`, skipped/error counts), and `CurrentLineNumber` matches the physical line. |
| I2 | cancel | A cancelled token stops extraction/loading promptly and surfaces as `OperationCanceledException`; no read or write continues after the call returns, and the output is not left half-flushed in a way the docs don't describe. |
| I3 | progress | `FixedWidthReport` values are monotonic, the final report reflects the true end state on success, failure and cancellation, and progress ticks come from the base class's timer (tests drive it through TestKit's `ManualProgressTimerCore`). |
| I4 | cleanup-ownership | Stream constructors create an internal reader/writer with `leaveOpen: true` and dispose only what they created; `TextReader` / `TextWriter` constructors never dispose the caller's object. The internal `StreamWriter` is flushed at the end of `LoadWorkerAsync`. `FixedWidthDataReader.Close` / `Dispose` release the same way. |
| I5 | layout-exact | Field index/length from `FixedWidthFieldAttribute`, `FixedWidthSkipAttribute` gaps, `FieldDelimiter` and `FieldSeparator` produce exactly the widths `FieldMap` / `ColumnLayout` describe. Skip gaps emit space placeholders, delimiter counts never go negative, and a written line parses back to the same record (round-trip). |
| I6 | overflow-and-malformed | A value wider than its field follows the chosen converter (`FixedWidthConverter.Strict` throws `FieldOverflowException`, `Truncate` cuts). A short or bad line follows `MalformedLineHandling` / `BlankLineHandling` and raises the documented exception (`LineTooShortException`, `MalformedLineException`, `FieldConversionException`) with line number and field context. The per-item `ErrorPolicy` (`OnItemError`) and `OnError` callback see each failure once. |
| I7 | culture-invariant | Parsing (`FixedWidthConverter.DefaultParser`, `ParseValue`) and formatting (`ConvertToString`, `ResolveFormat`) use `CultureInfo.InvariantCulture` and the field's `Format`, never the thread culture; `NumberStyles` and date/time formats behave the same under any `CurrentCulture`. |
| I8 | encoding-and-offset | The `Encoding` passed to a Stream constructor is used for both reading and writing, BOM handling matches the docs, and `CurrentByteOffset` (via `ByteCountingLineReader`) is the byte position of the next unread line, so resuming with `StartByteOffset` neither skips nor repeats a record and does not re-skip headers. Non-seekable streams reject `StartByteOffset` clearly. |
| I9 | binary-codec | `PackedDecimal` (COMP-3) and `BinaryInteger` (big-endian only, signed/unsigned) encode and decode symmetrically, reject out-of-range values and bad nibbles, and `BinaryFieldMap` record lengths match the attributes. |
| I10 | aot-trim | `[DynamicallyAccessedMembers(TrimmedMembers.Record)]` annotations are truthful; reflection goes through `TrimSafeReflection` or the generated accessors in `GeneratedAccessorRegistry`; the AOT smoke app publishes and runs with no trim warnings. Generator output and analyzer diagnostics (FW003–FW005, FW007, FW008; there is no FW006) agree with what the runtime `FieldMap` accepts. |
| I11 | api-tfm | Every public-surface change is tracked in the PublicAPI files (shared, `legacy`, `modern`) and is compatible with the package-validation baseline; behaviour is the same on every target framework (net462 … net11.0, netstandard2.0), with polyfills in `Properties/` matching the BCL. |
| I12 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing; coverage, mutation, benchmark, GC-profile and shadow-workload floors read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Extract text records | `FixedWidthExtractor<TRecord>` ctors (`Stream`+`Encoding`, `TextReader`, options) → `ExtractWorkerAsync` → header skip / `LineFilter` / blank-line handling → `FixedWidthLineParser.ParseLine` → `FieldMap.GetResult` → `FixedWidthConverter.ParseValue` / `ValueParser` → `RecordValidator` → `IncrementCurrentItemCount` → caller enumeration | I1 I2 I5 I6 I7 I10 |
| F2 | Load text records | `FixedWidthLoader<TRecord>` ctors → `LoadWorkerAsync` → `WriteHeader` / `WriteSeparator` (header, `FieldSeparator`, `FieldDelimiter`) → `FixedWidthLineParser.WriteRecord` → `ValueConverter` (`Strict` / `Truncate`) and `HeaderConverter` → `IsDryRun` → flush | I1 I2 I4 I5 I6 I7 |
| F3 | Checkpoint and resume | `FixedWidthExtractorOptions.TrackByteOffset` / `StartByteOffset` → seekable-stream check → `ByteCountingLineReader` → `CurrentByteOffset` per record → new extractor resumed at the saved offset | I1 I8 I2 |
| F4 | Multi-record files | `FixedWidthMultiRecordExtractor.When(predicate, type)` / `Otherwise(type)` → `ExtractWorkerAsync` → rule match per line → per-type `FieldMapResult` → `OnItemError` / `UnmatchedLineHandling` | I1 I6 I7 I10 |
| F5 | Binary records | `FixedWidthBinaryExtractor` / `FixedWidthBinaryLoader` (+ options) → `BinaryFieldMap` / `BinaryRecordMap` / `BinaryFieldDescriptor` → `PackedDecimal` and `BinaryInteger` codecs → counts and progress | I1 I2 I4 I9 |
| F6 | Transform | `FixedWidthTransformer<TSource, TDestination>` (projection ctor or `ByMatchingProperties`) → `TransformWorkerAsync` → counts and progress | I1 I2 I3 I10 |
| F7 | IDataReader bridge | `FixedWidthDataReader<TRecord>` → `Read` → `GetValue` / typed getters / `GetOrdinal` / `GetSchemaTable` → `Close` / `Dispose` (used by bulk-copy consumers) | I4 I6 I7 |
| F8 | Schema and builder | `FixedWidthSchemaBuilder<T>.Skip` / `Build` and `FixedWidthSchema.For` / `ToDiagram` → `Schema` option on extractor/loader → same layout as the attribute path | I5 I10 |
| F9 | Pipeline extensions | `EtlPipelineFixedWidthExtensions.FixedWidthExtractor` / `FixedWidthLoader` (path, `Stream`, reader/writer) → `FixedWidthExtractorBuilder` / `FixedWidthLoaderBuilder` (`Encoding`, `HasHeader`, `FieldDelimiter`, `IsDryRun`, …) → `Through` / `To` / `RunAsync` / `AsAsyncEnumerable`; builder-opened files are disposed | I2 I3 I4 I8 |
| F10 | Progress, errors and telemetry | `CreateProgressTimer` (inherited from the base class) → `CreateProgressReport` → `FixedWidthReport`; `OnItemError` → `ErrorPolicy`; `FixedWidthMetrics` counters and `DurationScope`; `ILogger` events | I1 I3 I6 |
| F11 | Accessor generation and analyzers | `FixedWidthAccessorGenerator` emits registrations → `GeneratedAccessorRegistry.RegisterFactory` / `RegisterGetter` / `RegisterSetter` → `FieldMap` lookup; `FixedWidthFieldAnalyzer` diagnostics FW003–FW005, FW007, FW008 | I10 I5 |
| F12 | Packaging and release | `Directory.Build.*` → csproj (analyzer packed into the library package) → PublicAPI analyzers → package-validation baseline → SourceLink / reproducible build → `release.yaml` | I11 I12 |
| F13 | CI gates | `pr.yaml` stages 1–5 (Linux, Windows, macOS, ARM64) and coverage gate, `build-pr.ps1`, `tfm-parity.ps1`, stryker, fuzz, concurrency, AOT smoke, snapshot, cross-platform differential, shadow workloads, GC profile, benchmarks and `regression-gate.py`, CodeQL / Semgrep / DevSkim / gitleaks, protected-files guard | I12 I11 |
