type: internal

Remove the private-constructor "exactly one source" guards that could never fire, and a redundant early dispose of the extractor's first reader when it resumes from `StartByteOffset`.
