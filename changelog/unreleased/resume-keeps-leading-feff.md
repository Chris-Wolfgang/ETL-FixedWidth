type: fix

`FixedWidthExtractor<TRecord>` resumed at `StartByteOffset` now keeps a U+FEFF that begins the checkpoint line, as a run from the start does. The resumed reader used to skip it as a byte-order mark, so the line parsed one character short. The fix applies to UTF-8 and to detected UTF-16 and UTF-32 files, and the configured encoder and decoder fallbacks are kept (#929).
