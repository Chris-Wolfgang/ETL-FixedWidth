type: fix

With `TrackByteOffset`, a stream whose byte order mark names another encoding than the configured one (for example a UTF-16 file read with the default UTF-8) now reports byte offsets in the encoding the mark names, and a `StartByteOffset` resume decodes the rest of the file in that encoding; before, offsets were counted in the configured encoding and a resume read the wrong place.
