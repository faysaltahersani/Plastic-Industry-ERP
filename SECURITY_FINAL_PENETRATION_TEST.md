# Final Penetration Test and Security Readiness Assessment

Assessment date: 2026-10-25  
Target: `D:\Plastic Industry ERP\Web`  
Runtime target: local production build at `http://localhost:3000`  
Authorization and safety: repository inspection and non-destructive testing of the user-owned local application only. Synthetic requests were used. No production system, third-party service, real credential, destructive payload, denial-of-service test, database mutation, or proprietary-code upload was used.

## Final security status

**Not Ready for Production.**

The application exposes personnel-like, payroll, finance, document, audit, permission, and administrative pages without authentication. Invalid bearer tokens and tampered session cookies do not change access. Alternate user identifiers can be requested anonymously. There is no server-side authentication, RBAC, object authorization, authoritative business layer, API, or database in this checkout. These are architecture-level production blockers, not cosmetic defects that can be repaired safely in the UI.

The implemented browser and request-boundary hardening is effective and regression-tested, and the current production dependency audit reports no known vulnerability. Those controls do not compensate for the missing identity and authorization boundary.

## Scope and actual architecture

### In scope

- 151 files under `app`, including 146 source `page.tsx` files and 152 routes emitted by the production build.
- 191 component files.
- Dynamic page families under `/approvals`, `/bi`, `/costing`, `/crm`, `/documents`, `/exports`, `/finance`, `/hr-payroll`, `/imports`, `/logistics`, `/machines`, `/maintenance`, `/molds`, `/planning`, `/production`, `/quality-control`, `/reports`, `/sales`, `/scrap-recycling`, and `/warehouse`.
- Administrative and sensitive-looking pages under `/user-access`, `/audit-log`, `/finance`, `/hr-payroll`, `/documents`, `/procurement`, and other ERP modules.
- Next.js configuration, request Proxy, error boundaries, browser storage, CSV exports, package metadata, lockfile, generated browser artifacts, and Git history.
- The local Next.js 16.4.3 production server.

### Not present in the supplied repository

- Route Handlers or another HTTP API implementation.
- Server Actions or a standalone Node.js backend.
- Authentication provider, login flow, JWT verification, sessions, refresh tokens, password reset, or controlled role accounts.
- Server-side RBAC, tenant enforcement, ownership checks, or object/function authorization.
- MySQL client, schema, migrations, queries, constraints, transactions, or database configuration.
- File upload/download implementation, object storage, webhooks, payment gateway, email/SMS provider, or other external integration.
- Existing unit, integration, or end-to-end application test framework.

Accordingly, SQL injection, database isolation, transaction rollback, row locks, TLS to MySQL, database least privilege, JWT cryptography, session invalidation, password reset, authenticated role escalation, real file uploads, and webhook verification could not be executed. The absence of these components is not a passing result.

### Infrastructure boundary

Only the local application server was available. CDN/WAF, load balancer, reverse proxy, TLS termination, container/VM permissions, production environment variables, database network policy, backups, secrets manager, centralized logs, SIEM, alerting, deployment identities, incident response, and disaster recovery were not accessible.

## Methodology

1. Reviewed all nine existing security reports, the current dirty diff, recent repository history, package scripts, lockfile, security scripts, and relevant source/configuration files.
2. Re-inventoried routes, backend/auth/database evidence, browser persistence, exports, and tests rather than accepting report claims.
3. Ran TypeScript validation and a clean production build.
4. Ran npm SCA, lockfile/integrity checks, current-tree and history secret-pattern checks, static injection scans, configuration tests, business-logic checks, privacy checks, and non-destructive local DAST.
5. Reproduced every confirmed unresolved issue that can be tested in this architecture and reran regression tests for previously fixed issues.
6. Manually reviewed scanner-relevant matches to avoid presenting UI text, static demo data, or unavailable backend controls as exploitable code.

Dedicated Semgrep, OWASP ZAP, OSV-Scanner, Gitleaks, Trivy, Nuclei, and ESLint security plugins were unavailable and were not executed. Custom source and HTTP tests are evidence for the stated probes only; they are not represented as equivalent coverage for every dedicated product.

## Consolidated vulnerability register

Precise CVSS 4.0 scores are not assigned because the actual deployment exposure, data classification, identity design, backend behavior, and production controls are absent. Severity combines demonstrated behavior with likely ERP business impact.

| ID | Severity | Finding | Preconditions / complexity | CIA impact | Status |
|---|---|---|---|---|---|
| PT-001 | Critical | Missing authentication and server-side authorization on sensitive and administrative pages | Network access; low complexity; no privileges | High C, potentially High I when real mutations exist | Confirmed, unresolved |
| PT-002 | High | Security-critical workflows and approvals are presentation-only | Network/browser access; low complexity | High I and business assurance risk | Confirmed, unresolved architecture |
| PT-003 | High/Medium | Organization records persist in plaintext browser `localStorage` without approved expiry | Browser/profile or same-origin script access | High C/I if real data; impact depends on data | Confirmed, unresolved design |
| PT-004 | High | Installed Node 24.13.0 is below repository policy `>=24.22.1 <25` | Host/runtime access or exploitation of a runtime defect | Deployment-dependent C/I/A | Confirmed host mismatch |
| PT-005 | High | No real security logging, immutable audit pipeline, monitoring, or alerting | Any successful misuse | High detection/response and accountability impact | Confirmed, unresolved infrastructure/backend |
| PT-006 | Medium | Production CSP permits inline scripts and styles | Requires an injection primitive; none confirmed in current source | Raises XSS impact if a future/source-adjacent sink appears | Confirmed, partially mitigated |
| PT-007 | Medium for future APIs | No demonstrated rate limit, idempotency, or business-flow abuse controls | Requires future mutation/expensive endpoint | Potential I/A and fraud risk | Unresolved; endpoint absent |
| PT-008 | Low | Unsupported TRACE receives a generic 500 and emits an internal server stack | Network access; low complexity | Low availability/operational information risk | Confirmed at framework/ingress boundary |
| PT-009 | Informational | Two optional image packages are reported extraneous by `npm ls`; `npm prune --dry-run` removes nothing | Local dependency state | No demonstrated security impact | Observed |

## Confirmed finding details

### PT-001 — missing authentication, RBAC, and object authorization

Root cause: the repository contains no identity/session implementation or authoritative server boundary. The permission, MFA, session, and audit interfaces render static/demo data.

Evidence:

- Anonymous `GET` requests to representative user, permission, session, audit, payroll, finance, and document pages return HTTP 200.
- Adding a deliberately invalid bearer token produces the same status and body digest as the anonymous request.
- Adding a deliberately tampered session cookie produces the same status and body digest.
- `/user-access/users/EMP-1001` and `/user-access/users/EMP-1002` are both anonymously retrievable and return distinct records.
- Source inventory finds no authentication package, token verification, protected-route guard, server permission check, or backend data access layer.

Safe reproduction:

```powershell
Invoke-WebRequest http://localhost:3000/user-access/users/EMP-1001 -UseBasicParsing
Invoke-WebRequest http://localhost:3000/user-access/users/EMP-1002 -UseBasicParsing
Invoke-WebRequest http://localhost:3000/user-access/permission-matrix -Headers @{ Authorization = 'Bearer deliberately-invalid-audit-token' } -UseBasicParsing
```

Impact: if deployed with real data or mutations, an unauthenticated attacker could read sensitive information and reach administrative functions. Frontend state changes cannot provide a security boundary.

Required remediation: implement an approved identity architecture and server-managed session, deny-by-default route protection, server-side RBAC, tenant/ownership checks, object- and function-level authorization, CSRF protection where cookie authentication is used, session rotation/revocation, and a role/object integration matrix. Use controlled test accounts only after that implementation exists.

Verification status: **failed/open**. No small safe patch is possible without user/session storage, role semantics, protected-route decisions, and a backend.

### PT-002 — simulated business controls

Root cause: approvals, inventory, finance, procurement, payroll, quality, and status transitions are UI demonstrations rather than authoritative mutations.

Evidence: zero Route Handlers, zero Server Actions, zero database operations, and no server-side domain services. Concurrent invalid POST requests and direct PUT/PATCH/DELETE attempts are rejected with 405, but no successful workflow exists to test for duplicate submission, TOCTOU, rollback, or idempotency.

Impact: displayed success, approval, or audit states do not prove that a protected business transaction occurred.

Required remediation: implement validated server commands, authorization, explicit state machines, idempotency keys, database uniqueness constraints, transactions, conditional updates/locking, audit events, and concurrent integration tests.

Verification status: **open**. Mutation rejection is verified; business correctness is unimplemented.

### PT-003 — browser-local business records

Root cause: several create forms persist records to `localStorage` for prototype behavior.

Evidence: 12 source files access `localStorage`; record-shape and uniqueness checks now protect four persisted create forms, but storage remains readable by any script executing in the origin and lacks an approved retention lifecycle.

Impact: confidentiality and integrity risk if real company, employee, supplier, or financial information is stored there.

Required remediation: keep only non-sensitive UI preferences in browser storage. Persist business records through an authorized backend, with field-level validation, retention/deletion rules, encryption, audit history, and server-side concurrency control.

Verification status: **open design risk**; validation hardening is verified.

### PT-004 — runtime policy mismatch

Root cause: the host runs Node 24.13.0 while `package.json` and `.nvmrc` require a patched Node 24 release at or above 24.22.1.

Impact: the build succeeds, but the tested host is not the production-approved runtime baseline.

Required remediation: install an allowed Node runtime, run `npm ci --ignore-scripts`, rebuild, and rerun the complete regression suite in the deployment image.

Verification status: **open host action**.

### PT-005 — logging and response capability absent

Root cause: the audit-log screens contain presentation data; there is no authenticated server event pipeline.

Impact: access-control failures, abuse, data exports, administrative changes, and security events cannot be reliably detected or investigated.

Required remediation: structured server-side events with request/actor/tenant/action/object/outcome identifiers, allowlisted fields, redaction, access control, tamper-resistant centralized retention, alert rules, tested incident playbooks, and clock synchronization.

Verification status: **open backend/infrastructure action**.

### PT-006 — CSP allows inline execution

Root cause: `script-src` and `style-src` include `'unsafe-inline'` for compatibility with the present Next.js application.

Evidence: header inspection confirms the policy. Static and dynamic probes did not find a current raw HTML or executable reflection sink.

Required remediation: adopt a Next-compatible nonce/hash CSP, remove inline allowances, run browser functional testing, and retain object/base/frame restrictions.

Verification status: **partially mitigated**. Defense-in-depth gap; no current exploitable XSS was confirmed.

### PT-008 — TRACE exceptional handling

Root cause: Next.js rejects TRACE before application Proxy execution and returns a generic 500 while logging an internal stack.

Evidence: a raw local TRACE probe reproduces the behavior; the response body does not expose a filesystem path or stack.

Required remediation: configure the production reverse proxy/load balancer to reject TRACE and unnecessary methods with 405 before Next.js. A custom server was not introduced solely for this low-severity edge condition because it would change deployment architecture.

Verification status: **open infrastructure action**.

## Previous audit finding verification

| Previous finding | Current evidence | Regression coverage | Result |
|---|---|---|---|
| Vulnerable Next.js 16.4.0 | Lockfile resolves Next.js 16.4.3; npm audit reports zero production vulnerabilities | `security:audit`, supply-chain scanner, production build | Fixed and verified |
| Missing baseline security headers | CSP, HSTS in production, nosniff, frame denial, referrer and permissions policies returned | `security:api`, `security:dast` | Fixed and verified |
| Sensitive page cacheability | Dynamic responses return private/no-store/no-cache | privacy and DAST probes | Fixed and verified |
| Malformed percent-encoding produced 500 | Three current route families return generic HTTP 400 | injection and DAST probes | Fixed and verified |
| CSV formula injection risk | Dangerous prefixes are neutralized | Six unit assertions in privacy audit | Fixed and verified |
| Weak browser-record identity/shape handling | Four create flows validate record shape and uniqueness; invalid stored collections are preserved | Five unit assertions and source checks | Fixed and verified |
| Framework/error disclosure | Generic 400/404/error boundaries; TRACE client body contains no path/stack | injection, privacy, DAST | Fixed for app paths; TRACE server-log issue open |
| Missing authentication/RBAC | Anonymous/invalid/tampered access still succeeds | DAST auth and alternate-object probes | Not fixed |
| Missing MySQL/backend controls | No database/backend implementation exists | Inventory/source checks only | Not testable; blocker remains |
| Plaintext browser retention | `localStorage` remains in 12 files | privacy and business-logic inventory | Not fixed |
| Missing security telemetry | No real server event pipeline exists | Source inspection | Not fixed |

## Penetration test results by category

### Authentication and authorization

- Authentication bypass: confirmed because there is no authentication gate.
- Horizontal object access: confirmed on alternate user identifiers.
- Vertical privilege/function access: protected-looking administrative pages are anonymously accessible; role-specific server behavior cannot be tested because roles do not exist.
- JWT validation, expiry, algorithm confusion, refresh token, session fixation/invalidation, password reset, account enumeration, and brute-force controls: not testable; the features are absent.
- Frontend privilege manipulation: security cannot be gained or enforced through frontend state; no server authorization exists.

### API, injection, and browser security

- No API endpoints exist. Probes to nonexistent API paths remain 404 and emit no permissive CORS response.
- Twelve POST/PUT/PATCH/DELETE probes to page routes return 405 without changing output.
- SQL injection: no SQL or database sink exists; controlled SQL-like query strings did not execute or alter response behavior.
- Reflected XSS: three controlled payloads were not reflected raw; static review found no `dangerouslySetInnerHTML`, `eval`, dynamic script construction, or equivalent executable sink.
- SSRF/RCE/command injection: no server fetch, process execution, shell, dynamic module, or unsafe deserialization sink was found.
- Path traversal/file upload: no server filesystem or upload handler exists. Malformed route encodings are rejected with generic 400.
- Open redirect/host-header poisoning: controlled `next`, forwarded-host, and forwarded-proto values did not redirect or reflect the untrusted host.
- CSRF, mass assignment, prototype pollution, BOLA/BFLA, and resource exhaustion: no mutation API exists; applicable future controls remain required.
- Forty safe repeated GETs were accepted and none throttled. This is an observation, not a load test and not proof of an exploitable availability issue.

### Business logic and concurrency

- Five browser-record validation assertions pass.
- Twelve concurrent invalid POSTs plus PUT/PATCH/DELETE are rejected with 405 and do not mutate output.
- Duplicate authoritative transactions, status-transition bypass, ownership fields, inventory quantities, financial precision, transaction rollback, idempotency, and row locking cannot be tested without the backend and isolated database requested by the prompt.

## Automated tool results

| Command / test | Scope | Result |
|---|---|---|
| `npm.cmd run lint` | TypeScript compilation | Passed |
| `npm.cmd run build` | Next.js production build | Passed; 152 routes |
| `npm.cmd run security:audit` | npm production SCA | Passed; 0 known vulnerabilities |
| `npm.cmd run security:supply-chain` | 60 lockfile packages, 347 source/config files, 67 browser artifacts | Passed |
| `npm.cmd run security:api` | Security headers and nonexistent API behavior | Passed |
| `npm.cmd run security:injection` | 340 source files and 17 local HTTP probes | Passed |
| `npm.cmd run security:logic` | 18 form files, 12 storage files, five assertions, concurrent invalid mutations | Passed; backend testing unavailable |
| `npm.cmd run security:privacy` | 343 source files, eight exporters, cache/error and CSV tests | Passed; anonymous exposure reported open |
| `npm.cmd run security:dast` | Headers, auth variants, object access, methods, CORS, XSS/SQL-like input, malformed paths, redirect, host, TRACE, repeated reads | Protective assertions passed; PT-001 and PT-008 reported open |
| Git history high-confidence secret-pattern scan | 56 commits | No matching diff line found |
| Dedicated Semgrep/ZAP/OSV/Gitleaks/Trivy/Nuclei | Not installed | Not executed |

## Files and configurations changed in this final pass

- `package.json`: added one repeatable `security:regression` command that composes all available validation and security suites.
- `SECURITY_FINAL_PENETRATION_TEST.md`: added this final evidence-based assessment.

No application behavior, dependency version, database, deployment configuration, or production system was changed in this final pass.

## Production configuration review

### Verified in source or local runtime

- Next.js framework disclosure disabled.
- Production CSP, HSTS, nosniff, frame denial, referrer policy, permissions policy, and cross-domain policy are emitted.
- Sensitive-looking page responses use private/no-store/no-cache.
- Malformed encoding receives generic 400; not-found and application error handling are generic.
- Production source maps are not published by project configuration, and generated artifacts are inspected for known secret patterns.
- `.env*`, logs, build output, browser QA artifacts, and dependency directories are ignored.
- Package engine policy and `.nvmrc` express the required Node baseline.

### Must be verified or implemented in deployment/infrastructure

- HTTPS redirect, certificate lifecycle, TLS versions/ciphers, proxy trust, request/body limits, method allowlist, WAF, and edge rate limiting.
- Secure/HttpOnly/SameSite session cookies and key rotation after an identity design exists.
- Origin allowlist and credential policy if cross-origin APIs are introduced.
- Secret manager, environment access, rotation, break-glass process, and deployment-identity least privilege.
- MySQL TLS, network allowlist, least-privilege accounts, query safety, schema constraints, encrypted backups, restoration tests, and secure deletion.
- File storage permissions, malware scanning, extension/MIME/signature checks, isolated serving, and download authorization if uploads are added.
- Central logs, audit retention, alerting, monitoring, on-call ownership, incident response, and evidence preservation.
- Patched Node runtime in the actual build and deployment image.

## Prioritized remediation roadmap

1. **Block production deployment.** Confirm that all displayed records are synthetic and keep the application inaccessible to untrusted networks.
2. **Implement identity and authorization.** Server-managed authentication, deny-by-default protection, RBAC, tenant/ownership and object/function checks, session security, and controlled role tests.
3. **Implement an authoritative backend and MySQL design.** Validated commands, parameterized access, constraints, transactions, locks/conditional updates, idempotency, and immutable audit events.
4. **Move business records out of browser storage.** Establish privacy classification, minimization, retention, encryption, deletion, export authorization, and consent/legal requirements.
5. **Establish operational controls.** Structured redacted logging, monitoring, alerting, rate limits, abuse controls, backups/restoration, incident response, and secret rotation.
6. **Patch and retest the deployment runtime.** Use Node `>=24.22.1 <25`, reinstall deterministically, build, run the full suite, and scan the deployment image.
7. **Harden CSP and ingress.** Move to nonce/hash CSP and reject TRACE/unneeded methods at the proxy.
8. **Perform staging reassessment.** Authenticated ZAP or equivalent, Semgrep, OSV, Gitleaks, container/IaC scanning, role/object authorization matrix, API tests, MySQL integrity tests, upload tests, and safe concurrency tests using synthetic data.

## Release gate checklist

- [ ] PT-001 closed with authenticated server-side authorization tests
- [ ] Real role, tenant, and object matrix passes across adjacent endpoints
- [ ] Backend/API and MySQL implementation passes injection, integrity, transaction, and concurrency tests
- [ ] Sensitive demo data is confirmed synthetic or removed from browser bundles
- [ ] Business records no longer rely on plaintext indefinite browser storage
- [ ] Secure sessions, CSRF controls, reset/recovery, throttling, and revocation are tested
- [ ] Central audit logging, monitoring, alerting, and incident response are operational
- [ ] Production Node version satisfies repository policy
- [ ] TLS, proxy, CORS, request limits, method policy, secrets, permissions, and backups are verified
- [ ] Authenticated DAST and dedicated SAST/SCA/secrets/container scans complete in staging
- [ ] All Critical and High findings are closed or formally risk-accepted by an accountable owner

Passing the current automated suite demonstrates that the implemented hardening behaves as tested. It does not demonstrate production security while the identity, authorization, backend, database, and operational control planes are absent.
