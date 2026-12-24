type: breaking

With a `FieldDelimiter`, a skip column is now written between delimiters like any other column (`AB|   |CD`, `   |F`) instead of with its delimiters bunched before the gap (`AB||   CD`, `|   F`). Files the library wrote before still parse; external tools that split on the delimiter now see the right columns.
