type: fix

Binary and PackedDecimal fields mapped to an enum property can now be read back; the extractor failed every such record with a conversion error.
