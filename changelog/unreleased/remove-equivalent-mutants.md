type: internal

Removes code that mutation testing could never tell apart from its replacement (#920). The `Expression` trees behind the field accessors and the transformer mapper no longer name their parameters. Packed-decimal encoding builds each byte directly instead of clearing the field and OR-ing nibbles in, formats the digits without a redundant `F0`, and decoding always divides by the scale power. Padding writes use `Math.Min` for chunk sizes, and the byte-counting line reader drops a disposal check that its public read methods already make. Behaviour is unchanged.
