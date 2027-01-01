type: fix

The accessor source generator no longer emits code for a `file`-local record type, which failed the consumer build with CS0234 in generated code; such types use the reflection path.
