type: internal

Rewrite the fractional-value check for `double` / `float` values in binary integer fields as a single comparison of the fractional part's magnitude (clears two S1244 analyzer alerts); behaviour is unchanged.
