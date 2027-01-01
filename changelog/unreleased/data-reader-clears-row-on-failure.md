type: fix

`FixedWidthDataReader.Read` no longer leaves the previous row readable when it throws on a blank line, a value that does not convert, or a failing source; the accessors then throw `InvalidOperationException`, as they already did after a malformed line.
