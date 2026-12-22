type: fix

`FixedWidthBinaryExtractorOptions`, `FixedWidthBinaryLoaderOptions`, `FixedWidthMultiRecordExtractorOptions` and `FixedWidthDataReaderOptions` now throw `ArgumentNullException` when `Encoding` is set to `null`, like the stream options records. Before, the null surfaced later as a `NullReferenceException` inside the run (#595).
