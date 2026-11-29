type: fix

`FixedWidthBinaryLoader` error positions (`FieldConversionException.LineNumber`, its "Record N" message, `ItemErrorContext.ItemNumber` and the null-record message) now give the record's 1-based position in the input, counting records skipped by `SkipItemCount` and by `ErrorPolicy`, as `FixedWidthLoader` and `FixedWidthTransformer` do. They were too low by the number of skipped records.
