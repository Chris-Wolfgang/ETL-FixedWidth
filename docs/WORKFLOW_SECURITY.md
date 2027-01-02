# Workflow Security

## Overview

This document describes how the pull-request workflows keep untrusted pull-request code away from
secrets and write tokens, and how the files that decide what CI checks are protected. It describes
the current design: `pr.yaml` runs on `pull_request`, and a separate guard workflow,
`protected-files.yaml`, is the only workflow that runs on `pull_request_target`.

## Security Architecture

### 1. The PR build runs on `pull_request`

`.github/workflows/pr.yaml` triggers on `pull_request` (and on `push` to `main`). It builds and tests
the pull request's own code with the pull request's own copies of the workflows, build props,
analyzer configuration and CI scripts. Because of that:

- A pull request from a fork gets a read-only `GITHUB_TOKEN` and no repository secrets.
- `pr.yaml` declares `permissions: contents: read` at the top level. A job that needs more asks
  for it on that job only. The only write scope in the file is `security-events: write` on
  `inspectcode-upload`, a job that uploads the SARIF produced by the read-only InspectCode job and
  never checks out or builds PR code.
- `pr.yaml` uses no repository secrets. Checkouts set `persist-credentials: false`, so no token is
  written to `.git/config` for build steps to read.

Running on the PR's own configuration means a PR could weaken a gate and pass it in the same
change. The protected-files guard closes that gap.

### 2. Protected configuration files (`protected-files.yaml`)

`.github/workflows/protected-files.yaml` runs on `pull_request_target`, so it always runs the copy
on `main` and a pull request cannot edit it. It never checks out or executes anything from the
pull request: it lists the PR's changed files through the GitHub API and classifies the PR.

Protected files are the files that shape what CI checks:

- `.github/workflows/*.yml` / `*.yaml`
- `.editorconfig` (any folder), `*.globalconfig`, `*.ruleset`, `*.DotSettings`
- `Directory.Build.props`, `Directory.Build.targets`, `Directory.Packages.props` (any folder: MSBuild
  imports the nearest one, so a nested copy overrides the root settings for its subtree)
- `BannedSymbols.txt`, `coverlet.runsettings`, `.config/dotnet-tools.json`, `.gitleaks.toml`, `global.json`
- `.gitleaksignore`, `.semgrepignore` (root only): the secrets scan and Semgrep read them from the
  PR's own checkout, so an entry could hide a finding in the same PR
- `.github/license-audit/*.json`, `.github/requirements/*`, `.github/zizmor.yml`
- `stryker-config.json` (any folder) and `benchmarks/**/scripts/regression-gate.py`: PR-run gates read
  their thresholds from the PR's own checkout
- `scripts/changelog.ps1`, `scripts/tfm-parity.ps1`, `scripts/build-pr.ps1`,
  `scripts/third-party-notices.ps1`, `scripts/normalize-trx.py`

The guard's outcomes:

| The PR changes | Result |
|---|---|
| No protected file | Pass. `pr.yaml` validated everything. |
| Only protected files | Pass with a notice. A maintainer reviews the diff before merging. |
| Protected files and anything else | **Fail.** Split the PR. |

The list itself is the `case` statement in `protected-files.yaml`; that file is the source of truth
if this document and the workflow ever disagree.

Pull requests opened by Dependabot skip the guard, because Dependabot legitimately bumps protected
files such as `Directory.Build.props` and `.config/dotnet-tools.json`.

### 3. Credential protection

- No workflow that runs on `pull_request` uses repository secrets.
- The one `pull_request_target` workflow has `contents: read` and `pull-requests: read` only, and
  never runs pull-request code.
- Jobs that publish (benchmark and mutation-score charts to `gh-pages`, tracking issues, releases)
  run only on `push`, `schedule`, `workflow_dispatch` or `release` events, from the default branch.
- Scopes that pull-request runs do hold: `security-events: write` for Code Scanning uploads
  (CodeQL, Semgrep, zizmor, InspectCode), and `pull-requests: write` in `pr-benchmarks.yaml` to post
  its delta comment. A fork's pull-request token is read-only whatever the workflow asks for.

### 4. Minimal permissions

Every workflow declares a top-level `permissions:` block, normally `contents: read`, and grants
anything more per job. zizmor (`actions-audit.yaml`) checks the workflows
for dangerous triggers, excessive permissions and unpinned actions; deliberate exceptions carry an
inline `# zizmor: ignore[rule]` comment next to the flagged key.

## Attack Scenarios

### A pull request edits a workflow to exfiltrate a secret

`pr.yaml` and every other `pull_request` workflow run without secrets, and fork PRs get a read-only
token, so there is nothing to exfiltrate. A workflow change is a protected file, so it must arrive
as a configuration-only PR that a maintainer reviews.

### A pull request weakens a gate and passes it in the same change

For example, it lowers the coverage threshold in `pr.yaml` or disables an analyzer rule in
`.editorconfig` while adding code that would fail the old rule. The protected-files guard fails any
PR that mixes protected files with other changes, so the configuration change has to merge first,
on its own review.

### A pull request edits the guard itself

The guard runs from `main` on `pull_request_target`, so the PR's copy of `protected-files.yaml` is
never the one that runs.

## Making changes to protected files

1. Put the protected files in their own pull request. The guard passes it as configuration-only.
2. Review the diff itself: this is the change that decides what future PRs are checked against.
   `pr.yaml` on that PR runs with the new configuration, so a green run shows the new rules pass
   on the current code, not that the rules are right.
3. Merge it, then rebase or merge `main` into any code PR that depended on it.

## Adding a new protected file

Add the path to the `case` statement (or the extension regex) in `protected-files.yaml`, in its own
configuration-only pull request, and update the list in this document.

## References

- [GitHub: Security hardening for GitHub Actions](https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions)
- [GitHub Security Lab: Preventing pwn requests](https://securitylab.github.com/research/github-actions-preventing-pwn-requests/)
