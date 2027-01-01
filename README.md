# Wolfgang.Etl.FixedWidth

Extractor and Loader for reading and writing fixed width files and text streams

[![NuGet](https://img.shields.io/nuget/v/Wolfgang.Etl.FixedWidth.svg?logo=nuget&label=NuGet)](https://www.nuget.org/packages/Wolfgang.Etl.FixedWidth/)
[![Downloads](https://img.shields.io/nuget/dt/Wolfgang.Etl.FixedWidth.svg?logo=nuget&label=downloads)](https://www.nuget.org/packages/Wolfgang.Etl.FixedWidth/)
[![PR build](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/ETL-FixedWidth/pr.yaml?branch=main&event=push&label=PR%20build&logo=github)](https://github.com/Chris-Wolfgang/ETL-FixedWidth/actions/workflows/pr.yaml)
[![release](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/ETL-FixedWidth/release.yaml?label=release&logo=github)](https://github.com/Chris-Wolfgang/ETL-FixedWidth/actions/workflows/release.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![.NET](https://img.shields.io/badge/.NET-Multi--Targeted-purple.svg)](https://dotnet.microsoft.com/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/Chris-Wolfgang/ETL-FixedWidth)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/Chris-Wolfgang/ETL-FixedWidth/badge)](https://scorecard.dev/viewer/?uri=github.com/Chris-Wolfgang/ETL-FixedWidth)

---

## 📦 Installation

```bash
dotnet add package Wolfgang.Etl.FixedWidth
```

**NuGet Package:** [Wolfgang.Etl.FixedWidth on NuGet.org](https://www.nuget.org/packages/Wolfgang.Etl.FixedWidth/)

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

The licenses of the NuGet packages this library depends on are listed in `THIRD-PARTY-NOTICES.md` at the root of the published `.nupkg`. The release workflow generates it from the package's dependency closure (`scripts/third-party-notices.ps1`), so it always matches the version you install. The License audit workflow uploads the same file as an artifact on every run.

---

## 📚 Documentation

- **GitHub Repository:** [https://github.com/Chris-Wolfgang/ETL-FixedWidth](https://github.com/Chris-Wolfgang/ETL-FixedWidth)
- **API Documentation:** https://Chris-Wolfgang.github.io/ETL-FixedWidth/
- **Formatting Guide:** [README-FORMATTING.md](docs/README-FORMATTING.md)
- **Contributing Guide:** [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 🚀 Quick Start

### Extraction — Reading a Fixed-Width File

Define a POCO with `[FixedWidthField]` attributes, then read records with `await foreach`:

```csharp
using Wolfgang.Etl.FixedWidth;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;

// 1. Define the record class.
public class PersonRecord
{
    [FixedWidthField(0, 10)]
    public string FirstName { get; set; } = string.Empty;



    [FixedWidthField(1, 10)]
    public string LastName { get; set; } = string.Empty;



    [FixedWidthField(2, 3, Alignment = FieldAlignment.Right, Pad = '0')]
    public int Age { get; set; }
}

// 2. Create the extractor (accepts any TextReader or Stream).
var reader = new StringReader
(
    "Alice     Anderson  025\n" +
    "Bob       Baker     042\n" +
    "Charlie   Clark     033"
);

var extractor = new FixedWidthExtractor<PersonRecord>(reader);

// 3. Iterate records asynchronously.
await foreach (var person in extractor.ExtractAsync(CancellationToken.None))
{
    Console.WriteLine($"{person.FirstName} {person.LastName}, Age {person.Age}");
}

// Output:
//   Alice Anderson, Age 25
//   Bob Baker, Age 42
//   Charlie Clark, Age 33
```

### Loading — Writing a Fixed-Width File

```csharp
var writer = new StringWriter();
var loader = new FixedWidthLoader<PersonRecord>(writer);

// LoadAsync accepts an IAsyncEnumerable<PersonRecord>; `sourceItems` is any
// async sequence of records (for example, the output of a FixedWidthExtractor).
await loader.LoadAsync(sourceItems, CancellationToken.None);

Console.WriteLine(writer.ToString());
// Output:
//   Alice     Anderson  025
//   Bob       Baker     042
//   Charlie   Clark     033
```

For file-based I/O, use the `Stream` constructor which creates a 64 KB buffered reader/writer for improved throughput:

```csharp
// Extraction from a file
await using var readStream = File.OpenRead("people.dat");
using var extractor = new FixedWidthExtractor<PersonRecord>(readStream);

// Loading to a file
await using var writeStream = File.Create("output.dat");   // File.OpenWrite would not truncate an existing file
using var loader = new FixedWidthLoader<PersonRecord>(writeStream);
```

Because the `Stream` constructors accept any `Stream`, compression works out of the box — wrap the file stream in a `GZipStream` or `BrotliStream` to read or write compressed fixed-width data (common for mainframe `.gz` exports) without a decompressed copy on disk:

```csharp
// Extraction from a GZip-compressed file
await using var readStream = File.OpenRead("people.dat.gz");
await using var readGzip = new GZipStream(readStream, CompressionMode.Decompress);
using var extractor = new FixedWidthExtractor<PersonRecord>(readGzip);

// Loading to a GZip-compressed file
await using var writeStream = File.Create("output.dat.gz");
await using var writeGzip = new GZipStream(writeStream, CompressionLevel.Optimal);
using var loader = new FixedWidthLoader<PersonRecord>(writeGzip);
```

See the [CompressedStreams](examples/CompressedStreams) example for a complete GZip and Brotli round trip.

### Controlling line endings

`FixedWidthExtractor` reads any line ending automatically — `\n`, `\r`, or `\r\n` — so no configuration is needed for input.

For **output**, the loader writes each record with its `TextWriter`'s newline. To force a specific ending regardless of the platform you run on — for example, a downstream mainframe or FTP consumer that requires Unix `\n` — pass a `TextWriter` with the `NewLine` you want:

```csharp
// Force Unix (LF) line endings, even on Windows
await using var stream = File.Create("output.dat");
await using var writer = new StreamWriter(stream) { NewLine = "\n" };
using var loader = new FixedWidthLoader<PersonRecord>(writer);

await loader.LoadAsync(records, CancellationToken.None);
```

`NewLine` accepts any string (`"\n"`, `"\r\n"`, or a custom terminator). The default is `Environment.NewLine`.

### Checkpoint and resume (large files)

Processing a multi-GB fixed-width export can take a while; if the pipeline crashes at record 5,000,000 you don't want to re-read from the top. Opt in to byte-offset tracking, persist `CurrentByteOffset` after each record, and resume from the saved position with `StartByteOffset`:

```csharp
// First run — checkpoint after each record
await using var stream = File.OpenRead("huge.dat");
using var extractor = new FixedWidthExtractor<Record>
(
    stream,
    new FixedWidthExtractorStreamOptions<Record> { TrackByteOffset = true }
);
await foreach (var record in extractor.ExtractAsync(token))
{
    Process(record);
    SaveCheckpoint(extractor.CurrentByteOffset);   // byte position of the next unread line
}

// After a crash — seek straight to the next unread line, skipping everything already done
await using var stream = File.OpenRead("huge.dat");
using var extractor = new FixedWidthExtractor<Record>
(
    stream,
    new FixedWidthExtractorStreamOptions<Record> { StartByteOffset = LoadCheckpoint() }
);
await foreach (var record in extractor.ExtractAsync(token)) { /* only the remainder */ }
```

Terminators (`\n`, `\r`, `\r\n`), multi-byte UTF-8, and a leading byte-order mark are all counted exactly, so a saved offset is a precise byte position. Tracking is **opt-in** — it wraps the reader in a byte-counting decoder, so the default read path keeps its throughput — and requires the `Stream` constructor (seekable for resume). On resume, header lines are not re-skipped and `SkipItemCount` applies from the resumed position. `CurrentLineNumber` is available for diagnostics independently of checkpointing; after a resume it counts lines from the resumed position, not from the start of the file, so line numbers in errors are relative to the checkpoint.

### Inspecting the layout

`FixedWidthSchema.For<T>()` exposes the resolved field layout as a read-only view — useful for generating documentation, building validation tooling, or debugging a mapping. It applies the same validation as extraction, so an invalid layout (duplicate column index, a mapped field with no public setter) throws here too.

```csharp
var schema = FixedWidthSchema.For<PersonRecord>();

foreach (var field in schema.Fields)   // includes skip columns (field.IsSkip)
{
    Console.WriteLine($"{field.StartPosition}-{field.EndPosition}  {field.Name}  ({field.Length})");
}

schema.ExpectedLineWidth;   // total line width, including skipped columns
schema.TotalColumnCount;    // columns including skips
schema.FieldCount;          // mapped fields only
schema.SkipCount;           // skipped columns
```

Each `FixedWidthFieldInfo` carries `Name`, `StartPosition`/`EndPosition`, `Length`, `ColumnIndex`, `PropertyType`, `Alignment`, `Pad`, `Format`, `Header`, and `NumberStyles`. Skipped columns have `IsSkip == true` and expose a `SkipMessage` instead of a name.

`ToDiagram()` renders the layout as a text table — drop it into a log line at startup or paste it into a ticket:

```csharp
Console.WriteLine(FixedWidthSchema.For<EmployeeRecord>().ToDiagram());
```

```text
Position  Field           Type    Length  Align  Pad  Format
--------  --------------  ------  ------  -----  ---  ------
0-9       FirstName       String  10      Left   ' '
10-17     [skip]                  8
18-23     EmployeeNumber  String  6       Left   ' '

Total width: 24  |  Columns: 3 (2 fields + 1 skip)  |  Delimiter: none
```

### Defining the layout in code

When you can't decorate the record type — a third-party POCO, or a layout chosen at runtime — build the schema with `FixedWidthSchemaBuilder<T>` instead of attributes, then pass it in the extractor's or loader's options record (`FixedWidthExtractorOptions<T>.Schema` / `FixedWidthLoaderOptions.Schema`):

```csharp
var schema = new FixedWidthSchemaBuilder<CustomerRecord>()
    .Field(r => r.CustomerId, index: 0, length: 8)
    .Field(r => r.Name, index: 1, length: 30)
    .Skip(index: 2, length: 5)
    .Field(r => r.Balance, index: 3, length: 9, alignment: FieldAlignment.Right, format: "0000000.00")
    .Build();

using var extractor = new FixedWidthExtractor<CustomerRecord>
(
    reader,
    new FixedWidthExtractorOptions<CustomerRecord> { Schema = schema }
);
```

The builder uses lambda expressions for type-safe, refactor-proof property references — no magic strings. `index` is the zero-based column ordinal (the same value as `[FixedWidthField(index, length)]`); start positions are computed from the column lengths. A schema built this way is **equivalent** to one resolved from attributes: it validates the same way (duplicate index, no public setter) and is fully introspectable via `Fields` / `ToDiagram()`. A `Schema` in the options overrides any attributes on the type.

See the [SchemaBuilder](examples/SchemaBuilder) example for a runnable walk-through.

### Reading and writing binary / mainframe records

Mainframe (COBOL) files mix text with binary-encoded numeric fields — `COMP` big-endian integers and `COMP-3` packed decimals — and are **not** newline-delimited: every record is a fixed number of *bytes*, written back-to-back. Because packed-decimal and binary bytes routinely contain `0x0A`/`0x0D`, they must never be split on newlines. `FixedWidthBinaryExtractor<T>` / `FixedWidthBinaryLoader<T>` read and write these records by byte count, decoding/encoding each field per its declared type.

Declare the layout with `[FixedWidthBinaryField]` — widths are in **bytes**, and `BinaryFieldType` selects the decoding (`Text`, `Binary`, or `PackedDecimal`):

```csharp
using Wolfgang.Etl.FixedWidth;
using Wolfgang.Etl.FixedWidth.Attributes;
using Wolfgang.Etl.FixedWidth.Enums;

public class AccountRecord
{
    [FixedWidthBinaryField(0, 8, BinaryFieldType.Text)]
    public string AccountId { get; set; } = string.Empty;

    [FixedWidthBinaryField(1, 4, BinaryFieldType.Binary)]              // COMP
    public int TransactionCount { get; set; }

    [FixedWidthBinaryField(2, 5, BinaryFieldType.PackedDecimal, Scale = 2)]   // PIC S9(7)V99 COMP-3
    public decimal Balance { get; set; }
}

await using var stream = File.OpenRead("accounts.dat");
using var extractor = new FixedWidthBinaryExtractor<AccountRecord>(stream);
await foreach (var account in extractor.ExtractAsync(CancellationToken.None))
{
    // account.Balance decoded from COMP-3, account.TransactionCount from COMP
}
```

Text fields decode with the extractor/loader's encoding — **ASCII by default**. For EBCDIC data, register the code-page provider and pass the encoding (the `System.Text.Encoding.CodePages` package is only needed by consumers who use it, so it is not bundled):

```csharp
Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
using var extractor = new FixedWidthBinaryExtractor<AccountRecord>
(
    stream,
    new FixedWidthBinaryExtractorOptions { Encoding = Encoding.GetEncoding("IBM037") }
);
```

Writing is symmetric — `FixedWidthBinaryLoader<T>` encodes each field back to its `COMP`/`COMP-3`/text bytes. See the [BinaryRecords](examples/BinaryRecords) example for a runnable write → read round trip.

### Encodings, cultures and limits

- **Culture.** Parsing and formatting always use `CultureInfo.InvariantCulture`: `.` is the decimal separator. The default numeric styles for `decimal`, `double` and `float` (`NumberStyles.Number`) accept `,` as a *group* separator, so `1,234.56` parses as 1234.56 and a decimal-comma value such as `1234,56` is read as 123456 rather than rejected. For decimal-comma data such as `0001234,56`, supply a `ValueParser` (extractor) or `ValueConverter` (loader) for the affected fields:

  ```csharp
  var german = CultureInfo.GetCultureInfo("de-DE");

  var options = new FixedWidthExtractorOptions<InvoiceRecord>
  {
      ValueParser = (text, context) => context.PropertyType == typeof(decimal)
          ? decimal.Parse(text.Span.Trim(), NumberStyles.Number, german)
          : FixedWidthConverter.DefaultParser(text, context),
  };
  ```

- **Endianness.** `COMP` (`BinaryFieldType.Binary`) integers are read and written **big-endian** only, as mainframes store them. Little-endian binary integers are not supported.
- **Width units.** Text-file field widths (`[FixedWidthField(index, length)]`) count UTF-16 `char`s, not bytes. With a multi-byte encoding (UTF-8 CJK text, for example) a line's byte length differs from its character length; when a layout is defined in bytes, use the binary extractor, whose widths are always bytes. Writing is narrower: the binary loader encodes a `BinaryFieldType.Text` field to exactly its byte length and throws `FieldOverflowException` if the encoding produces more or fewer bytes, so binary text writing requires an encoding with one byte per character (ASCII, EBCDIC, ISO-8859-x), not UTF-8 multi-byte text. Like other per-record failures, this exception goes through `ErrorPolicy`, so a record can be skipped.
- **Temporal formats.** `DateTime`, `DateTimeOffset` and `TimeSpan` fields need a `Format` (e.g. `"yyyyMMdd"`, `"HHmmss"`) to be parsed. On the .NET 6+ targets `DateOnly` and `TimeOnly` honour `[FixedWidthField(Format = ...)]` when parsing as well as when writing, so loader output reads back; without a `Format` they are written and read as `yyyyMMdd` and `HHmmss` (in binary `Text` fields too). In binary records a `BinaryFieldType.Text` field takes `[FixedWidthBinaryField(..., Format = "yyyyMMdd")]`; a `DateTime` / `DateTimeOffset` / `TimeSpan` text field without a `Format` is rejected when the field map is built.

### Transforming between layouts

To reformat a fixed-width file from one layout to another — reordering, adding/removing, or format-converting fields (a common mainframe-migration task) — `FixedWidthTransformer<TSource, TDestination>` is the projection stage between an extractor and a loader:

```csharp
using var extractor   = new FixedWidthExtractor<LegacyRecord>(sourceReader);
using var transformer = new FixedWidthTransformer<LegacyRecord, ModernRecord>(
    legacy => new ModernRecord
    {
        Id   = legacy.OldId,
        Name = legacy.FullName.Trim(),
    });
using var loader      = new FixedWidthLoader<ModernRecord>(destinationWriter);

// Extract → transform → load in a single streaming pass.
var modern = transformer.TransformAsync(extractor.ExtractAsync(token), token);
await loader.LoadAsync(modern, token);
```

The projection delegate handles every reformatting case. When source and destination differ only in layout — the same property names and compatible types — use the auto-mapping factory instead of writing the copy by hand:

```csharp
using var transformer = FixedWidthTransformer<LegacyRecord, ModernRecord>.ByMatchingProperties();
```

`ByMatchingProperties()` copies every source property to the destination property of the same name and an assignable type, and requires a public parameterless constructor on the destination.

### Reading files with multiple record types

Mainframe and EDI batch files often interleave several record layouts on different lines — a header, many detail rows, and a trailer — distinguished by a discriminator character. `FixedWidthMultiRecordExtractor` routes each line to the right POCO: register one rule per type, and the first matching predicate wins.

```csharp
using var extractor = new FixedWidthMultiRecordExtractor(reader)
    .When(line => line[0] == 'H', typeof(HeaderRecord))
    .When(line => line[0] == 'D', typeof(DetailRecord))
    .When(line => line[0] == 'T', typeof(TrailerRecord));

await foreach (var record in extractor.ExtractAsync(token))
{
    switch (record)
    {
        case HeaderRecord h: /* ... */ break;
        case DetailRecord d: /* ... */ break;
        case TrailerRecord t: /* ... */ break;
    }
}
```

From a file or other `Stream`, the encoding travels on the options record (the `TextReader` form above already knows its encoding, so it takes no record):

```csharp
// The extractor never disposes a caller-supplied stream (ADR 0008), so own it here.
using var stream = File.OpenRead("batch.txt");
using var extractor = new FixedWidthMultiRecordExtractor
(
    stream,
    new FixedWidthMultiRecordExtractorOptions { Encoding = Encoding.Latin1 }
)
    .When(line => line[0] == 'H', typeof(HeaderRecord))
    .When(line => line[0] == 'D', typeof(DetailRecord))
    .When(line => line[0] == 'T', typeof(TrailerRecord));
```

Each record type keeps its own independent `[FixedWidthField]` layout. A line that matches no rule throws by default; set `UnmatchedLineHandling = UnmatchedLineHandling.Skip` on the options record to drop it, or register a catch-all type with `.Otherwise(typeof(UnknownRecord))`. Blank lines are skipped before predicates run (so a discriminator can index the line safely; set `SkipBlankLines = false` to route them), and the extractor shares the family's `HeaderLineCount`, `FieldDelimiter`, `ValueParser`, `SkipItemCount`/`MaximumItemCount`, dead-letter `OnError`, and progress reporting. All of these settings live on `FixedWidthMultiRecordExtractorOptions`, which both the `TextReader` and the `Stream` constructors take; the same-named `init` properties on the extractor itself are obsolete and go in the 2027-01-15 removal wave.

```csharp
using var extractor = new FixedWidthMultiRecordExtractor
(
    new StringReader(text),
    new FixedWidthMultiRecordExtractorOptions
    {
        HeaderLineCount = 1,
        UnmatchedLineHandling = UnmatchedLineHandling.Skip,
    }
)
    .When(line => line[0] == 'D', typeof(DetailRecord));
```

**Trailer record-count validation** falls out of this naturally: capture the trailer as it streams past, count the details, and compare — no extra API needed.

```csharp
if (trailer.RecordCount != detailCount)
    throw new InvalidDataException($"Trailer says {trailer.RecordCount}, file has {detailCount}.");
```

See the [MultiRecordTrailer](examples/MultiRecordTrailer) example for a runnable header/detail/trailer walk-through that checks both the record count and a control total.

### Composing an ETL pipeline

Rather than wiring an extractor, transformer, and loader together by hand, the whole extract → transform → load flow can be expressed as one fluent chain on the generic `EtlPipeline` (introduced in `Wolfgang.Etl.Abstractions` 0.16.0; this package builds against the version in its NuGet dependency). `FixedWidthExtractor<T>` source factories hang off `EtlPipeline.Create()` and `FixedWidthLoader<T>` sink terminators hang off the pipeline, with the extractor/loader configuration exposed as inline setters:

```csharp
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.FixedWidth;

// Fixed-width in, human-readable table out — path factories own the files they open.
await EtlPipeline
    .Create()
    .FixedWidthExtractor<PersonRecord>("people.dat")
    .FixedWidthLoader<PersonRecord>("people.txt")
    .WriteHeader(true)
    .FieldSeparator('-')
    .FieldDelimiter(" | ")
    .RunAsync();
```

Insert transform stages with `Through` — an inline `Func<IAsyncEnumerable<T>, IAsyncEnumerable<TOut>>` stage needs no reference to the operators package:

```csharp
await EtlPipeline
    .Create()
    .FixedWidthExtractor<PersonRecord>(sourceReader)
    .Through(KeepAdults)                 // a stream-to-stream transform delegate
    .FixedWidthLoader<PersonRecord>(destinationWriter)
    .RunAsync();
```

Every source and sink has **path**, `Stream`, and `TextReader`/`TextWriter` overloads (plus an existing-`FixedWidthExtractor<T>` overload). **Path** factories own the file stream they open and dispose it when the run finishes, on success or failure; caller-supplied streams, readers, and writers are always left open. The builder methods (`HeaderLineCount`, `MalformedLineHandling`, `FieldDelimiter`, `Encoding`, `WriteHeader`, `ValueConverter`, `IsDryRun`, …) map to the same-named settings of the extractor / loader options records. Since 0.16.0 that includes `Schema`, `OnError`, `TrackByteOffset` and `StartByteOffset` on the extractor builder and `Schema` on the loader builder. For a setting that has no builder method, construct the extractor with its options record and pass it to the overload that takes an existing `FixedWidthExtractor<T>`.

See the [PipelineExtensions](examples/PipelineExtensions) example for a complete, runnable walk-through.

### Error policy

Every stage also takes the per-item `ErrorPolicy` option from Wolfgang.Etl.Abstractions (`Func<ItemErrorContext, ItemErrorAction>`, set on the stage's options record). It decides what happens to one item that fails: `ItemErrorAction.Abort` (the default) rethrows the exception and stops the run; `ItemErrorAction.Skip` writes or yields nothing for that item, counts it in `CurrentErrorItemCount` and carries on. `ItemErrorContext.ItemNumber` is the item's 1-based position in the input.

```csharp
var options = new FixedWidthLoaderOptions
{
    ErrorPolicy = context =>
    {
        Console.WriteLine($"Skipping item {context.ItemNumber}: {context.Exception.Message}");
        return ItemErrorAction.Skip;
    },
};
```

What reaches the policy differs by stage:

| Stage | Failures routed through `ErrorPolicy` |
|---|---|
| `FixedWidthExtractor`, `FixedWidthMultiRecordExtractor` | Lines that fail to parse, but only while `MalformedLineHandling` is `ThrowException` (the default). `Skip` skips the line without consulting the policy, and `ReturnDefault` yields a substitute record, so the policy never sees it. `OnError` is told about every failure either way. |
| `FixedWidthLoader`, `FixedWidthTransformer` | Any exception thrown for one record (for example a `FieldOverflowException` from a value wider than its field), except cancellation. |
| `FixedWidthBinaryExtractor` | `FieldConversionException` (a field that fails to decode). |
| `FixedWidthBinaryLoader` | `FieldConversionException` (a field that fails to encode) and `FieldOverflowException` (a text value longer than its field, or text that does not encode to exactly the field's byte length). |

### Metrics and observability

The extractor and loader can emit standard [`System.Diagnostics.Metrics`](https://learn.microsoft.com/dotnet/core/diagnostics/metrics) instruments from the meter **`Wolfgang.Etl.FixedWidth`**, so throughput and error rates flow to OpenTelemetry, Prometheus, Grafana, Application Insights, or any `MeterListener`. Metrics are **zero-config**: they activate automatically when a listener subscribes to the `Wolfgang.Etl.FixedWidth` meter — there's no flag to set. When nothing is listening, the extract/load loop (sampling once per operation) runs **no** metric code at all, so telemetry adds zero overhead for callers that don't use it.

| Instrument | Type | Description |
|---|---|---|
| `wolfgang.etl.fixedwidth.items.extracted` | Counter | Items successfully extracted |
| `wolfgang.etl.fixedwidth.items.loaded` | Counter | Items successfully loaded |
| `wolfgang.etl.fixedwidth.items.skipped` | Counter | Items skipped via the skip budget |
| `wolfgang.etl.fixedwidth.lines.read` | Counter | Physical lines read (including blank/skipped) |
| `wolfgang.etl.fixedwidth.operation.duration` | Histogram (ms) | Duration of an extract/load operation |

Every measurement is tagged `etl.operation` (`extract` or `load`) and `etl.record_type` (`typeof(TRecord).Name`).

```csharp
// Subscribe once at startup — OpenTelemetry, zero per-call code; metrics turn on automatically:
builder.Services.AddOpenTelemetry()
    .WithMetrics(m => m.AddMeter("Wolfgang.Etl.FixedWidth"));
```

See the [Metrics](examples/Metrics) example for a runnable `MeterListener` walk-through.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Attribute-based field mapping** | `[FixedWidthField(index, length)]` maps properties to columns by index and width |
| **Skip columns** | `[FixedWidthSkip(index, length)]` declares columns in the file that are not mapped to any property |
| **Alignment and padding** | `Alignment = FieldAlignment.Left\|Right` with configurable `Pad` character (default space) |
| **Custom parsing** | `ValueParser` delegate on the extractor for custom extraction logic per field |
| **Custom conversion** | `ValueConverter` delegate on the loader for custom write formatting per field |
| **Header rows** | `HasHeader` / `HeaderLineCount` (extractor) and `WriteHeader` (loader) |
| **Separator lines** | `FieldSeparator` character for visual separator lines between headers and data |
| **Field delimiters** | `FieldDelimiter` string (e.g. `" \| "`) inserted between fields for human-readable output |
| **Pagination** | `SkipItemCount` and `MaximumItemCount` for skipping and limiting records |
| **Blank line handling** | `BlankLineHandling` — `ThrowException`, `Skip`, or `ReturnDefault` |
| **Malformed line handling** | `MalformedLineHandling` — `ThrowException`, `Skip`, or `ReturnDefault` |
| **Per-item error policy** | `ErrorPolicy` — `Abort` or `Skip` one failing item, in every stage (see [Error policy](#error-policy)) |
| **Line filtering** | `LineFilter` delegate for custom line-level control (`Process`, `Skip`, `Stop`) |
| **Progress reporting** | Timer-based `IProgress<T>` reporting via `FixedWidthReport` (includes `CurrentLineNumber`) |
| **Checkpoint / resume** | `TrackByteOffset` + `CurrentByteOffset` / `StartByteOffset` — persist a byte-offset checkpoint per record and resume a crashed run without re-reading the file |
| **Zero-copy parsing** | `ReadOnlyMemory<char>` slicing avoids string allocations during field extraction |
| **Span-based numerics** | `Span<char>`-based numeric and date parsing on net5.0+ for reduced allocation |
| **Source-generated accessors** | A bundled Roslyn generator emits direct-access factory/getter/setter delegates for `[FixedWidthField]` types at compile time — no reflection, no `Expression.Compile`, **Native AOT & trimming compatible**; falls back to compiled delegates on net462/netstandard2.0 |
| **Schema introspection** | `FixedWidthSchema.For<T>()` exposes the resolved layout (positions, widths, types, skips); `ToDiagram()` renders it as a text table |
| **Code-defined layout** | `FixedWidthSchemaBuilder<T>` defines a layout in fluent, type-safe code (no attributes required); pass it as `Schema` in the extractor/loader options record |
| **Binary / mainframe** | `FixedWidthBinaryExtractor<T>` / `FixedWidthBinaryLoader<T>` read/write fixed-length binary records with COBOL `COMP` / `COMP-3` fields via `[FixedWidthBinaryField]` |
| **Format transformation** | `FixedWidthTransformer<TSource, TDestination>` projects one layout to another in a single streaming pass, with optional `ByMatchingProperties()` auto-mapping |
| **Multi-record-type files** | `FixedWidthMultiRecordExtractor` routes each line to a different POCO by a discriminator predicate (`.When(…)` / `.Otherwise(…)`), for header/detail/trailer batch files |
| **Pipeline composition** | `EtlPipeline.Create().FixedWidthExtractor<T>(…).FixedWidthLoader<T>(…).RunAsync()` — fluent source factories and sink terminators over the generic `EtlPipeline` (introduced in `Wolfgang.Etl.Abstractions` 0.16.0) |
| **Metrics** | Zero-config `System.Diagnostics.Metrics` instruments (throughput, skips, duration) from the `Wolfgang.Etl.FixedWidth` meter — OpenTelemetry / Prometheus / any `MeterListener` |
| **Multi-TFM support** | net462, net481, netstandard2.0, net5.0, net6.0, net7.0, net8.0, net10.0, net11.0 |

**Examples:**

The [examples/](examples/) folder contains 16 runnable console projects demonstrating each feature:

| Example | Description |
|---------|-------------|
| [BasicExtraction](examples/BasicExtraction) | Read fixed-width data into strongly typed records |
| [BasicLoading](examples/BasicLoading) | Write records to fixed-width output |
| [CompressedStreams](examples/CompressedStreams) | Read and write GZip / Brotli compressed fixed-width data |
| [RoundTrip](examples/RoundTrip) | Extract, transform, and reload records end-to-end |
| [CustomParsersConverters](examples/CustomParsersConverters) | Custom `ValueParser` and `ValueConverter` delegates |
| [ProgressReporting](examples/ProgressReporting) | Timer-based `IProgress<FixedWidthReport>` callbacks |
| [ErrorHandling](examples/ErrorHandling) | `BlankLineHandling`, `MalformedLineHandling`, `ErrorPolicy`, and `LineFilter` |
| [FieldDelimiter](examples/FieldDelimiter) | Delimited output (e.g. `" \| "`) for human-readable tables |
| [SkipAndMax](examples/SkipAndMax) | `SkipItemCount` and `MaximumItemCount` for pagination |
| [HeadersAndSeparators](examples/HeadersAndSeparators) | `WriteHeader`, `HasHeader`, and `FieldSeparator` |
| [PipelineExtensions](examples/PipelineExtensions) | Compose extract → transform → load as one `EtlPipeline` fluent chain |
| [Metrics](examples/Metrics) | Subscribe to the `Wolfgang.Etl.FixedWidth` meter and read throughput/duration metrics |
| [SchemaBuilder](examples/SchemaBuilder) | Define a layout in code with `FixedWidthSchemaBuilder<T>` instead of attributes |
| [DataReader](examples/DataReader) | Expose a fixed-width source as an `IDataReader` for `SqlBulkCopy` / `DataTable` (no POCO per row) |
| [BinaryRecords](examples/BinaryRecords) | Read/write fixed-length **binary** (mainframe) records with `COMP-3` / `COMP` fields |
| [MultiRecordTrailer](examples/MultiRecordTrailer) | Route header/detail/trailer records with `FixedWidthMultiRecordExtractor` and validate the trailer's record count and control total |

**Compile-time diagnostics:**

The package ships a Roslyn analyzer that catches `[FixedWidthField]` layout mistakes in the IDE and the build — no configuration required:

| ID | Severity | Flags |
|----|----------|-------|
| `FW003` | Error | Two columns declare the same `Index` (field mapping throws at runtime) |
| `FW004` | Warning | A `DateTime` / `DateTimeOffset` / `TimeSpan` field with no `Format` (parsing and writing throw) |
| `FW005` | Warning | A `Format` pattern wider than the field length (the value overflows on write), including the `yyyyMMdd` / `HHmmss` default of a `DateOnly` / `TimeOnly` field with no `Format` |
| `FW007` | Warning | A mapped property with no public setter (extraction throws) |
| `FW008` | Info | A mapped property with no public getter (loading throws) |

---

## 🎯 Supported Frameworks

This library targets:

- **.NET Framework:** 4.6.2, 4.8.1
- **.NET Standard:** 2.0
- **.NET:** 5.0, 6.0, 7.0, 8.0, 10.0, 11.0

> The CI test matrix additionally exercises the library on .NET Framework 4.7.x/4.8, .NET Core 3.1 and .NET 9.0 via the nearest package asset; those are tested-against runtimes, not package target frameworks.

See the [NuGet package page](https://www.nuget.org/packages/Wolfgang.Etl.FixedWidth/) for the authoritative per-TFM compatibility matrix.

**Test matrix.** Every pull request runs the test suite on five legs and all five must pass: Linux x64, Linux ARM64, Windows x64, Windows ARM64 and macOS ARM64. Windows x64 runs every target framework (the only leg with .NET Framework); Linux x64 runs .NET Core 3.1 and .NET 5.0 and later; the three ARM64 legs run .NET 6.0 and later.

## 🔍 Code Quality & Static Analysis

This project enforces **strict code quality standards** through **8 specialized analyzers** and custom async-first rules:

### Analyzers in Use

1. **Microsoft.CodeAnalysis.NetAnalyzers** - Built-in .NET analyzers for correctness and performance
2. **Roslynator.Analyzers** - Advanced refactoring and code quality rules
3. **AsyncFixer** - Async/await best practices and anti-pattern detection
4. **Microsoft.VisualStudio.Threading.Analyzers** - Thread safety and async patterns
5. **Microsoft.CodeAnalysis.BannedApiAnalyzers** - Prevents usage of banned synchronous APIs
6. **Meziantou.Analyzer** - Comprehensive code quality rules
7. **SonarAnalyzer.CSharp** - Industry-standard code analysis
8. **Microsoft.CodeAnalysis.PublicApiAnalyzers** - Tracks the shipped public surface (RS0016/RS0017)

### Async-First Enforcement

This library uses **`BannedSymbols.txt`** to prohibit synchronous APIs and enforce async-first patterns:

**Blocked APIs Include:**
- ❌ `Task.Wait()`, `Task.Result` - Use `await` instead
- ❌ `Thread.Sleep()` - Use `await Task.Delay()` instead
- ❌ Synchronous file I/O (`File.ReadAllText`) - Use async versions
- ❌ Synchronous stream operations - Use `ReadAsync()`, `WriteAsync()`
- ❌ `Parallel.For/ForEach` - Use `Task.WhenAll()` or `Parallel.ForEachAsync()`
- ❌ Obsolete APIs (`WebClient`, `BinaryFormatter`)

**Why?** To ensure all code is **truly async** and **non-blocking** for optimal performance in async contexts.

---

## 🛠️ Building from Source

### Prerequisites
- [.NET 11.0 SDK](https://dotnet.microsoft.com/download) to build this repository (`global.json` pins 11.0.100 with `latestFeature` roll-forward). That is a build-tool requirement only: your own project can target any framework the package ships for (see [Supported Frameworks](#-supported-frameworks) above)
- Optional: [PowerShell Core](https://github.com/PowerShell/PowerShell) for formatting scripts

### Build Steps

```bash
# Clone the repository
git clone https://github.com/Chris-Wolfgang/ETL-FixedWidth.git
cd ETL-FixedWidth

# Restore dependencies
dotnet restore

# Build the solution
dotnet build --configuration Release

# Run tests
dotnet test --configuration Release

# Run code formatting (PowerShell Core)
pwsh ./scripts/format.ps1
```

### Code Formatting

This project uses `.editorconfig` and `dotnet format`:

```bash
# Format code
dotnet format

# Verify formatting (as CI does)
dotnet format --verify-no-changes
```

See [README-FORMATTING.md](docs/README-FORMATTING.md) for detailed formatting guidelines.

### Building Documentation

This project uses [DocFX](https://dotnet.github.io/docfx/) to generate API documentation:

```bash
# Install DocFX (one-time setup)
dotnet tool install -g docfx

# Generate API metadata and build documentation
cd docfx_project
docfx metadata  # Extract API metadata from source code
docfx build     # Build HTML documentation

# Documentation is generated in docfx_project/_site/
```

The documentation is built and deployed to GitHub Pages by `docfx.yaml`, which `release.yaml` calls when a `v*` release tag is pushed (it can also be run manually).

**Local Preview:**
```bash
# Serve documentation locally (with live reload)
cd docfx_project
docfx build --serve

# Open http://localhost:8080 in your browser
```

**Documentation Structure:**
- `docfx_project/` - DocFX configuration and source files
- `docfx_project/_site/` - Generated HTML documentation (build output, published to GitHub Pages; not committed)
- `docs/` - Hand-written repository documentation (ADRs, baselines, guides)
- `docfx_project/index.md` - Main landing page content
- `docfx_project/docs/` - Additional documentation articles
- `docfx_project/api/` - Auto-generated API reference YAML files

---

## 🔐 Verify the build

The library is built **deterministically**, so you can rebuild the exact
assemblies from the tagged source and confirm a NuGet release was built from that
source and nothing else. Every GitHub release attaches a
`reproducible-build-manifest.json` with the expected per-framework assembly
hashes and the toolchain that produced them; releases after v0.13.x also attach
`SHA256SUMS.txt` (every `.dll`/`.pdb` and package) and `BUILD-MANIFEST.txt`
(exact SDK, runner image, commit), both covered by the build-provenance attestation.

```bash
# Download the manifest for a release, rebuild at the tag, and compare hashes.
gh release download v0.13.0 --repo Chris-Wolfgang/ETL-FixedWidth --pattern reproducible-build-manifest.json
git clone --depth 1 --branch v0.13.0 https://github.com/Chris-Wolfgang/ETL-FixedWidth
dotnet build ETL-FixedWidth/src/Wolfgang.Etl.FixedWidth/Wolfgang.Etl.FixedWidth.csproj -c Release -p:ContinuousIntegrationBuild=true
find ETL-FixedWidth/src/Wolfgang.Etl.FixedWidth/bin/Release -name 'Wolfgang.Etl.FixedWidth.dll' -exec sha256sum {} \;
```

See **[docs/REPRODUCIBLE-BUILD.md](docs/REPRODUCIBLE-BUILD.md)** for the full
procedure — which SDK version to use, how to file a discrepancy, and how to
publish a third-party verification attestation.

---

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Code quality standards
- Build and test instructions
- Pull request guidelines
- Analyzer configuration details

---


## 🙏 Acknowledgments

- **[Wolfgang.Etl.Abstractions](https://github.com/Chris-Wolfgang/ETL-Abstractions)** — provides the `ExtractorBase`, `LoaderBase`, and `TransformerBase` base classes, progress reporting infrastructure, and the `IProgressTimer` contract that this library builds on.
- **[Microsoft.Extensions.Logging.Abstractions](https://www.nuget.org/packages/Microsoft.Extensions.Logging.Abstractions)** — provides the `ILogger` interface used for optional structured diagnostic logging throughout the extractor and loader.
