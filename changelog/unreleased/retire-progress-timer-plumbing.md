type: internal

Remove the test-only progress-timer constructors and the `CreateProgressTimer` overrides from every stage; the stages now inherit the base class's progress timer unchanged, and the tests drive progress ticks through TestKit's `ManualProgressTimerCore`.
