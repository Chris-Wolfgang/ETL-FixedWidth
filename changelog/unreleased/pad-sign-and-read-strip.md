type: breaking

A right-aligned `Pad = '0'` field now writes a negative number sign-first (`-0042`, not `00-42`), and reading removes a non-space `Pad` character from the padded side (keeping one digit of an all-zero value), so a file the library writes reads back to the same values; a value that really ends in its pad character loses it on the round trip, as trailing spaces already do.
