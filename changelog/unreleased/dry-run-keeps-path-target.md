type: fix

A dry run of a pipeline that loads to a file path no longer opens the file, so it leaves an existing output file untouched instead of emptying it.
