using System.Runtime.CompilerServices;

[assembly: InternalsVisibleTo("Wolfgang.Etl.FixedWidth.Tests.Unit")]

// The Native AOT smoke app asserts the generated accessors are registered (#795).
[assembly: InternalsVisibleTo("Wolfgang.Etl.FixedWidth.AotSmoke")]
