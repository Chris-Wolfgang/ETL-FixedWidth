type: fix

Loaders and the transformer stop pulling upstream items once `MaximumItemCount` is reached; `TrackByteOffset` offsets count a UTF-8 BOM read with a preamble-less encoding and are absolute when the stream does not start at position 0; inherited properties use their generated accessors; `Binary`/`PackedDecimal` fields on non-numeric property types are rejected when the map is built, and an enum conversion failure is routed through `ErrorPolicy`; `ByMatchingProperties` supports struct destinations.
