type: fix

A cancellation that arrives while the text loader is writing a line no longer leaves a truncated, uncounted line in the output; cancellation is observed between records, so it waits for a line already being written to finish.
