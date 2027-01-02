type: fix

The obsolete `HeaderLineCount` setters on `FixedWidthExtractor`, `FixedWidthMultiRecordExtractor` and `FixedWidthDataReader` now reject a negative value with `ArgumentOutOfRangeException`, as the options records already do; before, a negative value was accepted and treated as 0.
