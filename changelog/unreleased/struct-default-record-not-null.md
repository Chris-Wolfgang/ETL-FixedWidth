type: fix

`FixedWidthLoader` and `FixedWidthTransformer` no longer reject a struct record whose fields are all at their defaults as a null record. They check `item is null`, as the binary loader already did (#595).
