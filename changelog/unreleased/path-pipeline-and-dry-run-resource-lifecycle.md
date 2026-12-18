type: fix

A path-sourced pipeline opens its file only when it runs, and a path sink releases its output file when the run fails to start; a dry-run loader over a `Stream` no longer writes a BOM on `Dispose`; `FixedWidthDataReader` has no current row after `Read` throws on a malformed line.
