# Dependency, Secrets, and Software Supply-Chain Security Audit

Audit date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web` and its 56-commit Git history  
Safety: local read-only inspection plus a reproducible dependency reinstall. No source, credential, or package data was uploaded to an unapproved scanner. No Git history was rewritten and no local browser-profile data was opened or deleted.

## Executive summary

The repository has a small and generally well-controlled dependency surface: one `package.json`, one npm lockfile, three direct production dependencies, four direct development dependencies, 60 lockfile package entries, no private/Git/URL dependencies, no lifecycle install scripts, no duplicate locked versions, and complete npm registry integrity hashes.

`npm audit` reports zero known vulnerabilities after the previously completed Next.js upgrade from 16.4.0 to 16.4.3. A clean `npm ci --ignore-scripts` installation and the full production build both succeed.

Two material risks remain:

1. The local Node runtime is `24.13.0`, which predates the patched `24.22.1` LTS security release. Repository policy is already pinned to `>=24.22.1 <25`, but the machine has not been upgraded.
2. The untracked `output/` QA directory contains browser-profile artifacts with cookie, session, history, local-storage, and login-data filenames. No contents were read and the directory is not in Git history, but it was not ignored and could have been committed accidentally. `/output/` and `/.tmp-production-qa/` are now ignored. Existing files remain on disk and were not modified.

No confirmed credential or private key was found by the executed source, bundle, filename, environment-name, and masked Git-history scans. Dedicated Gitleaks, OSV-Scanner, and Semgrep binaries were unavailable, so the result is not a guarantee that no secret or vulnerability exists.

## Confirmed findings

| ID | Finding | Severity | Status |
| --- | --- | --- | --- |
| SUPPLY-NODE-001 | Host Node runtime predates the October 2026 patched LTS release | High | Partially fixed; project pin present, host upgrade pending |
| REPO-DATA-001 | Browser-profile QA artifacts were not excluded from Git | High accidental-exposure risk | Fixed forward; existing local files retained |
| SUPPLY-NEXT-001 | Next.js 16.4.0 was in published vulnerable ranges | Critical | Fixed and verified in earlier remediation |

### SUPPLY-NODE-001 - outdated Node security patch level

- Installed runtime: Node `v24.13.0`, npm `11.6.2`.
- Required/recommended runtime: Node `24.22.1` or a later approved patched Node 24 LTS version.
- Evidence: the official October 2026 Node security release fixes issues up to High severity in Node 24 and identifies `24.22.1` as the patched release.
- Practical relevance: this application does not currently use the identified DNS allowlist, snapshot, permission-model, or outbound service patterns, so direct exploitability was not demonstrated. The runtime nevertheless remains a vulnerable production foundation.
- Mitigation already applied: `package.json`, `package-lock.json`, and `.nvmrc` require/pin Node `24.22.1`.
- Remaining remediation: install Node `24.22.1` or a later approved Node 24 patch on development/CI/production hosts, run `npm ci`, and rerun every check.
- Status: partially fixed. `npm ci` correctly emits `EBADENGINE` on the current host.

### REPO-DATA-001 - unignored browser profile artifacts

- Affected location: untracked `output/` and local `.tmp-production-qa/` directories.
- Evidence: `output/` contained 22,660 files; 1,907 paths had browser-profile-sensitive names such as cookies, sessions, history, local storage, preferences, and login data. Contents and values were not opened or reported.
- Git evidence: neither directory is tracked; sensitive filename history across 56 commits returned zero matches.
- Impact: an accidental broad `git add` could commit browser state, authentication artifacts, browsing history, or extension data.
- Fix applied: added `/output/` and `/.tmp-production-qa/` to `.gitignore`.
- Verification: `git check-ignore` confirms representative profile files and the temporary QA directory are ignored; they no longer appear in Git status.
- Remaining local action: the data still exists on disk. The owner should close any processes using it and securely remove it when it is no longer needed. This audit intentionally did not delete user-owned data.
- Status: fixed forward and verified.

### SUPPLY-NEXT-001 - vulnerable Next.js version

- Before: Next.js `16.4.0`; npm reported published advisories.
- Fix: targeted upgrade to Next.js `16.4.3` and matching runtime packages.
- Reachability: the repository did not use several affected features, so each advisory path was not proven reachable; retaining a vulnerable runtime was still unacceptable.
- After: `npm audit` reports zero vulnerabilities, TypeScript passes, and the 152-page production build succeeds.
- Status: fixed and verified.

## 1. Dependency inventory and vulnerability report

### Repository manifests

- Package manifests: 1 (`package.json`).
- Lockfiles: 1 (`package-lock.json`, lockfileVersion 3).
- Alternative lockfiles/shrinkwrap files: none.
- Git repositories in the workspace: 1 (`Web`).

### Direct production dependencies

| Package | Declared | Installed | Update status | Security disposition |
| --- | --- | --- | --- | --- |
| `next` | `^16.4.3` | 16.4.3 | No update reported by `npm outdated` | Previously patched; audit clean |
| `react` | `^19.1.1` | 19.3.0 | 19.3.1 patch available | No advisory reported; optional tested maintenance update |
| `react-dom` | `^19.1.1` | 19.3.0 | 19.3.1 patch available | Keep paired with React; no advisory reported |

### Direct development dependencies

| Package | Declared | Installed | Available | Assessment |
| --- | --- | --- | --- | --- |
| `@types/node` | `^22.15.30` | 22.20.5 | 26.6.5 latest; 24.19.2 latest Node-24 line | Not vulnerable; align to Node 24 types in a separately tested maintenance change |
| `@types/react` | `^19.1.8` | 19.3.0 | No update reported | Development-only |
| `@types/react-dom` | `^19.1.6` | 19.3.0 | No update reported | Development-only |
| `typescript` | `^5.8.3` | 5.9.3 | 7.0.2 major available | Do not make an unreviewed major upgrade |

Production and development packages are separated appropriately. No MySQL driver, ORM, authentication library, HTTP client, upload parser, migration tool, or standalone Node backend package exists in this repository.

### Transitive inventory

`npm audit` metadata reports 60 total dependency entries: 14 production, 6 development, 39 optional, and 3 peer dependencies (categories can overlap). The lockfile contains:

- Zero non-registry resolutions.
- Zero entries missing integrity hashes.
- Zero packages marked with install lifecycle scripts.
- Zero duplicate package-name/version sets.
- No Git, local file, tarball URL, or private registry dependency.

### Sharp optional packages

`npm ls` labels `@img/sharp-wasm32@0.35.5` and `@emnapi/runtime@1.11.3` as extraneous. Investigation found:

- Next.js optionally depends on `sharp@0.35.5`.
- Sharp declares `@img/sharp-wasm32@0.35.5` as an optional dependency.
- The WASM package declares `@emnapi/runtime`.
- Both packages are present in `package-lock.json`, resolve from `registry.npmjs.org`, have integrity hashes, and have no install lifecycle script.
- A fresh `npm ci --ignore-scripts` reproducibly installs them.

They are therefore verified expected optional image-runtime components, not suspicious packages. The `npm ls` label is retained as a tooling inconsistency to monitor rather than a vulnerability.

## 2. npm audit results

Executed:

- `npm audit --json`: 0 info, 0 low, 0 moderate, 0 high, 0 critical.
- `npm run security:audit` (`npm audit --omit=dev --audit-level=high`): `found 0 vulnerabilities`.
- `npm ci --ignore-scripts`: completed, audited 30 installed platform-relevant packages, and reported 0 vulnerabilities.

A clean scanner result only describes advisories known to the configured npm registry; it does not prove the code, runtime, package publisher, or unavailable backend is secure.

## 3. Direct and transitive dependency risk assessment

- Direct runtime packages are limited to the expected Next.js/React stack.
- The lockfile uses the public npm registry consistently and includes Subresource Integrity hashes for every resolved artifact.
- No dependency-confusion exposure from private package scopes/names was found because no private package is declared.
- No dependency lifecycle installation command executes during the current install graph.
- No deprecated-package warning appeared during the clean install.
- React/React DOM 19.3.1 are available patch updates, but no vulnerability was reported for 19.3.0. They were not changed merely because they are newer.
- TypeScript 7 and `@types/node` 26 are major-line changes and were not applied blindly.
- The Node type definitions lag the intended Node 24 runtime. This is a Low maintenance mismatch, not a confirmed runtime vulnerability; update both type package policy and code checks in a separate change.

## 4. Secret exposure report

No confirmed secret was found.

Executed scans, with values never printed:

- High-confidence source/config scan covering application, components, scripts, library code, manifest, lockfile, Next config, and Proxy.
- Automated supply-chain scan covering 343 source/config files.
- Production client-bundle scan covering 63 JavaScript/JSON artifacts.
- Masked high-confidence scan across all 56 Git commits.
- Sensitive filename inventory for current files and Git history.
- Environment-variable name check without values.
- `.npmrc` presence/key check without values.

Patterns included private-key headers, AWS access-key IDs, GitHub/Slack token formats, credentialed MySQL URLs, and common assigned-secret names. Results:

- Current source/config high-confidence hits: 0.
- Client bundle high-confidence hits: 0.
- Git-history high-confidence hits: 0.
- Sensitive tracked/history filenames: 0.
- `.env` files: none.
- `NEXT_PUBLIC_` secret usage: none.
- Sensitive environment variable names visible to the audit process: none.
- Project/user `.npmrc`: none.

The scan intentionally did not print any candidate value. Because Gitleaks was unavailable, this custom pattern scan has lower entropy/provider coverage than a dedicated enterprise secret scanner.

## 5. Git history and repository hygiene

- 377 tracked files and 56 commits were inspected.
- Remote URLs use ordinary GitHub HTTPS URLs without embedded credentials.
- No `.env`, database dump, private key, certificate store, or backup filename appeared in tracked history.
- `.gitignore` already covered `node_modules`, `.next`, `out`, `.env*`, logs, QA screenshots, OS files, and TypeScript build metadata.
- Added `/output/` and `/.tmp-production-qa/` for browser-profile/test artifacts.
- No history rewrite was performed or recommended because no committed secret was confirmed.

If a real credential is later confirmed, revoke/rotate it first, assess access logs, then coordinate any history rewrite with all collaborators. Deleting only the current file is insufficient.

## 6. Supply-chain security assessment

### Registry and lock controls

- Registry: `https://registry.npmjs.org/`.
- Lockfile/manifest versions and root dependency sets match.
- Resolved artifacts use npm registry HTTPS URLs and integrity hashes.
- No project or user `.npmrc` overrides were present.
- No Git hooks path or unusual URL rewrite was configured.
- Git credential helpers are OS-managed; no credential value was printed.

### Lifecycle and build scripts

- Root package has no `preinstall`, `install`, `postinstall`, or `prepare` script.
- No locked or installed dependency exposes those lifecycle scripts in the current graph.
- Reinstallation was performed with `--ignore-scripts` and the production build still passed.
- Application scripts are limited to development/build/start, TypeScript, and local security checks.

### Package signature limitation

`npm audit signatures` was executed but failed because DNS resolution for the Sigstore TUF CDN returned `EAI_AGAIN`. Registry signature verification is therefore **not tested**, not passed. Retry from CI or a network that can reach `tuf-repo-cdn.sigstore.dev`.

### Scanner availability

| Tool | Result |
| --- | --- |
| npm audit | Executed; zero findings |
| npm outdated | Executed; maintenance updates listed above |
| Custom lock/source/bundle scan | Executed; passed |
| Masked Git-history scan | Executed; zero high-confidence hits |
| Gitleaks | Unavailable; not installed |
| OSV-Scanner | Unavailable; not installed |
| Semgrep | Unavailable; not installed |
| npm registry signature audit | Executed; inconclusive due Sigstore DNS failure |

No unknown tool or package was installed merely to expand scanner coverage.

### License inventory

All 60 lock entries declare a license. The inventory includes MIT, Apache-2.0, ISC, BSD-3-Clause, 0BSD, CC-BY-4.0, and optional Sharp/libvips packages with LGPL-3.0-or-later combinations. This is not a security finding; distribution obligations require a separate legal/license-policy review.

## 7. Packages updated and files modified

### Package updates

- Previously updated: Next.js 16.4.0 to 16.4.3, including matching Next runtime packages and Sharp 0.35.5 resolution.
- This audit: no additional package version was changed because no new vulnerable dependency was confirmed.

### Files modified by this audit

- `.gitignore`: excluded browser-profile and temporary QA output directories.
- `package.json`: added the repeatable `security:supply-chain` command.
- `scripts/security-supply-chain-audit.mjs`: added manifest/lock/origin/integrity/lifecycle/duplicate/ignore/secret/bundle assertions.
- `SECURITY_SUPPLY_CHAIN_AUDIT.md`: added this report.

Previously modified security files and dependency upgrades remain documented in the other security reports. The existing `output/` directory was not edited or deleted.

## 8. Before-and-after results

| Control | Before | After | Status |
| --- | --- | --- | --- |
| Next.js advisories | 16.4.0; npm advisories present | 16.4.3; audit clean | Fixed |
| QA browser-profile Git protection | `output/` visible as untracked | `output/` and `.tmp-production-qa/` ignored | Fixed forward |
| Repeatable supply-chain assertions | None | `npm run security:supply-chain` | Added and passing |
| Reproducible install | Existing `node_modules` state | `npm ci --ignore-scripts` completed | Verified with Node warning |
| Dependency vulnerabilities | 0 after previous upgrade | 0 | Passed |
| Node runtime | 24.13.0 | Still 24.13.0; project requires 24.22.1 | Unresolved host update |
| Secret scan | No prior consolidated result | 0 high-confidence source/bundle/history hits | Passed within stated limitations |
| Registry signatures | Unknown | Attempted; Sigstore DNS failure | Not tested/inconclusive |

## 9. Build and regression results

| Test | Actual result |
| --- | --- |
| Clean install | `npm ci --ignore-scripts` passed; 0 vulnerabilities; EBADENGINE warning recorded |
| TypeScript | `npm run lint` passed |
| Production build | `npm run build` passed; 152 pages and Proxy generated |
| Production dependency audit | `npm run security:audit` passed; 0 findings |
| Supply-chain regression | Passed: 60 packages, 343 source/config files, 63 browser artifacts |
| API/header regression | `npm run security:api` passed |
| Injection regression | Passed: 338 source files, 17 local HTTP probes |

## 10. Unresolved risks and recommendations

1. Upgrade every host to Node 24.22.1 or a later approved patched Node 24 release, then rerun the clean install and test suite.
2. Existing browser-profile artifacts remain on local disk. Securely remove them after confirming they are no longer required; do not commit or share them.
3. Retry `npm audit signatures` from CI/network with Sigstore access.
4. Add organization-approved Gitleaks and OSV-Scanner jobs in CI rather than installing ad hoc binaries during this audit.
5. Consider a tested React/React DOM 19.3.1 patch update. It is maintenance, not a current vulnerability fix.
6. Align `@types/node` to the Node 24 line (currently 24.19.2) in a separate tested change; do not jump automatically to Node 26 types.
7. Define an approved-license policy and review LGPL/CC attribution/distribution obligations separately.
8. The claimed Node/MySQL backend is absent. Its dependencies, registry settings, connection TLS, credential management, migrations, and supply chain remain unaudited.
9. Run dependency/security checks in CI on every lockfile change and on a schedule; fail on high/critical advisories and unexpected package sources/lifecycle scripts.

## 11. Final dependency and secrets checklist

### Dependencies and runtime

- [x] One authoritative npm lockfile is present and consistent with the manifest.
- [x] All locked artifacts use the npm registry and have integrity hashes.
- [x] No Git/file/direct-URL/private registry dependency found.
- [x] No install lifecycle script found in the current dependency graph.
- [x] Production and development dependencies are separated.
- [x] Current npm vulnerability audit reports zero findings.
- [ ] Deployment hosts run patched Node 24.22.1 or later approved 24.x.
- [ ] React patch and Node type-definition maintenance updates are separately tested.
- [ ] Registry signature verification passes in CI.

### Secrets and repository hygiene

- [x] `.env*`, dependencies, build output, logs, browser profiles, and QA temp output are ignored.
- [x] No high-confidence secret detected in current source, client bundles, or Git history.
- [x] No sensitive filename found in tracked Git history.
- [x] No secret-bearing npm configuration found.
- [ ] Organization-approved entropy/provider-aware secret scanning runs in CI and pre-commit workflows.
- [ ] Existing local browser-profile artifacts are securely removed when no longer needed.
- [ ] Confirmed exposed credentials, if ever found, are revoked/rotated before history cleanup.

### CI and operations

- [ ] CI uses `npm ci` from the committed lockfile in a clean environment.
- [ ] CI runs audit, supply-chain, TypeScript, build, API, and injection checks.
- [ ] Lockfile changes receive review for new sources, lifecycle scripts, maintainers, and unexpected package growth.
- [ ] Dependency updates have compatibility tests and a vulnerability-patching SLA.
- [ ] Production secrets are injected server-side through an approved secret manager.
- [ ] The missing backend/MySQL repository and deployment configuration receive the same audit.

## Official runtime references

- Node.js October 2026 security release: https://nodejs.org/en/blog/vulnerability/october-2026-security-releases
- Node.js 24.22.1 download archive: https://nodejs.org/en/download/archive/v24.22.1
