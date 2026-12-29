type: internal

Remove null checks from the sealed `FixedWidthBinaryLoader` and `FixedWidthTransformer` workers that could never fire, because the base class rejects a null source first.
