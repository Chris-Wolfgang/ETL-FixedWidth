# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Deprecated

### Removed

### Fixed

### Security


## [0.17.0] - 2026-12-31

### Added

- `FixedWidthMultiRecordExtractorOptions` now carries `UnmatchedLineHandling`, `MalformedLineHandling`, `SkipBlankLines`, `HeaderLineCount`, `FieldDelimiter`, `ValueParser` and `OnError`. `FixedWidthDataReaderOptions` now carries `HeaderLineCount`, `SkipItemCount`, `MaximumItemCount`, `BlankLineHandling`, `MalformedLineHandling` and `FieldDelimiter`, and a new `FixedWidthDataReader(TextReader, FixedWidthDataReaderOptions?, ILogger?)` constructor takes them. The records reject a negative count or a null parser as soon as the value is set. The matching `init` properties on the two stages are now `[Obsolete]` and still work: a value set through one wins over the options record. (#914)

### Fixed

- Binary text fields whose encoding does not produce exactly the field's byte length now raise `FieldOverflowException` routed through `ErrorPolicy`, so a record can be skipped instead of aborting the load. (#868)
- Disposing a `FixedWidthExtractor` that tracks byte offsets while it is still being enumerated now makes the next read throw `ObjectDisposedException`, as it already did without offset tracking, instead of returning lines still in the offset reader's buffer. (#944)
- `FixedWidthExtractor<TRecord>` resumed at `StartByteOffset` now keeps a U+FEFF that begins the checkpoint line, as a run from the start does. The resumed reader used to skip it as a byte-order mark, so the line parsed one character short. The fix applies to any encoding that has a preamble, including detected UTF-16 and UTF-32 files, and the resumed reader still decodes with the configured encoding itself, so its fallbacks and any overridden decoder are kept. (#929)

### Documentation

- The `FixedWidthReport.CurrentLineNumber` docs now say what it counts in each stage: physical lines in the text extractors, lines written in the loader, a record position in the binary stages, and an item count in the transformer. (#915)

### Internal

- `PackageValidationBaselineVersion` advances to 0.16.0 now that the release is on the NuGet CDN, so the next release validates its API surface against what actually shipped. The 45 `CompatibilitySuppressions.xml` entries, all CP0006 for the builder-interface members 0.16.0 added, compared against 0.15.0 and are unnecessary against 0.16.0, so the file is removed. (#921)
- The fluent path-source extractor builder creates its extractor through internal factories, so tests can check that it releases the file it opened when the extractor cannot be created. (#938)
- Remove null checks from the sealed `FixedWidthBinaryLoader` and `FixedWidthTransformer` workers that could never fire, because the base class rejects a null source first. (#939)
- Removes code that mutation testing could never tell apart from its replacement (#920). The `Expression` trees behind the field accessors and the transformer mapper no longer name their parameters. Packed-decimal encoding builds each byte directly instead of clearing the field and OR-ing nibbles in, formats the digits without a redundant `F0`, and decoding always divides by the scale power. Padding writes use `Math.Min` for chunk sizes, and the byte-counting line reader drops a disposal check that its public read methods already make. Behaviour is unchanged. (#920)
- Remove the private-constructor "exactly one source" guards that could never fire, and a redundant early dispose of the extractor's first reader when it resumes from `StartByteOffset`. (#943)

## [0.16.0] - 2026-12-26

### Breaking changes

- With a `FieldDelimiter`, a skip column is now written between delimiters like any other column (`AB|   |CD`, `   |F`) instead of with its delimiters bunched before the gap (`AB||   CD`, `|   F`). Files the library wrote before still parse; external tools that split on the delimiter now see the right columns. (#889)
- A right-aligned `Pad = '0'` field now writes a negative number sign-first (`-0042`, not `00-42`), and reading removes a non-space `Pad` character from the padded side (keeping one digit of an all-zero value), so a file the library writes reads back to the same values; a value that really ends in its pad character loses it on the round trip, as trailing spaces already do. (#890)

### Added

- The pipeline builders now expose the remaining options: `IFixedWidthExtractorBuilder<T>` gains `Schema`, `OnError`, `TrackByteOffset` and `StartByteOffset`, and `IFixedWidthLoaderBuilder<T>` gains `Schema`. A path source with byte offsets set is opened as a file stream, because offsets need a byte source. These are new members on public interfaces, so a type outside this package that implements either builder must add them (#595). (#895)

### Fixed

- With `TrackByteOffset`, a stream whose byte order mark names another encoding than the configured one (for example a UTF-16 file read with the default UTF-8) now reports byte offsets in the encoding the mark names, and a `StartByteOffset` resume decodes the rest of the file in that encoding; before, offsets were counted in the configured encoding and a resume read the wrong place. (#911)
- `FixedWidthDataReader<T>` now rejects a negative `SkipItemCount` and a `MaximumItemCount` below one with `ArgumentOutOfRangeException`, like the other stages. The counts stay `long`. When `FixedWidthMultiRecordExtractor` meets a line that matches no record type, the `InvalidDataException` message no longer includes the line, which may hold personal data; the line is in `Data["LineContent"]` (#595). (#897)
- A dry run of a pipeline that loads to a file path no longer opens the file, so it leaves an existing output file untouched instead of emptying it. (#874)
- `FixedWidthBinaryExtractorOptions`, `FixedWidthBinaryLoaderOptions`, `FixedWidthMultiRecordExtractorOptions` and `FixedWidthDataReaderOptions` now throw `ArgumentNullException` when `Encoding` is set to `null`, like the stream options records. Before, the null surfaced later as a `NullReferenceException` inside the run (#595). (#894)
- A path-sourced pipeline opens its file only when it runs, and a path sink releases its output file when the run fails to start; a dry-run loader over a `Stream` no longer writes a BOM on `Dispose`; `FixedWidthDataReader` has no current row after `Read` throws on a malformed line. (#845)
- Loaders and the transformer stop pulling upstream items once `MaximumItemCount` is reached; `TrackByteOffset` offsets count a UTF-8 BOM read with a preamble-less encoding and are absolute when the stream does not start at position 0; inherited properties use their generated accessors; `Binary`/`PackedDecimal` fields on non-numeric property types are rejected when the map is built, and an enum conversion failure is routed through `ErrorPolicy`; `ByMatchingProperties` supports struct destinations. (#846)
- `FixedWidthLoader` and `FixedWidthTransformer` no longer reject a struct record whose fields are all at their defaults as a null record. They check `item is null`, as the binary loader already did (#595). (#893)

### Documentation

- Correct XML documentation that contradicted the code: the loader's `CurrentLineNumber` timing, and qualify the options-record design references as ETL-Abstractions ADR-0009. (#843)

### Internal

- Update `Wolfgang.Etl.Abstractions`, `Wolfgang.Etl.TestKit` and `Wolfgang.Etl.TestKit.Xunit` to 0.29.0. No source or test changes were required. (#771)
- The Native AOT smoke app now runs with the source generator applied and checks the generated accessors, the binary loader and extractor, the multi-record extractor and `FixedWidthDataReader`. (#891)
- `PackageValidationBaselineVersion` advances to 0.15.0 now that the release is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#773)
- Removed the unused internal `FixedWidthMemoryExtensions.TrimMemory`; `TrimField` replaced its last caller (#867). (#902)
- Dependabot no longer bumps Microsoft.CodeAnalysis.CSharp and Microsoft.CodeAnalysis.Analyzers. The in-repo analyzer must not reference a newer Roslyn than the SDK compiler that loads it, so those packages are bumped by hand with the SDK. (#857)
- Source comments about the obsolete-member removal and the options-record derivation now name their tracking issues (#373, #486, #495; not before 2027-01-15) instead of the passed 2026-12-15 date. (#870)
- Remove the test-only progress-timer constructors and the `CreateProgressTimer` overrides from every stage; the stages now inherit the base class's progress timer unchanged, and the tests drive progress ticks through TestKit's `ManualProgressTimerCore`. (#866)

## [0.15.0] - 2026-12-07

### Breaking changes

- On .NET 6 and later, a `DateOnly` field with no `Format` is now written and read as `yyyyMMdd`, and a `TimeOnly` field as `HHmmss`, in text and binary `Text` fields. Before, they were written in the invariant culture's default pattern (`MM/dd/yyyy`, `HH:mm`) and read back through their `TypeConverter`, so a file written that way no longer reads without setting that `Format`. `HHmmss` drops fractional seconds; set a `Format` such as `HHmmssfff` to keep them. Analyzer rule `FW005` now checks those defaults against the field length, and `FW004` (no `Format`) still covers only `DateTime`, `DateTimeOffset` and `TimeSpan`. (#684)
- Binary loaders now throw (a `FieldConversionException` wrapping an `OverflowException`) when a `PackedDecimal` value has more decimal places than the field's `Scale`, instead of silently truncating the extra digits; round the value first if truncation was intended. (#737)

### Fixed

- `FixedWidthBinaryExtractor` now consults `FixedWidthBinaryExtractorOptions.ErrorPolicy` when a record fails to decode: `Skip` drops that record, counts it in `CurrentErrorItemCount` and continues, while the default policy still aborts with the `FieldConversionException`. (#738)
- `FixedWidthBinaryLoader` no longer rounds a fractional `decimal`, `double` or `float` value written to a `BinaryFieldType.Binary` field (for example `1.5m` was stored as `2`). The value is rejected with a `FieldConversionException` wrapping an `OverflowException`, which `ErrorPolicy` can skip, matching how a packed decimal with more digits than its `Scale` is rejected. (#756)
- `FixedWidthBinaryLoader` error positions (`FieldConversionException.LineNumber`, its "Record N" message, `ItemErrorContext.ItemNumber` and the null-record message) now give the record's 1-based position in the input, counting records skipped by `SkipItemCount` and by `ErrorPolicy`, as `FixedWidthLoader` and `FixedWidthTransformer` do. They were too low by the number of skipped records. (#757)
- `FixedWidthBinaryLoader` now consults `FixedWidthBinaryLoaderOptions.ErrorPolicy` when a record fails to encode: `Skip` writes nothing for that record, counts it in `CurrentErrorItemCount` and continues, while the default policy still aborts with the `FieldConversionException`. (#739)
- `FixedWidthBinaryLoader` now routes a `FieldOverflowException` (a `Text` value longer than its field) through `FixedWidthBinaryLoaderOptions.ErrorPolicy`, as `FixedWidthLoader` does: `Skip` writes nothing for that record and continues, while the default policy still aborts with the same `FieldOverflowException`. (#755)
- `FixedWidthLoader` now consults `ErrorPolicy` when a record fails to format (a value wider than its field, or an exception from the `ValueConverter`): `Skip` writes no line for that record, counts it in `CurrentErrorItemCount` and continues, while the default policy still aborts. (#740)
- `FixedWidthTransformer` now consults `FixedWidthTransformerOptions.ErrorPolicy` when the projection throws: `Skip` drops that item, counts it in `CurrentErrorItemCount` and continues, while the default policy still aborts with the projection's exception. With this, every stage in the package honours `ErrorPolicy`. (#741)

### Documentation

- The XML docs for the `DateOnly`/`TimeOnly` default formats no longer reference types that do not exist on the netstandard2.0, netstandard2.1 and net462 targets. (#753)

### Internal

- `PackageValidationBaselineVersion` advances to 0.14.0 now that the package is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#736)
- Rewrite the fractional-value check for `double` / `float` values in binary integer fields as a single comparison of the fractional part's magnitude (clears two S1244 analyzer alerts); behaviour is unchanged. (#764)

## [0.14.0] - 2026-11-23

### Added

- `FixedWidthBinaryExtractor` and `FixedWidthBinaryLoader` now throw `FieldConversionException` with the record number, the field's byte offset (new `FieldConversionException.ByteOffset`), the property name and the original error as `InnerException` when a field cannot be decoded or encoded; this changes the exception type from the bare `FormatException` / `OverflowException` / `ArgumentException` thrown before, so catch blocks for those types must catch `FieldConversionException` instead. (#732)
- `[FixedWidthBinaryField]` gains `Format` so binary `Text` fields mapped to `DateTime`, `DateTimeOffset` or `TimeSpan` (and any `IFormattable`) can be written and read back; a temporal text field without a `Format` now fails at map build with a message naming the property. (#700)
- Wolfgang.Etl.FixedWidth now also targets net11.0, and its unit tests run on it. The repository builds with the .NET 11 SDK (global.json); no target framework is removed. (#669)
- The net8.0 and net10.0 assemblies declare `IsAotCompatible` / `IsTrimmable`: the record-type generic parameters and `Type` parameters carry `[DynamicallyAccessedMembers(PublicProperties | PublicParameterlessConstructor)]`, so a trimmed or Native AOT app keeps the members the mapper reads. A consumer that forwards its own unannotated generic `T` into these types gets IL2091 in a trimmed build until it annotates `T` the same way. See ADR 0005. (#358)
- `FixedWidthValueParser` now returns `object?`, so a custom parser can return `null` for a field with no value without a null-forgiving `!`; code that assigns the result to a non-nullable `object` may see new nullable warnings. (#586)

### Fixed

- Analyzer FW005 now compares the minimum written width of a `Format` pattern with the field length instead of the pattern length, so quoted literals and escapes no longer cause false positives and standard single-character specifiers are no longer misjudged. (#698)
- Binary stages now validate the record layout when the map is built - binary integer length (1-8 bytes), non-negative `Scale`, and public getter/setter - with errors that name the type and property, and `FixedWidthBinaryLoader` no longer requires a parameterless constructor on the record type. (#699)
- `FixedWidthBinaryLoader` now honours `SkipItemCount` and `MaximumItemCount`, and rejects a null record with an `InvalidOperationException` instead of a `NullReferenceException`. (#586)
- `[FixedWidthField(Format = ...)]` is now honoured when parsing `DateOnly` and `TimeOnly` (net6.0 and later), so loader output written with a compact format such as `yyyyMMdd` can be read back by the extractor. (#697)
- A record type with no `[FixedWidthField]` properties now throws `InvalidOperationException` (naming the type and mentioning attribute trimming) from the text extractor, loader and data reader instead of silently yielding default records or writing blank lines. (#694)
- `FixedWidthExtractor` and `FixedWidthMultiRecordExtractor` now consult the configured `ErrorPolicy` when `MalformedLineHandling` is `ThrowException` (the default, whose default policy still aborts), so a caller-supplied `ErrorPolicy` such as `Skip` is honoured instead of ignored. (#702)
- `FixedWidthExtractor` and `FixedWidthMultiRecordExtractor` no longer read (and discard) one extra line when `MaximumItemCount` is reached, so `CurrentByteOffset` is an exact checkpoint after a capped run and no record is lost on resume. (#692)
- The accessor source generator no longer emits uncompilable code for struct records, types with `required` members, or properties named with a C# keyword; those shapes now fall back to the reflection path (structs and `required` types) or are emitted with an escaped identifier (keyword names). (#691)
- `FixedWidthLoader` no longer leaves a truncated, unterminated line in the output when a field of a record fails mid-write (for example a `FieldOverflowException`); each line is formatted in a buffer and written only once every field has succeeded. (#696)
- `PackedDecimal` (COMP-3) decoding now rejects a sign nibble below 0xA with `FormatException`, and encoding no longer writes negative zero (`0x0D`) for a value that truncates to zero. (#695)
- Struct (`record struct`) record types now work with the text and binary extractors: the factory and field setters operate on the boxed instance, so fields are no longer lost, and the misleading "no public parameterless constructor" error is gone. (#701)
- `FixedWidthTransformer.ByMatchingProperties()` no longer throws for same-named properties that need a conversion (`int` to `int?`, value type to `object`) and ignores static properties and indexers. (#693)

### Documentation

- README, the DocFX getting-started guide and the `FixedWidthSchemaBuilder` example configure extractors through the options records instead of the deprecated object-initializer setters. (#586)
- XML documentation now matches the code: skipped and rejected records are counted in `CurrentRejectedItemCount`, `FieldAlignment.Right` is not a numeric default, and the binary / multi-record options records describe their standalone shape. (#586)

### Internal

- Updated Wolfgang.Etl.Abstractions, Wolfgang.Etl.TestKit and Wolfgang.Etl.TestKit.Xunit to 0.27.0 (src, tests and examples); no API or behaviour change. Built with warnings as errors and the unit suite passes on net10.0, net8.0 and net48. (#705)
- Updated Wolfgang.Etl.Abstractions, Wolfgang.Etl.TestKit and Wolfgang.Etl.TestKit.Xunit to 0.28.0 (src, tests and examples). The 0.28.0 breaking change (Faulty doubles no longer count the failing item) does not affect this repository, which uses none of them. (#714)
- `PackageValidationBaselineVersion` advances to 0.13.0 now that the package is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#519)
- The doc-example test helper enumerates regex matches with an indexed loop instead of a LINQ cast call, clearing a RedundantEnumerableCastCall finding that the previous OfType rewrite re-created, and compiling without nullable warnings on netcoreapp3.1. Test-only; no library change. (#710)
- Source formatting follows the repository conventions (three blank lines between members, Allman argument lists and throws); no behaviour change. (#586)
- Removed four InspectCode findings without behaviour change: BinaryFieldMap collects its attributed properties in a loop instead of a LINQ pipeline needing null-forgiving operators (S8969), and two test helpers were tidied (S9415, RedundantEnumerableCastCall). (#710)
- The library now builds against Microsoft.Extensions.Logging.Abstractions, System.Diagnostics.DiagnosticSource and Microsoft.Bcl.AsyncInterfaces 10.0.14 and Wolfgang.Etl.Abstractions 0.26.1 (patch updates); no API or behaviour change. (#625)
- The fluent pipeline path source and sink (`FixedWidthExtractor<T>(path)` / `FixedWidthLoader<T>(path)`) open their `StreamReader` / `StreamWriter` with the same 64 KB buffer the extractor and loader Stream constructors use, instead of the 1 K-char default. (#586)
- Test projects use one xunit runner / coverlet / Test SDK version per target-framework slot, the src project drops properties `Directory.Build.props` already sets, and the FW003-FW008 analyzer rules are recorded as shipped in 0.9.0. (#586)
- FixedWidthSchemaBuilder now resolves its property selector with Wolfgang.Etl.Abstractions PropertySelector.Resolve instead of a private copy; the same selectors are accepted and rejected (ArgumentException), only the exception message text comes from Abstractions. (#706)
- Regenerated .github/requirements/semgrep.txt so the OpenTelemetry packages move to 1.45.2 (GHSA-mf5v-w3w3-f6cg), and restored the mcp==1.30.0 override: Dependabot had bumped it to 2.3.0 in semgrep-overrides.txt, but mcp 2.x removed mcp.server.fastmcp, which semgrep imports, so semgrep crashes under it. CI tooling only; no library change. (#711)
- net5.0, net6.0 and net7.0 builds now take the span-based (allocation-free) numeric, date and padding paths that were gated on net8.0; the binary field map is built once per record type; empty value-type fields reuse one boxed default per type. (#586)
- Tests use the TestKit TestLoader<T> in place of a hand-written counting loader and SynchronousProgress in place of a private progress double; the test that only exercised the removed double is gone. No library change. (#707)

## [0.13.0] - 2026-09-22

### Added

- The base-stage `ReportingInterval` / `MaximumItemCount` / `SkipItemCount` setters are deprecated fleet-wide in favour of the options record, and `IncrementCurrentItemCount(int)` / `IncrementCurrentSkippedItemCount(int)` are available to derived stages. (#443)
- `FixedWidthMultiRecordExtractor` gains a `(TextReader, options, logger)` constructor ([ETL-Abstractions ADR-0009](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/adr/0009-options-record-for-stage-configuration.md)); see **Fixed** below for how the three binary / multi-record options records carry their base configuration in this release. New `FixedWidthTransformerOptions` record and `FixedWidthTransformer(transform, options, logger)` constructor for the same reason. (#443)

### Fixed

- `FixedWidthBinaryExtractorOptions`, `FixedWidthBinaryLoaderOptions` and `FixedWidthMultiRecordExtractorOptions` carry `ReportingInterval` / `MaximumItemCount` / `SkipItemCount` / `ErrorPolicy` themselves instead of deriving from the Abstractions base records, so a caller compiled against 0.12.0 that uses a `with` expression on them keeps working on net462 / net481 / netstandard2.0 (deriving is scheduled for the 2026-12-15 wave, #373). (#485)
- Ship `net5.0`, `net6.0` and `net7.0` assemblies: the `netstandard2.0` build, loaded beside the `net5.0`+ `Wolfgang.Etl.Abstractions` asset, would throw `MissingMethodException` on any write to an inherited options-record property (`IsExternalInit` modreq mismatch). Each runtime now gets an assembly compiled against its matching Abstractions asset. (#374)

### Internal

- Built against Wolfgang.Etl.Abstractions / ErrorPolicies / TestKit / TestKit.Xunit 0.26.0 (trim- and native-AOT-compatible on net8.0+; no API change from 0.25.0), so the package now requires Abstractions 0.26.0 or later. (#500)
- The `(reader|writer, logger = null)` and `(…, options = null, …)` constructor defaults on `FixedWidthExtractor`, `FixedWidthLoader` and `FixedWidthTransformer` stay as shipped in 0.12; dropping them (S3427) rewrites recorded public signatures and is scheduled for the 2026-12-15 wave (#495), with the rule silenced for those three files until then. The RS0026 justifications from the overload review remain. (#479)
- The `ProgressReporting` and `SkipAndMax` examples pass `FixedWidthExtractorOptions<T>` instead of setting the deprecated base setters (CS0618). (#480)
- S1133 ("remove this deprecated code someday") is off for the src project in its own `.editorconfig`: every `[Obsolete]` member is a deliberate marker for the 2026-12-15 removal wave (#373). (#478)
- Src doc/comment clean-up: `FixedWidthLoader.IsDryRun` gets a real summary (it is not inherited), two rationale comments are reworded so Sonar stops reading them as code, the `NullCoalescing…` guard names the right inspection id, and the empty `FixedWidthTransformerOptions` record and the `[Flags]` zero member carry justified suppressions. (#481)
- Tests/benchmarks: two duplicate tests merged into their twins (S4144), the fuzz `Drain` helper awaits the enumeration once (S5034), and `BenchmarkScratch` carries a justified S5443 suppression. (#482)
- The options constructor assigns the stage's backing fields directly instead of going through the deprecated setters, so the `CS0618` suppressions that covered those writes are gone. The only validating setter (`StartByteOffset`) was already guarded on the record's init accessor, so no record change was needed; the four `ResolvedEncoding` observation reads stay as the issue scopes. (#441)
- Internal field-parsing helper is now annotated as returning a nullable `object?` instead of null-forgiving `null!`; no behaviour change.
- Record the compiler-synthesized members of the shipped records in `PublicAPI.Shipped.txt` (per-TFM files for the covariant `<Clone>$` lines); they were public all along, no surface change. (#375)
- Review polish: `TryParseLine` declares its nullable out-parameter with `[MaybeNullWhen(false)]`, member spacing is normalised, and binary Text fields now encode non-string property values with the invariant culture (they previously used the current culture, so a `decimal` in a Text field could carry a locale-specific separator into the record).


## [0.12.0] - 2026-09-16

### Added
- **The options records inherit the Abstractions 0.24 base records** ([ETL-Abstractions ADR-0009](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/adr/0009-options-record-for-stage-configuration.md)):
  `FixedWidthExtractorOptions<TRecord> : ExtractorOptions` and `FixedWidthLoaderOptions : LoaderOptions` (the
  `*StreamOptions` records inherit through them). `ReportingInterval`, `MaximumItemCount`, `SkipItemCount` and
  `ErrorPolicy` are configured through the same record as every fixed-width setting and applied by the base
  constructor, so one object configures the whole stage.
- **Options records for the extractor and loader** ([ETL-Abstractions ADR-0009](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/adr/0009-options-record-for-stage-configuration.md), first half of #341; Chris-Wolfgang/ETL-Abstractions#455).
  `FixedWidthExtractorOptions<TRecord>` carries the twelve parsing settings (`MalformedLineHandling`,
  `BlankLineHandling`, `LineFilter`, `RecordValidator`, `OnError`, `ValueParser`, `HeaderLineCount`,
  `FieldSeparator`, `FieldDelimiter`, `Schema`, `TrackByteOffset`, `StartByteOffset`);
  `FixedWidthLoaderOptions` carries the seven formatting settings (`ValueConverter`, `HeaderConverter`,
  `WriteHeader`, `IsDryRun`, `FieldSeparator`, `FieldDelimiter`, `Schema`). Both are `{ get; init; }`
  records whose invalid values are rejected from the `init` accessor. New constructors
  `FixedWidthExtractor<T>(TextReader, FixedWidthExtractorOptions<T>, ILogger?)` and
  `FixedWidthLoader<T>(TextWriter, FixedWidthLoaderOptions, ILogger?)` accept them; the `Stream`
  constructors accept the derived `FixedWidthExtractorStreamOptions<TRecord>` /
  `FixedWidthLoaderStreamOptions`, which add `Encoding`. The existing setters are deprecated in this
  same release — see *Deprecated* below for the migration guidance.

### Changed
- `Wolfgang.Etl.Abstractions` 0.23.4 → 0.24.0 (`Wolfgang.Etl.TestKit` / `.TestKit.Xunit` for the test project and
  examples). The dry-run contract test returns to the TestKit base, now non-generic.
- **Binary-only break on `net462`, `net481` and `netstandard2.0`:** because the options records now have a base
  record, the compiler-synthesized `<Clone>$` method (what a `with` expression calls) returns `ExtractorOptions` /
  `LoaderOptions` on targets without covariant returns. Source compiles unchanged; an assembly compiled against an
  earlier build of these records on one of those targets that uses `with` must be rebuilt
  (`CompatibilitySuppressions.xml`).
- **`Encoding` moved from the base options records to the new `*StreamOptions` records.** The shipped
  `FixedWidthExtractorOptions` (non-generic) and `FixedWidthLoaderOptions` carried only `Encoding` and were
  accepted only by the `Stream` constructors. The loader record's name is now the shape-agnostic base, and
  the extractor record became generic (its `RecordValidator` is typed over `TRecord`). Migration is a
  one-word rename: `new FixedWidthLoaderOptions { Encoding = x }` → `new FixedWidthLoaderStreamOptions { Encoding = x }`,
  `new FixedWidthExtractorOptions { Encoding = x }` → `new FixedWidthExtractorStreamOptions<T> { Encoding = x }`.
  A `TextReader`/`TextWriter` caller can no longer set an `Encoding` at all — it was inert there.

### Deprecated

- **The 20 configuration setters — 13 on `FixedWidthExtractor<T>`** (`MalformedLineHandling`, `BlankLineHandling`,
  `LineFilter`, `RecordValidator`, `OnError`, `ValueParser`, `HeaderLineCount`, `FieldSeparator`, `FieldDelimiter`,
  `Schema`, `TrackByteOffset` and two more) **and 7 on `FixedWidthLoader<T>`** (`ValueConverter`, `HeaderConverter`,
  `WriteHeader`, `IsDryRun`, `FieldSeparator`, `FieldDelimiter`, `Schema`) — are `[Obsolete]` on the **setter
  accessor**, so reads stay warning-free, pointing at the member of the same name on
  `FixedWidthExtractorOptions<T>` / `FixedWidthLoaderOptions`, passed to the constructor (#354). The fluent builders
  were rewritten onto the records, so `EtlPipeline` callers are unaffected. Nothing is removed in this release;
  removal is tracked in #342.

- **Binary-compatibility overloads without deprecation.**
  `FixedWidthExtractor<T>(TextReader)`, `FixedWidthLoader<T>(TextWriter)` and
  `FixedWidthTransformer<TSource, TDestination>(Func<TSource, TDestination>)` are restored, but
  deliberately **not** `[Obsolete]`. Unlike the other compatibility overloads here, the call each
  one serves — `new X(reader)` — is still correct, idiomatic code with nothing to migrate to, so a
  deprecation warning would be noise. They are marked
  `[EditorBrowsable(EditorBrowsableState.Never)]` instead, the usual treatment for an overload that
  exists only to keep already-compiled assemblies loading.

- **The `Encoding` properties on `FixedWidthBinaryExtractor<T>`, `FixedWidthBinaryLoader<T>`,
  `FixedWidthMultiRecordExtractor` and `FixedWidthDataReader<T>`** are `[Obsolete]` rather than
  removed, so 0.10.x source keeps compiling.

  Resolution rule: **options win when supplied; the property is the fallback when they are not.**
  The two cannot conflict in existing code, because the options constructor did not exist before
  0.11.0 — a caller was necessarily using the property.

  ```csharp
  new X(stream) { Encoding = latin1 }                 // property honoured
  new X(stream, new XOptions { Encoding = latin1 })   // supported route
  new X(stream, new XOptions { Encoding = latin1 }) { Encoding = Encoding.ASCII }   // options win
  ```

  The value is resolved at the point of use, not captured in the constructor. That is load-bearing:
  an `init` property is assigned *after* the constructor body runs, so capturing it there would read
  the default and silently ignore whatever the caller set — the exact inert-property failure this
  release set out to remove. Two of these properties were already inert on part of their own
  surface: `FixedWidthDataReader<T>` said so in its XML doc, and `FixedWidthMultiRecordExtractor`
  had the same silent gap. They are now honoured only where they mean something.

  Three tests pin the rule, including the case that fails if the value is captured early.

- **The pre-0.11.0 `Stream` constructors are `[Obsolete]` rather than removed.** On
  `FixedWidthBinaryExtractor<T>`, `FixedWidthBinaryLoader<T>`, `FixedWidthMultiRecordExtractor` and
  `FixedWidthDataReader<T>`:

  ```csharp
  X(Stream stream, ILogger<X> logger)                                    // obsolete
  X(Stream stream, XOptions? options = null, ILogger<X>? logger = null)  // use this
  ```

  and on `FixedWidthExtractor<T>` / `FixedWidthLoader<T>`, which additionally took a loose encoding:

  ```csharp
  X(Stream stream, Encoding encoding)                                    // obsolete
  X(Stream stream, ILogger<X> logger, Encoding encoding)                 // obsolete
  X(Stream stream, XOptions? options = null, ILogger<X>? logger = null)  // use this
  ```

  Passing a `null` encoding to the obsolete overloads still means "use the default", as it did when
  the parameter was declared `Encoding? encoding = null`.

  These carry the **pre-0.11.0 binary signatures**, so already-compiled consumers keep working and
  get a deprecation warning instead of a `MissingMethodException`. PackageValidation suppressions
  drop from **95 to 55**.

  Note there is deliberately no one-argument `X(Stream)` overload: 0.10.1 never emitted such a
  signature. `new X(stream)` compiled to `.ctor(Stream, ILogger)` with `null` baked in at the
  caller's compile time, so the two-argument shim is what restores compatibility. Adding a
  one-argument overload would carry no compatibility value and would make `new X(stream)` — still
  the correct call — emit a deprecation warning.

  For the same reason `(TextReader)` / `(TextWriter)` are **not** restored: reinstating them would
  make `new X(reader)` warn. Those two signatures, the replaced `Encoding` properties, and
  `FixedWidthTransformer<TSource, TDestination>(Func<TSource, TDestination>)` remain recorded as
  intentional breaks.

  The obsolete overloads deliberately declare **no default arguments**. That is what keeps
  `new X(stream)` unambiguous: an exact-arity candidate beats one that needs default-argument
  substitution, so the call binds the obsolete overload with a warning. Giving them defaults
  instead produces `CS0121` and breaks `new X(stream)` outright — worse than removing them.

  One consequence while they exist: `new X(stream, logger: log)` binds the obsolete overload. Pass
  `options: null` explicitly to reach the new constructor. Both go away when these are removed.

### Removed
- `FixedWidthLoader<TRecord>` no longer implements `ISupportDryRun`; ETL-Abstractions removes the interface in
  its next release (Chris-Wolfgang/ETL-Abstractions#457). `IsDryRun` is configured through
  `FixedWidthLoaderOptions`; the property's setter remains for now and is deprecated with the rest in #341's
  second half.

## [0.11.0] - 2026-08-27

Constructor configuration is now uniform across the package: every `Stream`-based constructor takes
an options record, and the logger is always the last, optional parameter.

**This release is binary-compatible with 0.10.1.** It began as a breaking change — nineteen removed
members — and every one of them was subsequently restored as a compatibility overload or a
deprecated property. `dotnet pack` records **zero** `PackageValidation` suppressions against the
0.10.1 baseline, and `CompatibilitySuppressions.xml` has been deleted because there is nothing left
to suppress. Existing compiled assemblies continue to load; existing source continues to compile,
with deprecation warnings where an old style has a supported replacement.

### Added

- **Options records for every `Stream`-based constructor** — `FixedWidthExtractorOptions`,
  `FixedWidthLoaderOptions`, `FixedWidthBinaryExtractorOptions`, `FixedWidthBinaryLoaderOptions`,
  `FixedWidthMultiRecordExtractorOptions` and `FixedWidthDataReaderOptions`, each carrying an
  `Encoding` property. Defaults are declared on the property initializers — `Encoding.UTF8`
  everywhere except the binary types, which keep `Encoding.ASCII` — so no constructor body can
  diverge from them. Omitting the options object gives the same result: the constructors resolve
  `options ?? new FixedWidthXxxOptions()`.

  The `TextReader`/`TextWriter` constructors deliberately take **no** options. A caller-supplied
  reader or writer already carries its own encoding, so the setting would be inert there.

- **`FixedWidthReportOptions` record and a `FixedWidthReport(FixedWidthReportOptions)`
  constructor.** The two positional constructors differed only by whether the two extractor-only
  counts appeared *in the middle* of the argument list, and four of the five parameters are `int`.
  Naming each count at the call site removes the standing risk of transposing them. Every member
  defaults to zero, so a loader states three counts instead of passing two explicit zeroes
  positionally.

- **A trailing optional logger on `FixedWidthTransformer<TSource, TDestination>`**, both on the
  public constructor and on the internal timer-injecting one. It was the only type in the package
  that accepted no logger at all. The transformer now emits Information-level started/completed
  records mirroring `FixedWidthExtractor<T>`, so a pipeline's middle stage is no longer silent in
  logs that show its extract and load stages.

  Adding the parameter changes the emitted signature, so this is a binary — not source — break,
  recorded as intentional alongside the others in this release.

- **A trailing optional logger on the internal timer-injecting constructors** of
  `FixedWidthBinaryExtractor<T>` and `FixedWidthBinaryLoader<T>`. They previously took a timer but
  no logger, so a test could inject one or the other but not both.

- **`FixedWidthMultiRecordExtractor(Stream, IProgressTimer, ILogger<...>? = null)`** (internal).
  The `Stream` shape previously had no timer-injecting constructor, so only the `TextReader` shape
  could be tested with a deterministic timer.

### Changed

- **`logger` is now optional on the `(TextReader, ILogger<T>)` / `(TextWriter, ILogger<T>)`
  constructors**, defaulting to `NullLogger.Instance` rather than throwing `ArgumentNullException`.
  The parameter list is unchanged, so the emitted signature is identical and this is not a binary
  breaking change.

- **Every type now has a single initialization path.** `FixedWidthExtractor<T>`,
  `FixedWidthLoader<T>`, `FixedWidthMultiRecordExtractor` and `FixedWidthDataReader<T>` previously
  assigned their shared fields independently in each constructor. They now chain into one private
  constructor that assigns them in exactly one place. No API or behavior change — this closes the
  gap that produced two shipped defects elsewhere in the fleet, including this package's own
  internal constructor that hard-coded UTF-8 while its public counterpart honored the caller's
  encoding.

### Deprecated

- **The two positional `FixedWidthReport` constructors** — `(int, int, long)` and
  `(int, int, int, int, long)` — are `[Obsolete]` in favour of the `FixedWidthReportOptions`
  overload. They still work and remain under test; they are scheduled for removal in a future
  release. All six in-package call sites have moved to the new constructor.

### Removed

- **Breaking.** Six superseded constructors on `FixedWidthExtractor<T>` and `FixedWidthLoader<T>`
  (#332):

  - `(Stream, ILogger<T>, Encoding? = null)` — logger in the middle
  - `(Stream, Encoding? = null)` — loose encoding parameter
  - `(TextReader)` / `(TextWriter)` — subsumed by the optional-logger overload

  Deleting them is **source-compatible**: existing calls rebind to the surviving constructors.
  It is a **binary** break, because optional-argument defaults are baked in at the caller's compile
  time, so already-compiled consumers must be recompiled.

  They were briefly marked `[Obsolete]` instead. That was reverted: the superseded constructor won
  overload resolution for the simplest call, so obsoleting it warned every caller writing perfectly
  correct new code, and — with `TreatWarningsAsErrors` — broke them outright.

### Fixed

- **`netcoreapp3.1` and `net5.0` were running zero tests.** Both slots reported
  *"No test is available"* and contributed nothing, while `dotnet test` exited non-zero with **no
  reported failures** — so a green-looking local run said nothing about those two frameworks.

  `xunit.runner.visualstudio` **2.8.2 ships `build`/`lib` assets for `net462` and `net6.0` only**, so
  neither slot resolved a test adapter. The runner is now pinned per slot: **2.4.5** (the newest 2.x
  that still ships a `netcoreapp3.1` asset, which `net5.0` also consumes) for those two frameworks,
  2.8.2 everywhere else, both capped below `3.0.0` since runner 3.x drops these frameworks outright.

  Restores **695** tests on `netcoreapp3.1` and **700** on `net5.0`. Test-infrastructure only — no
  product code, no API change.

- **A null `Stream` passed to `FixedWidthExtractor<T>` or `FixedWidthLoader<T>` reported the wrong
  parameter name.** Both types route their two input shapes through one private constructor, and a
  null stream fell through to the reader/writer branch — so the `ArgumentNullException` named
  `reader` or `writer`, parameters the caller never passed, contradicting the documented contract.

  Each constructor now null-checks its own source before delegating. Caught in review of the
  single-initialization-path change earlier in this release, which introduced it;
  `FixedWidthDataReader<T>` already did this correctly.

- **`FixedWidthMultiRecordExtractor` had the same defect by a different route.** Its private core
  checked for both sources being null and reported `reader` unconditionally, so a null `Stream`
  was misnamed there too. Fixed the same way.

  Each private core also keeps an explicit both-sources-null guard, throwing
  `InvalidOperationException` rather than `ArgumentNullException` — at that point neither parameter
  name is the one the caller passed, and naming one arbitrarily is the defect being guarded against.
  It cannot fire through the public or internal surface; it exists so a constructor added later that
  forgets its own null check fails loudly at construction. Reached by reflection in tests so the
  guard is verified rather than merely asserted.

### Security

## [0.10.1] - 2026-08-18

Maintenance release: dependency refresh, build cleanup, and CI-noise hardening. **No
public-API change** — `PublicAPI.Shipped.txt` picks up nullability annotations that were
missing on symbols shipped in 0.10.0, but the compiled surface itself is unchanged; this
is a drop-in bump.

### Changed

- Bumped the `Wolfgang.Etl.Abstractions` family to **0.23.1**
  (`Wolfgang.Etl.Abstractions` for `src/`, and the test-only
  `Wolfgang.Etl.TestKit` / `Wolfgang.Etl.TestKit.Xunit` — including the `examples/`
  projects). Security + test-code-hardening release; no shipped-API change.
  Pinned at 0.23.1 rather than 0.23.2 pending the perf-regression investigation
  tracked at Chris-Wolfgang/ETL-Abstractions#427 — downstream `LoaderBenchmarks`
  file-write benchmarks regressed 2-4x on 0.23.2 (a bisect cleared at 0.23.1);
  will bump back to 0.23.2 or later once the upstream fix lands.
- Refreshed the remaining NuGet references to their latest patch/minor
  (`Meziantou.Analyzer`, `Roslynator.Analyzers`, `SonarAnalyzer.CSharp`,
  `Microsoft.SourceLink.GitHub`, `Microsoft.NET.Test.Sdk` net8.0+ pin,
  `Microsoft.Bcl.AsyncInterfaces`, `Microsoft.Extensions.Logging.Abstractions`,
  `System.Diagnostics.DiagnosticSource`).
- Gated the `Microsoft.CodeAnalysis.PublicApiAnalyzers` PackageReference on
  `Exists('PublicAPI.*.txt')` so the analyzer runs only in projects that opt in
  (fleet parity with `repo-template`); test / example / benchmark projects no
  longer pay for RS0016 / RS0037 they can't satisfy.
- Filled in the missing nullability annotations on the ~108 shipped members in
  `src/Wolfgang.Etl.FixedWidth/PublicAPI.Shipped.txt`. Metadata-only correction
  — the compiled surface already had those annotations from 0.10.0; only the
  tracking file was behind.

### Fixed

- MSB3277 `System.Collections.Immutable` conflict from the
  `Wolfgang.Etl.FixedWidth.Analyzers` `ProjectReference` on `net6.0` /
  `netcoreapp3.1` in the test project ([#311]). `ReferenceOutputAssembly` is
  now conditional on the TFM: `true` only on `net8.0+` (where
  `FixedWidthFieldAnalyzerTests` / `FixedWidthAccessorGeneratorOutputTests`
  instantiate the analyzer / generator types directly), `false` on older TFMs
  where those tests are `#if`'d out and the runtime closure would clash with
  the framework's own 6.x reference. `OutputItemType="Analyzer"` still runs
  the generator + FW0NN diagnostics at compile time on every TFM.

### Security

- Reduced the Scorecard code-scanning alert count from 95 → 0 ([#307]):
  SHA-pinned every previously-tag-only GitHub Action across all 19 workflow
  files (fleet convention `action@<sha> # vX`), version-pinned
  `pip install semgrep`, and added a `jq`-based SARIF-filter step in
  `scorecard.yaml` that drops `DangerousWorkflowID` /
  `BranchProtectionID` / `CodeReviewID` / `CIIBestPracticesID` /
  `FuzzingID` — plus the `PinnedDependenciesID` sub-checks for
  `nugetCommand not pinned` and `pipCommand not pinned` — before the
  code-scanning upload. Full rationale documented inline in `scorecard.yaml`.
  The scorecard.dev score published to the transparency log (README badge)
  still counts every check; only the code-scanning-tab noise is trimmed. A
  regression to an unpinned `@vN` action ref (`gitHubAction not pinned by
  hash`) still fires.
- Reduced the InspectCode code-scanning alert count from 1,232 → 0 ([#307])
  via scope-local `.editorconfig` files under `tests/`, `benchmarks/`,
  `examples/`, `src/Wolfgang.Etl.FixedWidth/`, and
  `src/Wolfgang.Etl.FixedWidth.Analyzers/` (each rule silenced with an
  inline rationale, matching the Try-Pattern peer's noise-floor profile),
  plus per-call-site `#pragma warning disable X` / `// ReSharper disable
  once X` annotations at the ~30 legitimate src false-positives with the
  rationale on the same line. No solution-wide `src/` silences.

## [0.10.0] - 2026-08-14

### Changed

- Adopted **ETL core 0.22.0** — `Wolfgang.Etl.Abstractions` 0.21.0 -> 0.22.0, along with the test-only
  `Wolfgang.Etl.TestKit` / `Wolfgang.Etl.TestKit.Xunit` references (including the `examples/`
  projects, which were still pinned to the pre-fold TestKit 0.14.0). 0.22.0 is the release in which
  the TestKit packages were folded into the ETL-Abstractions repository and now build and ship from
  there. The public API of all four core packages is unchanged.
- Inherited from Abstractions 0.22.0: the `await foreach` sites in `ExtractorBase` and
  `TransformerBase` now use `ConfigureAwait(false)`, removing a sync-over-async deadlock risk for
  consumers on the `net462` and `netstandard2.0` targets that drive the pipeline from a
  synchronization context. No behavioural change on the modern targets.

## [0.9.0] - 2026-08-12

Compile-time tooling (a source generator for Native-AOT-friendly field accessors and a
Roslyn analyzer for layout mistakes), multi-record-type routing, an `IDataReader`,
byte-offset checkpoint/resume, and COBOL binary field support. Additive public API — no
breaking changes.

### Added

- Binary / mainframe field support ([#21]): `FixedWidthBinaryExtractor<TRecord>` and
  `FixedWidthBinaryLoader<TRecord>` read and write fixed-length **binary** records (no newline
  delimiters — each record is a fixed number of bytes) over a `Stream`, decoding/encoding COBOL
  `COMP-3` packed-decimal and `COMP` binary-integer fields alongside text (a round-trip is
  symmetric). Fields are declared with the new
  `[FixedWidthBinaryField(index, byteLength, BinaryFieldType, Scale/Signed)]` attribute
  (byte-based, type-driven); text fields use the extractor/loader's `Encoding` init property (ASCII
  default; set a code-page encoding for EBCDIC). Both take an optional `ILogger` as the last ctor
  argument. Unsigned `COMP` fields (`Signed = false`) decode over the
  full unsigned range: an 8-byte value above `Int64.MaxValue` maps cleanly to a `ulong` property,
  and overflows (throws) rather than wrapping negative if the target property is signed. A
  `COMP-3` field with a fractional part (`Scale > 0`) mapped to an integral property throws rather
  than silently rounding it away (map it to a `decimal`/floating-point property, or declare
  `Scale = 0`). The existing text extractor and loader are unchanged.
- `FixedWidthDataReader<TRecord>` — a forward-only, read-only `IDataReader` over a
  fixed-width source, with the layout taken from `TRecord`'s `[FixedWidthField]`
  attributes. It serves each field value directly from the parsed line — **no
  `TRecord` is allocated per row** — the optimal shape for `SqlBulkCopy`,
  `DataTable.Load`, and other ADO.NET consumers that would otherwise discard a POCO
  per row. Supports the extractor's configuration (`HeaderLineCount`,
  `SkipItemCount`, `MaximumItemCount`, `BlankLineHandling`, `MalformedLineHandling`,
  `FieldDelimiter` — all `init`-only, set in the object initializer), typed accessors, and
  `GetSchemaTable()` ([#26]).
- Byte-offset checkpoint / resume on `FixedWidthExtractor<T>` ([#31]): opt in with
  `TrackByteOffset = true` and read `CurrentByteOffset` after each record to persist a
  checkpoint; on restart, set `StartByteOffset` to that value to seek straight to the next
  unread line and skip the millions of records already processed. Terminators (`\n`, `\r`,
  `\r\n`), multi-byte UTF-8, and a leading byte-order mark are all counted exactly, so a
  saved offset is a precise byte position. Tracking is opt-in (it wraps the reader in a
  byte-counting decoder) and requires the `Stream` constructor — a seekable stream for
  resume; the default read path is unchanged. On resume, header lines are not re-skipped
  and `SkipItemCount` applies from the resumed position. `CurrentLineNumber` is exposed for
  diagnostics independent of checkpointing.
- `FixedWidthMultiRecordExtractor` — reads a file that interleaves **multiple record types**
  (a mainframe header/detail/trailer batch, for example) and yields each line as the
  concrete POCO it maps to. Register one rule per type with
  `.When(line => line[0] == 'D', typeof(DetailRecord))`; the first matching predicate
  wins. Lines that match no rule are handled per `UnmatchedLineHandling` (throw or skip)
  or routed to a fallback type via `.Otherwise(...)`. Each record type keeps its own
  independent `[FixedWidthField]` layout, and the extractor shares the family's
  `HeaderLineCount`, `FieldDelimiter`, `ValueParser`, `SkipItemCount`/`MaximumItemCount`,
  malformed-line dead-lettering (`OnError`), and progress reporting. Its configuration
  properties are `init`-only — set them in the object initializer, so config is fixed for
  the run ([#19]).
- Trailer record-count validation guidance and a runnable `MultiRecordTrailer` example —
  once multiple record types can be routed ([#19]), verifying a trailer's declared record
  count and control total against what was read is ordinary application logic, needing no
  new API ([#25]).
- Compile-time field-mapping source generator ([#13]): a new analyzer package,
  `Wolfgang.Etl.FixedWidth.Analyzers`, ships inside this NuGet and — for every type with
  `[FixedWidthField]` properties — emits a factory plus direct-access getter/setter
  delegates and registers them from a module initializer. The runtime prefers these over
  the previous `Expression.Compile`d delegates, removing the last `RequiresDynamicCode`
  code path so extraction and loading are **Native AOT and trimming compatible**, with no
  per-type startup JIT cost. It requires no code changes — keep decorating POCOs with
  `[FixedWidthField]`. Types the generator cannot handle (generic, inaccessible, or on
  `net462`/`netstandard2.0` where module initializers do not exist) transparently fall
  back to the reflection path, so behaviour is identical either way. Groundwork for the
  Native AOT support tracked by [#12].
- Compile-time layout diagnostics ([#27]): the `Wolfgang.Etl.FixedWidth.Analyzers` package
  now also ships a Roslyn analyzer that flags `[FixedWidthField]` mistakes in the IDE and
  the build, before the code runs — **FW003** (error) duplicate column index, **FW004**
  (warning) a `DateTime`/`DateTimeOffset`/`TimeSpan` field with no `Format` (which throws at
  runtime), **FW005** (warning) a `Format` pattern wider than the field, **FW007** (warning)
  a mapped property with no public setter, and **FW008** (info) one with no public getter.
  (The issue's FW001/FW002 — overlapping/gapped byte positions — do not apply to this
  library's index-based model, where positions are derived and contiguous by construction
  and gaps are declared explicitly with `[FixedWidthSkip]`; FW006 is deferred as too
  heuristic to flag without false positives.)

### Changed

### Deprecated

### Removed

### Fixed

### Security

## [0.8.0] - 2026-08-07

Code-first schema building, error dead-lettering, and zero-config metrics.
Additive public API — no breaking changes.

### Added

- `FixedWidthSchemaBuilder<T>` — define a fixed-width layout with a fluent,
  type-safe code API (`.Field(r => r.Name, index, length, …)` / `.Skip(index, length)`
  / `.Build()`) instead of `[FixedWidthField]` attributes, for record types you
  cannot decorate or layouts built at runtime. Assign the resulting
  `FixedWidthSchema` to the new `FixedWidthExtractor<T>.Schema` /
  `FixedWidthLoader<T>.Schema` property to override attribute resolution; a
  built schema is equivalent to (and introspectable like) an attribute-resolved
  one ([#23]).
- Malformed-line handling now flows through the Abstractions #84 policy. `FixedWidthExtractor`
  overrides `OnItemError` to translate the existing `MalformedLineHandling` knob (`Skip` → skip,
  `ThrowException` → abort) and calls the base `HandleItemError`, so a genuine parse failure is
  counted in `CurrentErrorItemCount` and surfaced in the pipeline's `ErrorItemCount` — kept
  distinct from `RecordValidator` business rejects (which `CurrentRejectedItemCount` counts).
  `MalformedLineHandling.ReturnDefault` recovers before the give-up decision, so it never enters
  the error policy. Part of #29.
- `OnError` dead-letter sink (`Action<FixedWidthError>?`) on `FixedWidthExtractor<T>`: each record
  that fails to parse is reported as a `FixedWidthError` (1-based `ItemNumber`, `RawContent`,
  `Exception`) instead of only aborting. With `MalformedLineHandling.Skip` it is capture-and-continue;
  even on the default `ThrowException` the failure is reported before the throw. `RecordValidator`
  business rejects are **not** reported here (they are not parse errors). Closes #29.
- Native-AOT / trim-compatibility smoke test ([#153]): a `PublishAot` console
  consumer (`tests/AotSmoke`) exercises every public path against a concrete
  record type and asserts the results, and the `aot-smoke.yaml` workflow
  publishes it on Linux and runs the native binary so an AOT/trim regression
  fails before merge. The `Expression.Compile` accessor sites carry documented
  `IL3050` suppressions — under Native AOT they fall back to the interpreter, so
  the library runs correctly (without JIT speed). **Known limitation surfaced by
  the smoke:** attribute-based mapping reads `[FixedWidthField]` by reflection,
  and Native-AOT trimming strips those attribute instances unless the record's
  assembly is rooted (`TrimmerRootAssembly`) — a consumer using attribute mapping
  under AOT must root its record types today; removing that need is the
  source-generated-accessors follow-up.
- Concurrency / race-condition stress suite ([#147]):
  `tests/Wolfgang.Etl.FixedWidth.Tests.Concurrency` asserts correctness under
  contention — concurrent first-use of the process-global caches (`FieldMap`
  cache, `FixedWidthTransformer` static property-mapper), racing disposal, and
  cross-thread cancellation mid-enumeration. A weekly `concurrency.yaml` sweep
  cranks the iteration budget up via `STRESS_ITERATIONS`. (Coyote is not used —
  its `IAsyncEnumerable` support is rough and its CLI is net8-only; the xunit
  stress suite is the gate.)
- Sustained-load GC / allocation profiling ([#152]): `tools/GcProfile` runs
  extract → transform → load in a tight loop for a configurable duration and
  reports allocated bytes per record and gen2 collections per million records.
  A monthly `gc-profile.yaml` sweep gates the run against `docs/gc-baseline.json`
  — a per-record allocation jump (hot-path regression) or gen2 promotion
  (retention leak) fails the job. Complements the per-call allocation snapshot in
  `docs/ALLOCATION-PROFILE.md` (#157).
- Shadow-testing sample workloads ([#140]): `samples/ShadowWorkloads` runs
  realistic end-to-end scenarios (streaming round trip, reformat transform,
  pipeline composition) that double as usage documentation. A nightly
  `shadow.yaml` measures per-scenario latency + allocation and gates the result
  against `docs/shadow-baseline.json` — allocation is the hard gate (a >50% jump
  fails); latency is advisory (reported, not gated, since shared-runner wall-clock
  is too noisy to fail on reliably).

### Changed

- The #30 metrics no longer run unless a listener is subscribed to the
  `Wolfgang.Etl.FixedWidth` meter. The extract/load loop samples the instruments'
  `Enabled` state **once per operation** and executes no metric code when nothing
  is listening — removing the always-on per-line/per-record overhead that made
  extraction ~1.5–1.95× slower in 0.7.0 — with **no public API and no opt-in
  flag** (zero-config, consistent with the rest of the ETL family) ([#275]).
- Bumped `Wolfgang.Etl.Abstractions` 0.17.0 → 0.21.0 (and `Wolfgang.Etl.TestKit`
  0.10.0 → 0.14.0), adopting the renamed
  `EtlPipelineProgress.{Extracted,Loaded,Error}ItemCount` counters (formerly
  `Records{Extracted,Loaded,Errored}`). The loader and transformer
  now honor an already-cancelled `CancellationToken` before consuming their
  source — a pre-cancelled `LoadAsync` / `TransformAsync` reads nothing — matching
  the extractor and the TestKit base cancellation contract.

### Deprecated

### Removed

### Fixed

### Security

- Consumer-side reproducible-build verification ([#165]): each release now
  attaches a `reproducible-build-manifest.json` (expected per-framework assembly
  SHA-256 hashes + the exact toolchain), and `docs/REPRODUCIBLE-BUILD.md` plus a
  README "Verify the build" section document how a third party rebuilds the tag,
  compares hashes, files a discrepancy, and publishes an independent verification
  attestation.

## [0.7.0] - 2026-07-24

Pipeline composition and observability. Additive — no breaking changes.

### Added

- Fixed-width source factories and sink terminators for the generic `EtlPipeline`
  fluent chain: `EtlPipeline.Create().FixedWidthExtractor<T>(path | stream | reader | extractor)`
  and `… .FixedWidthLoader<T>(path | stream | writer)`. The returned
  `IFixedWidthExtractorBuilder<T>` / `IFixedWidthLoaderBuilder<T>` expose every
  extractor/loader setting as inline fluent methods (`HeaderLineCount`,
  `MalformedLineHandling`, `FieldDelimiter`, `Encoding`, `WriteHeader`,
  `ValueConverter`, `IsDryRun`, …). Path-based factories own the file stream they
  open and dispose it after the run (success or failure); caller-supplied
  streams/readers/writers are left open. Requires `Wolfgang.Etl.Abstractions`
  0.16.0 ([#253]).
- Built-in `System.Diagnostics.Metrics` instrumentation on the extractor and
  loader, emitted from the meter **`Wolfgang.Etl.FixedWidth`**: counters
  `wolfgang.etl.fixedwidth.items.extracted` / `.items.loaded` / `.items.skipped`
  / `.lines.read` and the histogram `wolfgang.etl.fixedwidth.operation.duration`
  (ms). Every measurement is tagged `etl.operation` (`extract`/`load`) and
  `etl.record_type`. Zero-config — subscribe with OpenTelemetry
  (`AddMeter("Wolfgang.Etl.FixedWidth")`) or a `MeterListener`; a no-op with no
  listener registered ([#30]).

## [0.6.0] - 2026-07-18

Layout introspection and format transformation. Additive — no breaking changes.

### Added

- `FixedWidthSchema.For<T>()` / `For(Type)` — a read-only view over the resolved
  field layout: `Fields`, `ExpectedLineWidth`, `TotalColumnCount`, `FieldCount`,
  `SkipCount`. Each `FixedWidthFieldInfo` exposes the name, position range, length,
  column index, type, alignment, pad, format, header, and `NumberStyles`; skipped
  columns carry `IsSkip` and `SkipMessage`. Useful for generating documentation,
  building validation tooling, or debugging a mapping ([#22]).
- `FixedWidthSchema.ToDiagram()` — renders the resolved layout as a human-readable
  text table for logging, tickets, and documentation ([#24]).
- `FixedWidthTransformer<TSource, TDestination>` — projects one fixed-width layout
  to another in a single streaming pass (the transform stage of an
  extract → transform → load pipeline), via a projection constructor or the
  `ByMatchingProperties()` same-name auto-mapping factory ([#14]).

## [0.5.1] - 2026-07-17

Quality, supply-chain, and CI hardening. **No public API or runtime behaviour
changes** — the shipped library is unchanged from 0.5.0.

### Security

- Release packages now carry a keyless **SLSA build-provenance attestation**
  (via `actions/attest-build-provenance`), verifiable with
  `gh attestation verify <package> --owner Chris-Wolfgang`. `SECURITY.md` gains a
  "Release path & compromise scope" appendix and documents the verification
  procedure ([#148], [#161]).
- Added **PackageValidation** as a release gate that diffs each pack against the
  previously published version and fails on an ABI break ([#146]).

### Changed

- Internal quality and CI hardening only, with no change to shipped code:
  `CultureInfo` invariance test matrix ([#155]), CsCheck property-based fuzz
  suite ([#139]), Verify snapshot tests ([#150]), and an XML-doc `<example>`
  API-rot guard ([#151]); CI additions — workflow-security via actionlint +
  zizmor ([#163]), OSSF Scorecard ([#162]), transitive-dependency license audit
  ([#158]), Semgrep SAST ([#141]), build-reproducibility verification ([#156]),
  and a cross-platform / ARM64 differential ([#149]); and new documentation —
  Architecture Decision Records ([#160]), a major-version migration-guide
  convention ([#159]), and an allocation-profile snapshot ([#157]).

## [0.5.0] - 2026-07-16

### Added

- Optional `Encoding` parameter on the `Stream`-based constructors of
  `FixedWidthExtractor` and `FixedWidthLoader`. Defaults to `Encoding.UTF8`
  (non-breaking); pass e.g. `new UTF8Encoding(false)` to write without a BOM,
  or a code-page encoding for EBCDIC/mainframe data ([#16]).
- `NumberStyles` property on `[FixedWidthField]` controlling how a numeric field
  is parsed during extraction. Defaults to `null`, using the target type's
  natural style — `Integer` for integral types, `Number` for
  `decimal`/`double`/`float` (matching `int.Parse` / `decimal.Parse`, parsed with
  `InvariantCulture`). Set it explicitly — e.g. `NumberStyles.Currency` — to
  accept currency symbols, scientific notation, or parenthesized negatives ([#9]).
- `RecordValidator` callback on `FixedWidthExtractor` (`Func<TRecord,
  ValidationResult>?`) invoked after a record is parsed but before it is
  yielded. Return `ValidationResult.Accept()`, `.Skip(reason)` (rejects the
  record), or `.Stop(reason)` (ends extraction). Defaults to `null` (no
  validation) ([#18]).
- Line-accounting counters on `FixedWidthExtractor` (surfaced on
  `FixedWidthReport`): `CurrentRejectedItemCount` (records dropped by
  `MalformedLineHandling.Skip` or `RecordValidator.Skip`) and
  `CurrentFilteredLineCount` (non-record lines: headers, the separator, blank
  lines dropped per `BlankLineHandling`, `LineFilter`-skipped lines, and the
  early-termination trigger line). Together they close the line accounting:
  `CurrentLineNumber = CurrentItemCount + CurrentSkippedItemCount +
  CurrentRejectedItemCount + CurrentFilteredLineCount` ([#18]).

### Changed

- `CurrentSkippedItemCount` now counts **only** records skipped by the
  `SkipItemCount` budget. Records discarded by `MalformedLineHandling.Skip`
  now increment the new `CurrentRejectedItemCount` instead — a behavior change
  from 0.4.0, where they counted toward `CurrentSkippedItemCount` ([#18]).
- Numeric fields are now parsed with the target type's natural `NumberStyles`
  (`Integer` / `Number`) by default, consistently across every target framework,
  configurable via `[FixedWidthField(NumberStyles = …)]`. Previously net8.0+
  parsed with `NumberStyles.Any` and .NET Framework / netstandard used
  `TypeConverter.ConvertFromInvariantString`. As a result, currency symbols,
  scientific notation, and parenthesized negatives no longer parse by default —
  opt in per field with an explicit `NumberStyles` ([#9]).

## [0.4.0] - 2026-07-14

### Added

- `FixedWidthLoader<TRecord>` now implements `ISupportDryRun`. Set `IsDryRun`
  to `true` to run the full pipeline — enumerate the source, evaluate
  `SkipItemCount` / `MaximumItemCount`, increment progress counters, fire the
  progress-timer callback, and validate field widths — without writing anything
  to the output fixed-width stream ([#197]).

## [0.3.0] - 2026-07-13

### Added

- `CompressedStreams` example demonstrating GZip and Brotli round trips
  (load to and extract from a compressed stream), plus documentation in the
  README and the DocFX examples guide ([#32]).

### Changed

- Reuse the cached `TypeConverter` across the nullable-unwrap recursion in the
  value parser, avoiding a redundant per-value `TypeDescriptor.GetConverter`
  lookup for nullable `TypeConverter`-backed fields. Behavior is unchanged
  ([#208]).
- Internal maintenance (no public-API or runtime-behavior change): corrected
  stale and empty XML-doc comments, and applied small source simplifications —
  shared buffered reader/writer construction helpers on the `Stream`
  constructors and reuse of the precomputed header label ([#207], [#209]).

## [0.2.3] - 2026-07-06

### Changed

- Dependabot bump: dotnet-dependencies group (7 packages).

## [0.2.2] - 2026-06-27

### Changed

- Upgraded to `Wolfgang.Etl.Abstractions` 0.14.1. The base extractor/loader now
  implement `IDisposable`/`IAsyncDisposable`; `FixedWidthExtractor` and
  `FixedWidthLoader` drop their hand-rolled dispose interface and chain
  `base.Dispose(disposing)`. Public surface is unchanged apart from the
  inherited dispose members.

### Added

- Canonical maintenance round (no public-API or runtime-behavior change):
  CodeQL `security-extended` query pack, `PublicApiAnalyzers` with
  `PublicAPI.Shipped.txt`/`PublicAPI.Unshipped.txt`, SourceLink + deterministic
  CI builds + `.snupkg` symbol packages + complete NuGet metadata, a Stryker
  mutation-testing workflow, and a release-time docs-build verification job.

### Fixed

- Pinned `AssemblyVersion` to `1.0.0.0` as a binding-stability baseline so
  .NET Framework consumers do not need binding redirects on every patch bump;
  `FileVersion`/`InformationalVersion` carry the real release version.
- Documentation corrections: package is now linked as published on NuGet.org,
  and the target-framework references match the shipped TFMs.

### Removed

- Internal cleanup (no public-API or behavior change): dropped the unused
  segment-formatting path from the line parser — superseded by the
  allocation-free direct-write path — and removed template-scaffolding leftovers.

## [0.2.1] - 2026-05-09

### Changed

- Span-based field writes and `DateTime` parsing on the hot path, cutting
  writer allocations by roughly 42–49% and `DateTime` load allocations by ~26%
  with no change to output bytes ([#84]).

### Added

- BenchmarkDotNet → gh-pages benchmark-chart workflow ([#83]).
- Tests covering the new span-based write paths ([#86]).

## [0.2.0] - 2026-04-28

### Changed

- **Breaking:** dropped the `TProgress` generic parameter; progress is now
  reported through the fixed `FixedWidthReport` type ([#60]).
- **Breaking:** removed the two-parameter `(stream/reader/writer, logger)`
  constructors in favor of a consistent constructor set ([#62]).

### Added

- `SECURITY.md` and security-hardened CI workflows.

### Fixed

- Analyzer errors surfaced by updated Roslynator, SonarAnalyzer, and Meziantou
  ([#49]).

## [0.1.0] - 2026-03-24

### Added

- Initial release: `FixedWidthExtractor<TRecord>` and `FixedWidthLoader<TRecord>`
  for streaming extraction and loading of fixed-width text via
  `IAsyncEnumerable<T>`, built on `Wolfgang.Etl.Abstractions`.
- Attribute-based field mapping (`[FixedWidthField]`, `[FixedWidthSkip]`) with
  configurable alignment and padding, header handling, and custom value
  parsers/converters.
- `ILogger` support and `Stream` constructor overloads with a 64 KB buffer.
- Compiled-delegate field mapping (replacing reflection) and span-based numeric
  parsing for reduced allocations.
- Nine runnable example console apps covering the major features.

[#139]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/139
[#141]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/141
[#146]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/146
[#148]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/148
[#149]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/149
[#150]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/150
[#151]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/151
[#155]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/155
[#156]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/156
[#157]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/157
[#158]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/158
[#159]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/159
[#160]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/160
[#161]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/161
[#162]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/162
[#163]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/163
[#14]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/14
[#19]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/19
[#22]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/22
[#24]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/24
[#25]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/25
[#23]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/23
[#21]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/21
[#30]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/30
[#31]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/31
[#12]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/12
[#13]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/13
[#27]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/27
[#140]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/140
[#147]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/147
[#152]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/152
[#153]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/153
[#165]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/165
[#253]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/253
[#26]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/26
[#275]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/275
[Unreleased]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.15.0...HEAD
[0.15.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.10.1...v0.11.0
[0.10.1]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.10.0...v0.10.1
[0.10.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.2.3...v0.3.0
[0.2.3]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.2.2...v0.2.3
[0.2.2]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/compare/v.0.1.0...v0.2.0
[0.1.0]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/releases/tag/v.0.1.0
[#32]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/32
[#49]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/49
[#60]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/60
[#62]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/62
[#83]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/83
[#84]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/84
[#9]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/9
[#16]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/16
[#18]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/18
[#86]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/86
[#197]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/197
[#207]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/207
[#208]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/208
[#209]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/pull/209
[#307]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/307
[#311]: https://github.com/Chris-Wolfgang/ETL-FixedWidth/issues/311
