# Comprehensive Security Assessment — SAST, DAST, SCA, and OWASP

Assessment date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web`  
Runtime tested: local production build at `http://localhost:3000`  
Safety: source inspection and non-destructive synthetic requests only. No production target, real credential, third-party service, real user record, denial-of-service test, database, upload, or destructive workflow was used.

Standards mapped: [OWASP Top 10:2025](https://top10.owasp.org/2025/) and [OWASP API Security Top 10:2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/), the current released editions at the assessment date.

## Executive assessment

The repository is a Next.js/React ERP interface prototype, not the described Next.js/Node.js/MySQL production system. It contains 151 application files, 191 component files, 152 generated routes/pages, 18 form files, and 12 browser-storage files, but **zero** Route Handlers, Server Actions, standalone backend controllers/services, database clients, SQL statements, schemas, migrations, authentication providers, or real automated application test files.

The code and local runtime were assessed using TypeScript compilation, custom source scanners, npm SCA, lockfile/integrity inspection, Git-history secret patterns, generated browser-bundle inspection, and a custom non-destructive DAST suite. Dedicated Semgrep, OWASP ZAP, OSV-Scanner, Gitleaks, Trivy, Nuclei, and ESLint security tooling was unavailable and was not executed.

The primary result is unchanged and decisive: the application is **not production-ready**. Anonymous callers can retrieve user, session, audit, payroll, document, finance, and administrative pages, and invalid or tampered authentication material has no effect because authentication does not exist. This is a critical Broken Access Control and Authentication Failure condition if any displayed records are real.

No executable SQL-injection, command-injection, SSRF, filesystem traversal, unsafe deserialization, real upload, open redirect, reflected XSS, DOM-XSS sink, or vulnerable production dependency was confirmed in the supplied checkout. Those backend attack surfaces are mostly absent, not proven secure for an unavailable backend.

## Repository assessment

| Surface | Observed |
|---|---:|
| `app/` files | 151 |
| `components/` files | 191 |
| Production pages/routes generated | 152 |
| Form files | 18 |
| `localStorage` persistence files | 12 |
| Route Handlers | 0 |
| Server Actions | 0 |
| Database/ORM evidence | 0 files |
| Real authentication implementation | 0 |
| Existing application test files | 0 |
| Locked dependency packages | 60 |
| Git commits scanned for high-confidence secret patterns | 56 |
| Production browser source maps | 0 |

## Testing tools and limitations

### Executed

- TypeScript `tsc --noEmit`.
- Next.js production build.
- `npm audit --omit=dev --audit-level=high`.
- `npm ls --all --json` dependency-tree validation.
- Custom API/header, injection, business-logic, privacy, supply-chain, and DAST regression suites.
- Lockfile source/integrity/install-script checks.
- Source and production-browser-bundle secret-pattern scans.
- Five high-confidence secret-pattern families across 56 Git commit diffs.
- Manual review of sensitive routes, storage, exports, error handling, security headers, CSP, configuration, dynamic parameters, and representative business workflows.

### Not available / not executed

| Tool | Result |
|---|---|
| Semgrep | Not installed; not executed |
| OWASP ZAP baseline/full scan | Not installed; not executed |
| OSV-Scanner | Not installed; not executed |
| Gitleaks | Not installed; not executed |
| Trivy | Not installed; not executed |
| Nuclei | Not installed; not executed |
| ESLint security rules | ESLint not installed; not executed |

The custom checks are reproducible and useful but are not represented as substitutes for a full authenticated ZAP scan, Semgrep ruleset, or infrastructure assessment.

## Consolidated risk register

| ID | Severity | OWASP mapping | Finding | Status |
|---|---|---|---|---|
| SEC-001 | Critical | A01, A07; API1, API2, API5 analogue | Anonymous access to sensitive-looking ERP and administrative pages; invalid tokens/cookies do not change access | Unresolved |
| SEC-002 | High | A06 | Business rules, approvals, stock, payments, and roles are presentation-only; no authoritative server control plane | Unresolved |
| SEC-003 | High | A09 | No real structured security logging, immutable audit trail, alerting, access controls, or retention pipeline | Unresolved |
| SEC-004 | High | A03 | Installed Node `24.13.0` is below repository policy `>=24.22.1 <25` | Unresolved host update |
| SEC-005 | High/Medium | A04 | Sensitive organization drafts can persist unencrypted in browser `localStorage` without approved expiry | Unresolved pending retention design |
| SEC-006 | Medium | A02 | Production CSP still permits inline script/style execution; no exploitable source XSS sink was found | Partially mitigated |
| SEC-007 | Medium for future APIs | API4, API6 | No rate limiting or business-flow abuse controls; no real mutation/API currently exists | Unresolved architecture |
| SEC-008 | Low | A10 | Raw TRACE request returns a generic HTTP 500 before application Proxy execution and writes a server stack | Unresolved ingress/framework boundary |
| SEC-009 | Informational | A03 | Two optional image-runtime packages appear as extraneous in `npm ls`; `npm prune --dry-run` reports no removal | Accepted observation |

## Confirmed unresolved findings

### SEC-001 — missing authentication and server-side authorization

Severity: **Critical**  
OWASP: **A01:2025 Broken Access Control**, **A07:2025 Authentication Failures**; page-level analogue of API1/API2/API5  
Affected routes: user profiles, permission matrix, session history, audit log, payroll, finance, documents, and other ERP modules.

Evidence:

- Anonymous representative requests return HTTP 200.
- Requests with a deliberately invalid bearer token and deliberately tampered session cookie return the same profile response as an anonymous request.
- Two different user-record URLs return distinct record pages without authentication.
- Administrative and sensitive finance/payroll routes are directly reachable.

Safe reproduction:

```powershell
curl.exe -i http://localhost:3000/user-access/users/EMP-1001
curl.exe -i -H "Authorization: Bearer deliberately-invalid-audit-token" http://localhost:3000/user-access/users/EMP-1001
curl.exe -i http://localhost:3000/user-access/users/EMP-1002
```

Impact: unauthorized disclosure and use of personal, payroll, session, audit, document, operational, and administrative functionality if real data/actions are connected.

Remediation: implement a server identity/session system, deny-by-default route protection, per-operation and per-object authorization, tenant scope, account-status enforcement, session invalidation, and authorization inside every Server Action/API/DAL operation. A client-only login page or hidden navigation is not a fix.

### SEC-002 — security-critical business logic is not implemented

Severity: **High**  
OWASP: **A06:2025 Insecure Design**

Approvals, inventory movements, supplier/customer payments, payroll, document controls, production state, and role changes mostly render static data or success notifications. There is no server state machine, database transaction, row lock, idempotency, or audit write.

Impact: users may receive success feedback without a committed business outcome; a future backend could accept skipped states, stale approvals, duplicate submissions, or client-calculated values unless redesigned.

Remediation: implement authenticated server mutations using strict request schemas, explicit state-transition rules, fixed-precision calculations, database constraints, conditional writes, transactions, idempotency keys, and committed audit events.

### SEC-003 — no real logging or alerting

Severity: **High**  
OWASP: **A09:2025 Security Logging and Alerting Failures**

The audit/session screens are static demonstration data. There is no operational event sink, log redaction, immutable audit store, retention configuration, alerting, or access-control configuration. No application console logging was found, which avoids one leakage path but does not provide detection.

Remediation: add structured allowlisted server events; centralized secret/PII redaction; protected storage; rotation and retention; alerts for authentication abuse, authorization denials, privileged changes, and integrity failures; and traceable correlation IDs that contain no secrets.

### SEC-004 — runtime below repository security policy

Severity: **High host/deployment risk**  
OWASP: **A03:2025 Software Supply Chain Failures**

The repository requires Node `>=24.22.1 <25`; the tested host runs Node `24.13.0`. The code policy and `.nvmrc` are correct, but the host has not adopted them.

Remediation: install the required patched Node 24 runtime, recreate `node_modules` with `npm ci --ignore-scripts`, rebuild, and rerun all security tests.

### SEC-005 — browser-local retention of sensitive drafts

Severity: **High with real data; Medium in the prototype**  
OWASP: **A04:2025 Cryptographic Failures**

Registration, tax, contact, address, employee, and site draft values may persist in origin-readable `localStorage` without an approved expiry. Browser-side encryption would not create a reliable trust boundary because client code would also need the key.

Remediation requires an approved retention decision: minimize retained fields, prefer an authenticated server draft store for sensitive data, expire drafts, and define cleanup. Existing drafts were not deleted or migrated without approval.

### SEC-006 — CSP permits inline execution

Severity: **Medium defense-in-depth**  
OWASP: **A02:2025 Security Misconfiguration**

The production CSP includes `script-src 'unsafe-inline'` and `style-src 'unsafe-inline'`. Other directives are restrictive and no exploitable source XSS sink was found, but inline allowances reduce CSP's ability to contain a future injection.

Remediation: adopt request nonces or compatible script hashes using the documented Next.js CSP pattern, remove inline script permission, and reduce inline styles where practical. This should be regression-tested across all 152 pages because nonce-based rendering can alter caching behavior.

### SEC-008 — unsupported TRACE produces HTTP 500

Severity: **Low**  
OWASP: **A10:2025 Mishandling of Exceptional Conditions**

A raw TRACE request receives a generic HTTP 500 and causes Next.js to log an internal stack. The application `proxy.ts` does not execute because Next.js rejects construction of the request first. The response did not expose a local path or stack to the client.

Remediation: reject TRACE and other unnecessary methods with HTTP 405 at the reverse proxy/load balancer before Next.js. A custom Next.js server was not introduced solely for this low-severity edge case because that would materially alter deployment architecture.

## Resolved findings and verification

| Finding | Fix | Verification |
|---|---|---|
| Vulnerable Next.js runtime dependency | Upgraded Next.js 16.4.0 to 16.4.3 | `npm audit`: 0 known production vulnerabilities; full build passed |
| Missing response security headers | CSP, HSTS, framing, MIME, referrer, permissions, and banner controls | API suite verifies representative responses |
| Malformed route encoding caused HTTP 500 | Request-boundary safe decode and generic HTTP 400 | Three current DAST probes and six original route-family probes pass |
| Public/shared caching of sensitive pages | `private, no-store` application response policy | Four sensitive page cache probes pass; static assets remain immutable |
| CSV spreadsheet formula injection | Shared CSV encoder neutralizes formula prefixes | Six unit assertions and eight exporter adoption checks pass |
| Duplicate browser-local entity codes and invalid storage replacement | Canonical identity validation and fail-closed stored-list checks | Five validation assertions and four form guards pass |
| Missing safe application error fallback | Generic application/root error boundaries | Source guards and generic 400/404 disclosure probes pass |
| Generated/repository artifact exposure | Ignore rules and bundle/history scans | Supply-chain suite and Git-history pattern scan pass |

## SAST report

### Actual scans

- TypeScript compilation passed.
- Custom injection source scan reviewed 340 source files.
- Privacy source scan reviewed 343 source files.
- Supply-chain source/config scan reviewed 347 files and 67 generated browser artifacts.
- Manual searches covered dynamic code execution, process execution, SQL/ORM, unsafe HTML, URL fetching, filesystem operations, redirects, deserialization, regular-expression construction, route decoding, environment usage, cookies, tokens, logging, uploads, and browser persistence.

### Confirmed result

No executable SQL, command, server filesystem, SSRF, unsafe deserialization, real upload, server redirect, or direct HTML injection sink exists. React text rendering provides output encoding for the inspected values. Route decoding and CSV exports retain their previously added safety guards.

### Suspicious patterns reviewed as false positives / non-exploitable in this checkout

- Authentication/session keywords occur in static demonstration screens, not authentication code.
- “Upload” controls either render demonstration workflows or read a local filename only; no bytes are transmitted.
- Financial/database terminology is display content, not SQL or authoritative calculation code.
- `throw new Error` in four create forms is local control flow for invalid browser-storage shape; messages are caught and not disclosed.
- Server `.map` files exist inside local `.next/server` output, but zero browser `.map` files are emitted under `/_next/static` or `public/`.
- Blob-based CSV downloads revoke object URLs and do not create server files.

### Limitations

Semgrep and ESLint security rules were not available. The unavailable backend, API, SQL, authentication, and infrastructure cannot be statically analyzed from this repository.

## DAST report

### Executed probes

- 8 representative page/status/header checks.
- Anonymous, invalid bearer token, and tampered session-cookie comparison.
- Alternate user-record access comparison.
- 12 POST/PUT/PATCH/DELETE attempts against page-only business/admin paths.
- Cross-origin preflight and CORS header checks.
- TRACE behavior.
- 3 safe reflected/injection query payloads.
- Open-redirect and forwarded-host probes.
- 3 malformed percent-encoding paths.
- 40 safe repeated GET requests for rate-limit observation.
- Existing 17 injection/robustness probes, 12 concurrent invalid POST probes, API nonexistence checks, security-header checks, and privacy/error checks.

### Results

- Security headers, no-store policy, CORS denial, open-redirect, host-reflection, raw-script reflection, malformed-path, and unsupported page-mutation checks passed.
- Anonymous and alternate-record access failed security expectations and remains critical.
- Invalid/tampered authentication material is ignored because authentication does not exist.
- 0 of 40 lightweight GET requests were rate limited. No expensive or state-changing endpoint exists, so no denial-of-service conclusion was drawn.
- TRACE produced a generic 500 and remains a low-severity ingress/framework finding.
- OWASP ZAP was unavailable; this was a custom HTTP DAST suite, not a ZAP scan.

## SCA and supply-chain report

| Check | Actual result |
|---|---|
| `npm audit --omit=dev --audit-level=high` | 0 known vulnerabilities |
| Lockfile version | v3 |
| Locked packages | 60 |
| Non-registry/Git/URL package sources | None |
| Missing integrity hashes on resolved packages | None |
| Locked packages declaring install scripts | None |
| Duplicate locked versions | None |
| Direct production dependencies | 3 |
| Direct development dependencies | 4 |
| Git commits scanned | 56 |
| High-confidence secret pattern matches in Git diff history | 0 |
| Browser-bundle secret pattern findings | 0 |
| npm dependency-tree problems | 2 optional image-runtime packages reported extraneous |
| `npm prune --dry-run` | No removal proposed; host engine warning remains |

No dependency was changed in this comprehensive pass. The prior targeted Next.js patch upgrade remains in place. OSV-Scanner, Trivy, and other external SCA tools were unavailable.

## OWASP Top 10:2025 assessment

| Category | Assessment |
|---|---|
| A01 Broken Access Control | **Fail — Critical.** Anonymous access and alternate user records confirmed. |
| A02 Security Misconfiguration | **Partial.** Strong baseline headers/no-store/error responses; inline CSP allowances and deployment controls remain. |
| A03 Software Supply Chain Failures | **Partial.** Locked registry dependencies, integrity hashes, zero npm advisories; host Node below policy and dedicated scanners unavailable. |
| A04 Cryptographic Failures | **Fail/Unverified.** Browser drafts are plaintext; database, backup, KMS, TLS termination, and password hashing absent. |
| A05 Injection | **No confirmed executable sink.** Source and HTTP probes passed; unavailable backend remains untested. |
| A06 Insecure Design | **Fail — High.** Security-critical workflows are presentation-only. |
| A07 Authentication Failures | **Fail — Critical.** No authentication/session lifecycle exists. |
| A08 Software or Data Integrity Failures | **Partial.** Lockfile/integrity checks and CSV protections pass; no signed deployment/update pipeline or authoritative data layer exists. |
| A09 Security Logging and Alerting Failures | **Fail — High.** No operational security telemetry or immutable audit pipeline. |
| A10 Mishandling of Exceptional Conditions | **Partial.** Generic errors and malformed paths fixed; TRACE still triggers generic 500/server stack. |

## OWASP API Security Top 10:2023 assessment

The repository contains zero API endpoints and zero Server Actions. Therefore no API category can be marked as passing. Categories are either not applicable to the supplied code or blocked from testing:

| Category | Assessment |
|---|---|
| API1 BOLA | No API; analogous page-level alternate-record exposure is confirmed. |
| API2 Broken Authentication | No API/authentication; page-level failure is confirmed. |
| API3 Broken Object Property Level Authorization | No request DTO or database object serialization exists; future backend untested. |
| API4 Unrestricted Resource Consumption | No API/expensive handler; no page rate limiting observed. |
| API5 Broken Function Level Authorization | No API; anonymous admin-page exposure is confirmed. |
| API6 Sensitive Business Flows | No real business mutation; presentation-only flows remain an insecure-design risk. |
| API7 SSRF | No outbound URL-fetching sink found. |
| API8 Security Misconfiguration | Baseline headers verified; TLS/proxy/rate limits/infrastructure unverified. |
| API9 Improper Inventory Management | Source inventory confirms zero APIs; no OpenAPI/Swagger/deprecated endpoint inventory exists. |
| API10 Unsafe Consumption of APIs | No external API client exists. |

## Authentication and authorization test results

| Test area | Result |
|---|---|
| Login / registration | Not testable; implementation absent |
| Password policy/hash | Not testable; credential store absent |
| Password reset/recovery | Not testable; implementation absent |
| JWT validation/expiration | **Failed by absence:** invalid bearer token has no effect |
| Session validation/invalidation | **Failed by absence:** tampered session cookie has no effect |
| Logout | Not testable; implementation absent |
| RBAC/admin protection | **Failed:** administrative pages anonymously reachable |
| Horizontal privilege escalation | **Failed:** alternate user records anonymously reachable |
| Vertical privilege escalation | **Failed by absence:** no authenticated privilege boundary |
| Account status enforcement | UI-only; not testable server-side |
| Protected record access | **Failed:** sensitive-looking records anonymously reachable |

## Database and data-protection testing

No MySQL driver, connection, query, schema, migration, database account, or test database exists. Parameter binding, grants, TLS, transaction isolation, locking, backup protection, restoration, sensitive-field encryption/masking, query authorization, and dangerous migration behavior were not tested. No destructive or restoration test was attempted.

The browser-local data checks, privacy report, and business-logic report cover the only persistence that exists in this checkout.

## Security configuration and deployment assessment

### Verified in repository/runtime

- Production CSP and baseline browser security headers.
- HSTS header, with HTTPS termination itself unverified.
- Framework banner disabled.
- Application pages `private, no-store`; hashed assets remain immutable.
- No permissive CORS response.
- No browser source maps.
- Generic 400/404 and error-boundary behavior.
- `.env`, logs, build output, QA browser artifacts, and dependency directories ignored.
- Production dependency advisory count is zero.

### Requires deployment/infrastructure access

- TLS certificate/protocol/cipher configuration and renewal.
- Reverse-proxy trust, method allowlist, request-size limits, forwarded-header sanitation, and rate limits.
- WAF/CDN/cache configuration.
- Secrets manager and rotation.
- Runtime/container hardening and filesystem permissions.
- Network segmentation and database access controls.
- Central logging, monitoring, alerting, backups, recovery, and secure disposal.

## Automated regression commands and results

| Command | Result |
|---|---|
| `npm.cmd run lint` | Passed |
| `npm.cmd run build` | Passed previously with current application source; 152 pages |
| `npm.cmd run security:audit` | Passed; 0 known vulnerabilities |
| `npm.cmd run security:supply-chain` | Passed; 60 packages, 347 source/config files, 67 browser artifacts |
| `npm.cmd run security:api` | Passed; 4 probes |
| `npm.cmd run security:injection` | Passed; 340 source files, 17 HTTP probes |
| `npm.cmd run security:logic` | Passed; 12 concurrent POSTs plus PUT/PATCH/DELETE |
| `npm.cmd run security:privacy` | Passed; 343 source files, 8 exporters, 6 CSV assertions, 4 cache probes |
| `npm.cmd run security:dast` | Completed; protective probes passed, critical auth/record exposure and TRACE 500 explicitly reported unresolved |
| Git-history pattern scan | Passed; 56 commits, 5 high-confidence pattern families, 0 matching diff lines |

## Files modified in this comprehensive pass

- `scripts/security-dast-audit.mjs`
- `package.json`
- `SECURITY_COMPREHENSIVE_ASSESSMENT.md`

No dependency version was changed in this pass. Existing user changes and prior security hardening were preserved.

## Production-readiness checklist

- [x] Reproducible local SAST-style source scans
- [x] Reproducible local non-destructive DAST suite
- [x] npm advisory, lockfile, source, bundle, and Git-history supply-chain checks
- [x] OWASP Top 10:2025 and API Top 10:2023 mappings
- [x] Security headers, private caching, generic errors, malformed-path handling, and CSV protection verified
- [x] Full production build and TypeScript validation
- [ ] Authenticated server identity/session lifecycle
- [ ] Server-side RBAC, tenant, ownership, and object/function authorization
- [ ] Authoritative validated API/Server Action and server-only DAL
- [ ] Database schema, constraints, transactions, least privilege, and TLS
- [ ] Rate limits, method allowlist, request-size limits, and abuse controls at ingress
- [ ] Structured redacted security logs, immutable audit events, monitoring, and alerting
- [ ] Approved privacy retention, encryption, backup, recovery, and secure deletion controls
- [ ] Patched Node runtime installed on the host
- [ ] CSP nonce/hash migration removing inline script allowance
- [ ] Authenticated ZAP scan and authenticated authorization matrix against staging
- [ ] Dedicated Semgrep/OSV/Gitleaks/Trivy scans in CI

Until the critical authentication/authorization boundary and authoritative backend exist, this application must remain a non-production demonstration with synthetic data only.
