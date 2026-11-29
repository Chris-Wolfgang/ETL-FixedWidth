type: fix

`FixedWidthBinaryLoader` no longer rounds a fractional `decimal`, `double` or `float` value written to a `BinaryFieldType.Binary` field (for example `1.5m` was stored as `2`). The value is rejected with a `FieldConversionException` wrapping an `OverflowException`, which `ErrorPolicy` can skip, matching how a packed decimal with more digits than its `Scale` is rejected.
