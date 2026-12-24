type: fix

Binary text fields whose encoding does not produce exactly the field's byte length now raise `FieldOverflowException` routed through `ErrorPolicy`, so a record can be skipped instead of aborting the load.
