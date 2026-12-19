type: internal

Dependabot no longer bumps Microsoft.CodeAnalysis.CSharp and Microsoft.CodeAnalysis.Analyzers. The in-repo analyzer must not reference a newer Roslyn than the SDK compiler that loads it, so those packages are bumped by hand with the SDK.
