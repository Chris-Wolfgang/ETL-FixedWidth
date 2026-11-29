type: fix

`FixedWidthBinaryLoader` now routes a `FieldOverflowException` (a `Text` value longer than its field) through `FixedWidthBinaryLoaderOptions.ErrorPolicy`, as `FixedWidthLoader` does: `Skip` writes nothing for that record and continues, while the default policy still aborts with the same `FieldOverflowException`.
