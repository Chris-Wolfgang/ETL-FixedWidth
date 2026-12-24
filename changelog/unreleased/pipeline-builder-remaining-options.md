type: feature

The pipeline builders now expose the remaining options: `IFixedWidthExtractorBuilder<T>` gains `Schema`, `OnError`, `TrackByteOffset` and `StartByteOffset`, and `IFixedWidthLoaderBuilder<T>` gains `Schema`. A path source with byte offsets set is opened as a file stream, because offsets need a byte source. These are new members on public interfaces, so a type outside this package that implements either builder must add them (#595).
