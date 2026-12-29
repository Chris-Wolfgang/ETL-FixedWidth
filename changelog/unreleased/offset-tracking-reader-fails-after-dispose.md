type: fix

Disposing a `FixedWidthExtractor` that tracks byte offsets while it is still being enumerated now makes the next read throw `ObjectDisposedException`, as it already did without offset tracking, instead of returning lines still in the offset reader's buffer.
