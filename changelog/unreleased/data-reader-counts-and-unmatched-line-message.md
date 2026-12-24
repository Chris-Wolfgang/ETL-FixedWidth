type: fix

`FixedWidthDataReader<T>` now rejects a negative `SkipItemCount` and a `MaximumItemCount` below one with `ArgumentOutOfRangeException`, like the other stages. The counts stay `long`. When `FixedWidthMultiRecordExtractor` meets a line that matches no record type, the `InvalidDataException` message no longer includes the line, which may hold personal data; the line is in `Data["LineContent"]` (#595).
