type: internal

`PackageValidationBaselineVersion` advances to 0.16.0 now that the release is on the NuGet CDN, so the next release validates its API surface against what actually shipped. The 45 `CompatibilitySuppressions.xml` entries, all CP0006 for the builder-interface members 0.16.0 added, compared against 0.15.0 and are unnecessary against 0.16.0, so the file is removed.
