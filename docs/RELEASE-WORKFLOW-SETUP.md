# Release Workflow Setup Guide

This guide explains how to configure a repository to use the standard `release.yaml` workflow. The same checklist applies whether you are bootstrapping a new repo from `repo-template` or auditing an existing one.

## Overview

The release workflow triggers when you **publish a GitHub Release** and implements a comprehensive validation and automatic deployment process that:
- ✅ Tests all target frameworks per test project on Windows
- ✅ Enforces the coverage gates (`CODECOV_MINIMUM` for production assemblies, `CODECOV_TEST_MINIMUM` for test assemblies, set in `release.yaml`'s `env:` to match `pr.yaml`)
- ✅ Validates NuGet package integrity with smoke tests
- ✅ Automatically publishes to NuGet.org after validation passes
- ✅ Eliminates duplicate build work for faster releases

## Required Configuration

Complete the following one-time setup so that the workflow can publish releases:

### Configure NuGet Trusted Publishing

The workflow publishes with **NuGet Trusted Publishing (OIDC)** — there is **no `NUGET_API_KEY` secret** to create or rotate. The `NuGet/login` step exchanges the workflow's OIDC token for a short-lived (1-hour) API key immediately before `dotnet nuget push`.

**Location:** nuget.org → your account → **Trusted Publishing** → **Add policy**

1. **Repository owner:** `Chris-Wolfgang`
2. **Repository:** `ETL-FixedWidth`
3. **Workflow file:** `release.yaml`
4. Save the policy. The publishing job already declares `id-token: write`, which OIDC token issuance requires.

**What this does:** Lets only `release.yaml` in this repository obtain a temporary push key for the package. If a stray `NUGET_API_KEY` secret still exists from the old mechanism, it is unused and can be removed.

### Verify Branch Protection Rules

**Location:** Settings → Branches → main (or Settings → Rules → Rulesets)

> **Note:** The branch ruleset is created by `repo-template`'s `scripts/Setup-BranchRuleset.ps1` (option `[1]` for single-developer mode, `[2]` for multi-developer mode). This repository carries `scripts/Fix-BranchRuleset.ps1`, which replaces an outdated ruleset by running `Setup-BranchRuleset.ps1`; that script is not in this repository, so run it from a `repo-template` checkout, or configure the equivalent settings manually using the checklist below.

Ensure the following settings are enabled:

- ✅ **Require a pull request before merging**
  - **Single developer repos:** 0 approvals (default)
  - **Multi-developer repos:** 1+ approvals (recommended)
- ✅ **Require status checks to pass before merging**
  - Required checks should include the following status check contexts (the main ruleset's list as of 2026-12-17):
    - "Detect .NET Projects"
    - "Protected Files Guard"
    - "Stage 1: Linux Tests (.NET 5.0-10.0) + Coverage Gate"
    - "Stage 2: Windows Tests (.NET 5.0-10.0, Framework 4.6.2-4.8.1)"
    - "Stage 3: macOS Tests (.NET 6.0-10.0)"
    - "Stage 4: Linux ARM64 Tests"
    - "Stage 5: Windows ARM64 Tests"
    - "Security Scan (DevSkim)"
    - "Security Scan (CodeQL) (csharp)"
    - "Secrets Scan (gitleaks)"
    - "AOT smoke (linux-x64)"
    - "AOT smoke (linux-arm64)"
- ✅ **Require branches to be up to date before merging**
- ✅ **Require conversation resolution before merging**
- ✅ **Do not allow bypassing the above settings** (recommended, even for admins)
- ✅ **Restrict deletions**
- ✅ **Require linear history** (optional but recommended)

**What this does:** Ensures all code merged to `main` has passed comprehensive validation, preventing broken releases.

## Testing the Release Workflow

After completing the setup, test the workflow by creating a GitHub Release:

1. Go to your repository's **Releases** page
2. Click **"Draft a new release"**
3. Choose or create a tag (e.g., `v0.0.1-test`)
4. Add a title and description (optional for a test)
5. Check **"Set as a pre-release"** for test releases
6. Click **"Publish release"**

The workflow triggers automatically when the release is published.

### Expected Workflow Behavior

`release.yaml` runs these jobs (see the workflow for the exact steps):

1. **validate-release** (Windows): restores, builds and tests every test project on every target framework with coverage, and enforces `CODECOV_MINIMUM` / `CODECOV_TEST_MINIMUM`.
2. **aot-smoke** (calls `aot-smoke.yaml`, after validate-release): publishes and runs the Native AOT smoke app.
3. **pack-and-validate** (Windows, after validate-release): packs the NuGet packages, smoke-tests installing them, generates the SBOM, `SHA256SUMS.txt`, `BUILD-MANIFEST.txt` and the reproducible-build manifest, and uploads the packages as an artifact.
4. **verify-docs-build** (Windows, after validate-release and pack-and-validate): builds the DocFX site without deploying it.
5. **sourcelink-snupkg** (Linux, after pack-and-validate): verifies the SourceLink data in the `.snupkg`.
6. **publish-nuget** (Windows, after pack-and-validate, verify-docs-build, sourcelink-snupkg and aot-smoke): attests the packages, obtains a temporary API key through NuGet Trusted Publishing (`NuGet/login`) and pushes to NuGet.org.
7. **sourcelink-symbol-server-smoke** (Linux, after publish-nuget): checks the published symbols resolve.
8. **trigger-docs** (calls `docfx.yaml`, after validate-release and publish-nuget): builds and deploys the documentation, so a version's docs go live only once its package is on NuGet.org.
9. **update-release-artifacts** (Linux, after validate-release, pack-and-validate and publish-nuget): attaches the packages, SBOMs and manifests to the GitHub Release.

### Monitoring the Workflow

- **Actions Tab:** Shows workflow progress in real-time
- **Artifacts:** Each job uploads artifacts (coverage reports, packages)
- **Releases:** Check the Releases page after successful completion

## Troubleshooting

### NuGet login (Trusted Publishing) fails

**Problem:** The `NuGet/login` step in the publishing job fails to obtain a key.

**Solution:**
1. Check the Trusted Publishing policy on nuget.org: owner `Chris-Wolfgang`, repository `ETL-FixedWidth`, workflow file `release.yaml` (exact, case-sensitive)
2. Confirm the publishing job still declares `permissions: id-token: write`
3. Re-run the workflow from the Actions tab (do not re-publish the release)

### Tests Fail on Specific Framework

**Problem:** Tests pass on some frameworks but fail on others (e.g., net462).

**Solution:**
1. Check the test logs for framework-specific issues
2. Fix compatibility issues in your code
3. Test locally: `dotnet test --framework net462`
4. Push fix, then re-publish the release (or re-run the workflow from the Actions tab)

### Coverage Below the Gate

**Problem:** Workflow fails at coverage validation step.

**Solution:**
1. Review `CoverageReport/Summary.txt` artifact
2. Add tests for uncovered code paths
3. Ensure tests run on all frameworks
4. Push fix, then re-publish the release (or re-run the workflow from the Actions tab)

### Smoke Test Fails to Install Package

**Problem:** Package packs successfully but fails smoke test installation.

**Solution:**
1. Check package dependencies in `.csproj`
2. Verify framework compatibility in `<TargetFrameworks>`
3. Test locally: `dotnet pack` then try installing in a test project
4. Fix packaging issues and re-publish the release (or re-run the workflow from the Actions tab)

## Production Release Checklist

Before creating a production GitHub Release (e.g., `v1.0.0`):

- [ ] All tests pass on all platforms (pr.yaml workflow)
- [ ] Code coverage meets the `CODECOV_MINIMUM` (src) and `CODECOV_TEST_MINIMUM` (tests) gates
- [ ] Security scan shows no critical issues
- [ ] Version numbers updated in `.csproj` files
- [ ] `CHANGELOG.md` updated with release notes (if applicable)
- [ ] All PRs merged to `main` branch
- [ ] Local build succeeds: `dotnet build --configuration Release`
- [ ] Local tests pass: `dotnet test --configuration Release`

**Create a production release:**
1. Go to your repository's **Releases** page
2. Click **"Draft a new release"**
3. Choose or create the version tag (e.g., `v1.0.0`) targeting `main`
4. Add a title and release notes
5. Click **"Publish release"**

**After workflow completes:**
- [ ] Verify packages appear on NuGet.org
- [ ] Test installing package from NuGet.org in a clean project
- [ ] Announce release (if applicable)

## Workflow Architecture

```
release published
  └─ validate-release ──┬─ aot-smoke ─────────────────────────────┐
                        └─ pack-and-validate ─┬─ sourcelink-snupkg ┤
                                              └─ verify-docs-build ┤
                                                                   └─ publish-nuget ─┬─ sourcelink-symbol-server-smoke
                                                                                     ├─ update-release-artifacts
                                                                                     └─ trigger-docs (docfx.yaml)
```

`verify-docs-build` also waits for `validate-release`, `update-release-artifacts` also waits for
`validate-release` and `pack-and-validate`, and `trigger-docs` also waits for `validate-release`.

## Key Improvements Over Previous Workflow

| Issue | Before | After |
|-------|--------|-------|
| **Framework Coverage** | Default framework only | All frameworks (net5.0-10.0, net462-481) |
| **Code Coverage** | Not enforced | src and test-assembly gates enforced |
| **Package Validation** | None | Smoke test installation |
| **Deployment** | Incomplete publish script | Automatic publishing after validation |
| **Publishing credential** | Long-lived API key | Trusted Publishing (short-lived OIDC key) |
| **GitHub Releases** | Not used as trigger | Workflow triggered by published release |
| **Build Efficiency** | Duplicate builds in each job | Build once per job with dependencies |
| **Test Logging** | No logger parameter | Console logging with verbosity |
| **Permissions** | Read-only | Write access for releases |

## Support

If you encounter issues not covered in this guide:

1. Check the Actions tab of this repository on GitHub for detailed logs
2. Review artifacts uploaded by failed jobs
3. Consult the [GitHub Actions documentation](https://docs.github.com/en/actions)
4. Open an issue in this repository with:
   - Workflow run URL
   - Error message and logs
   - Steps to reproduce
