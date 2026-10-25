# Next.js and Node.js Application Security Audit

Audit date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web`  
Safety: Source review, generated-bundle inspection, dependency analysis, production build, and non-destructive local HTTP requests only. No production system, credential, third-party service, or real data was accessed or changed.

## Executive summary

This checkout is a large Next.js/React ERP interface prototype. It does **not** contain the claimed standalone Node.js API, Express application, MySQL integration, authentication service, API routes, Server Actions, or deployment/reverse-proxy configuration. Therefore the frontend and Next.js runtime could be tested, while backend authorization, SQL, cookies, sessions, CORS, rate limits, uploads, proxy trust, and database controls could not be verified.

Two security defects were fixed and verified in the supplied code:

1. Next.js was upgraded from vulnerable `16.4.0` to `16.4.3`; the production dependency audit now reports zero known vulnerabilities.
2. A production-aware CSP and baseline response security headers were added for all application paths and verified on a production server.

The project is **not production-ready**. Anonymous users can still open administration, finance, approval, and user-management screens because there is no identity/session layer or server-side RBAC. This is the primary critical blocker. The local Node runtime is also behind the October 2026 patched LTS release; the repository now declares Node `24.22.1`, but the machine must still be upgraded.

## Scope and repository inventory

- Next.js App Router application: 149 files under `app`, including 146 `page` files.
- UI components: 191 files under `components`; 127 contain client-component directives.
- Production build output: 152 generated routes/pages.
- Route Handlers: 0.
- Pages Router API routes: 0.
- Server Actions: 0.
- Custom Node/Express/Fastify/Koa server: none.
- MySQL/ORM/query layer: none.
- Next.js Proxy: `proxy.ts` now performs request-boundary rejection of malformed percent-encoded paths. It does not implement authentication or authorization.
- Environment files: none. `.gitignore` excludes `.env*` while allowing a future `.env.example`.
- Deployment configuration, Dockerfile, reverse-proxy config, or platform manifest: none.
- Outbound application HTTP clients: none found.
- `next/image` and remote-image configuration: not used; images resolve to local asset paths.

## Confirmed findings

| ID | Finding | Severity | Status |
| --- | --- | --- | --- |
| NXJS-AUTH-001 | No authentication gate on protected-looking application routes | Critical | Open; production blocker |
| NXJS-AUTHZ-001 | No server-side role, permission, ownership, or tenant enforcement | High | Open; backend absent |
| NODE-RUNTIME-001 | Local Node 24 runtime predates the current security-patched LTS release | High | Partially mitigated by project pin; runtime upgrade pending |
| NXJS-DEP-001 | Next.js 16.4.0 was in published vulnerable ranges | Critical | Fixed and verified |
| NXJS-HDR-001 | Browser response security headers were missing | Medium | Fixed and verified |
| DATA-CLIENT-001 | Personnel-like records are embedded in public client bundles | Low for synthetic data; Medium if real | Open pending data-owner confirmation |
| STORAGE-001 | Organization records are persisted in browser `localStorage` | Low for prototype use; Medium with real data | Open pending backend implementation |
| ASSURANCE-001 | Security/MFA/session/audit indicators are presentation-only | Low | Open |

### NXJS-AUTH-001 — no authentication gate

- Affected area: `app/layout.tsx`, `components/layout/app-shell.tsx`, and all business routes rendered through them.
- Evidence: Anonymous, cookie-free requests returned HTTP 200 for `/user-access` and `/finance`. Earlier route probes also returned HTTP 200 for user details/edit, role creation, module permissions, finance, and approvals. No login route, cookie lookup, session validation, authentication dependency, middleware, protected server layout, or authorization helper exists.
- Safe reproduction: start the production build, then request `/user-access` without cookies or authorization headers.
- Impact: anyone who can reach the deployment can open administration and ERP screens. The current data is prototype data, but connecting real records or mutations would expose them.
- Required remediation: select an identity provider/session model; validate identity on the server; deny protected routes by default; add explicit public-route exceptions; and test unauthenticated, disabled, ordinary, privileged, and cross-tenant accounts.
- Status: unresolved. Implementing identity without product requirements, a user datastore, and the real backend would be an unsafe architecture change.

### NXJS-AUTHZ-001 — no server-side RBAC or object authorization

- Affected area: user/role/permission screens and every future data operation.
- Evidence: role assignments and permissions are local React state/static data. There is no protected mutation endpoint, policy service, controller, or database lookup. Client-visible role fields are not an enforcement boundary.
- Impact: a future backend that trusts the current UI could allow vertical or horizontal privilege escalation, IDOR/BOLA, cross-company access, and unauthorized approval or financial changes.
- Required remediation: derive the actor, roles, company, branch, ownership, and tenant scope from validated server state and authorize every read and write independently of the UI.
- Status: unresolved; no backend authorization layer is present to patch.

### NODE-RUNTIME-001 — outdated Node security patch level

- Affected environment: the local runtime reports Node `v24.13.0`.
- Evidence: Node 24 is the LTS family, but the October 2026 Node security release ships patched `24.22.1` and documents security fixes up to High severity. Direct exploitability was not established in this code because the relevant runtime features are not used.
- Impact: a production deployment on the observed runtime can retain known runtime vulnerabilities even though `npm audit` is clean.
- Fix applied: `package.json` now requires `>=24.22.1 <25`; `.nvmrc` pins `24.22.1`; `package-lock.json` records the same engine requirement.
- Retest: repository configuration is correct, but the machine still reports `v24.13.0`. The runtime issue remains open until Node is upgraded and all checks are rerun.
- References: [Node.js release schedule](https://nodejs.org/en/about/previous-releases), [official Node.js download page](https://nodejs.org/en/download), and [October 2026 security release notes](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases).

### NXJS-DEP-001 — vulnerable Next.js runtime

- Affected files: `package.json`, `package-lock.json`.
- Before evidence: Next.js `16.4.0` was installed and `npm audit --omit=dev` reported advisories including `GHSA-2464-fhr4-w9xw`, `GHSA-p3m5-59mp-jv5r`, and `GHSA-673q-mjm6-r5xr`.
- Impact: affected framework paths could allow denial of service or server compromise. This application did not use `next/image`, Server Actions, or `use cache`, so direct exploitability of each advisory path was not demonstrated.
- Fix applied: upgraded Next.js and matching runtime packages to `16.4.3`.
- After verification: `npm run security:audit` reports `found 0 vulnerabilities`; the production build and route smoke tests pass.
- Status: fixed.

### NXJS-HDR-001 — missing security response headers

- Affected file: `next.config.ts`.
- Before evidence: responses omitted CSP, HSTS, MIME-sniffing protection, frame protection, referrer policy, permissions policy, and cross-domain policy headers.
- Impact: reduced browser defense against injected content, clickjacking, MIME confusion, referrer leakage, and unnecessary feature access.
- Fix applied:
  - `Content-Security-Policy` with same-origin defaults, blocked objects, restricted base/form destinations, denied framing, and production HTTPS upgrade.
  - `Strict-Transport-Security: max-age=31536000` in production only.
  - `X-Content-Type-Options: nosniff`.
  - `X-Frame-Options: DENY` plus CSP `frame-ancestors 'none'`.
  - `Referrer-Policy: strict-origin-when-cross-origin`.
  - restrictive `Permissions-Policy` and `X-Permitted-Cross-Domain-Policies: none`.
  - retained `poweredByHeader: false`.
- After verification: `npm run security:api` verifies the headers on `/` and `/user-access`, absence of permissive CORS and `X-Powered-By`, and absence of `unsafe-eval` from the production CSP.
- Status: fixed. Residual CSP limitation is documented below.

### DATA-CLIENT-001 — personnel-like data in public bundles

- Affected file: `components/user-access/access-pages-data.ts` and generated client chunks.
- Evidence: names, company-style email addresses, employee IDs, roles, branches, login/session metadata, and activity records are statically imported by client components. The email records appeared in nine generated browser bundle files. No private-key, database URL, JWT-secret, API-secret, or `NEXT_PUBLIC_` identifier was found in browser bundles.
- Impact: privacy and internal-structure disclosure if these records describe real people. Static data is also obtainable without using the UI.
- Required remediation: confirm all records are synthetic. If any are real, remove them from source and Git history, assess notification/rotation needs, and return only minimized fields from an authenticated server endpoint.
- Status: unresolved pending data-owner confirmation.

### STORAGE-001 — business records stored in localStorage

- Affected files: company, branch, department, and factory create/edit/list/detail components; 12 files use `localStorage`.
- Evidence: form-created and edited organization records are serialized in the browser.
- Impact: same-origin scripts, extensions, shared-workstation users, or local browser access can read or alter the records. There is no server authorization or integrity boundary.
- Required remediation: keep this strictly prototype-only. Real data should be stored through authenticated, authorized server endpoints; never store credentials, access tokens, passwords, or sensitive finance/personnel fields in local storage.
- Status: open.

### ASSURANCE-001 — simulated security controls

- Affected files: `components/user-access/access-security-pages.tsx`, `components/system-settings/security-workflow.tsx`, and related static data.
- Evidence: MFA adoption, blocked attempts, active sessions, audit retention, security reviews, and session timeout are static text or local UI state; no corresponding server control exists.
- Impact: reviewers may mistake mock indicators for working safeguards.
- Required remediation: label prototype metrics clearly and display security state only from authoritative server records after those controls exist.
- Status: open.

## Next.js security review

### Environment and secrets

- No `.env` file exists in the checkout, and `.env*` is ignored.
- No `NEXT_PUBLIC_` variable, database credential, API key, private key, JWT secret, connection string, or server secret usage was found in application source.
- Only `NODE_ENV` is read by runtime configuration. The audit script accepts an optional non-secret base URL.
- No browser bundle matched targeted secret identifiers.
- A targeted scan across the 56-commit Git history found no database credential pattern. This is not a substitute for an organization-approved entropy/provider-aware secret scanner.
- No `.env.example` exists, so required server-only variables and ownership are not documented.

### Server and Client Components

- There are 127 client-component files. They operate on static UI data and browser storage.
- No Server Action or privileged server mutation exists.
- No server secret is imported by a client component because no server secret/configuration exists.
- The main exposure is intentional static personnel-style content, documented as DATA-CLIENT-001.

### Injection and code execution

- No `dangerouslySetInnerHTML`, `eval`, `new Function`, Node child-process execution, unsafe deserialization library, SQL sink, or shell-command path was found in application source.
- React rendering provides output escaping for the reviewed text values.
- No file upload/download handler or server filesystem operation exists.

### Navigation and redirect handling

- Navigation uses internal application paths. Dynamic identifiers are encoded in relevant routes.
- Harmless probes using `next=https://example.com` and `returnTo=//evil.example` did not redirect.
- `//evil.example` normalized to the local `/evil.example` path with HTTP 308.
- `/user-access/` normalized to `/user-access` with HTTP 308.
- An encoded dot-segment path normalized to another local page and did not cross origin.
- No authentication-return redirect implementation exists to test.

### Caching

- `/` and `/user-access` returned `Cache-Control: s-maxage=31536000` because they are statically generated.
- `/finance` and the production 404 returned `private, no-cache, no-store, max-age=0, must-revalidate`.
- No current page is personalized by a server session, because sessions do not exist.
- Production requirement: once authentication or user-specific data is introduced, protected responses must be dynamic and private/no-store. Do not rely on route secrecy or CDN configuration to protect them.

### Images, errors, debug data, and source maps

- No `next/image` remote host configuration is present, so no remote-image allowlist bypass exists in this checkout.
- The production 404 response did not include a recognizable stack trace, source filename/line, or `node_modules` path.
- The production CSP excludes `unsafe-eval`; development adds it only for framework debugging.
- There are zero `.map` files under `.next/static`; production browser source maps were not emitted.
- Generated server-side maps exist inside the local `.next` build tree and must not be published as public static assets.

### CSP residual risk

The compatible baseline CSP still permits inline scripts and styles. This is a Low residual risk and is weaker than a nonce/hash-based policy. Before handling sensitive production data, evaluate Next.js nonce-based CSP with dynamic rendering and browser regression tests. Do not remove inline allowances without testing because Next.js bootstrapping and the existing UI can break.

## Node.js backend security audit

No standalone Node.js backend exists in the supplied repository. `next start` is the only Node-hosted server. Consequently, the following are **absent/not testable**, not passing controls:

- Express/equivalent middleware ordering and secure proxy configuration.
- Controllers, services, DTO validation, output schemas, and API error mapping.
- Authentication, JWT, sessions, secure cookies, CSRF, and logout/revocation.
- Server-side RBAC, object ownership, tenant/company scoping, and administrative authorization.
- CORS allowlists, request-size limits, timeouts, rate limits, and abuse controls.
- SQL injection, parameterization, ORM/raw queries, transactions, MySQL TLS, and database privileges.
- SSRF, webhook validation/replay defense, upload validation, download authorization, and path traversal.
- Structured logging/redaction, monitoring, service-account privileges, health/diagnostic routes, and secret injection.
- HTTPS termination, reverse-proxy trust, forwarded-header handling, firewall/network policy, and process sandboxing.

Observed Node/Next behavior:

- Node local runtime: `v24.13.0` (upgrade required).
- Next.js runtime: `16.4.3`.
- `GET /api/health` and `OPTIONS /api/health`: HTTP 404 with no CORS origin/credentials headers.
- No `X-Powered-By` response header.
- No exposed custom health, debug, Swagger, or OpenAPI endpoint.

## Frontend-to-backend review

- No application `fetch`, Axios, XHR, EventSource, WebSocket, API base URL, token transmission, proxy configuration, or backend client exists.
- The UI cannot currently prove authentication, authorization, persistence, or backend validation.
- Direct-backend bypass, token handling, response caching, and frontend/backend authentication consistency cannot be tested until the real backend is supplied.

## Files inspected

Broad searches covered all files under `app`, `components`, and `scripts`, plus generated browser bundles and dependency metadata. Key files inspected in depth include:

- `package.json`, `package-lock.json`, `.gitignore`, `next.config.ts`, `tsconfig.json`.
- `app/layout.tsx` and representative static, dynamic, catch-all, and not-found routes.
- `components/layout/app-shell.tsx`, `components/dashboard/sidebar.tsx`.
- User, role, permission, session, audit, and security-workflow components and their data modules.
- Organization form/list/detail components using `localStorage`.
- Navigation-heavy import, procurement, machine, production, BOM, warehouse, and other ERP modules.
- `.next/static` browser bundles and generated source-map inventory.
- Tracked file names/content patterns across Git history, as documented in the authentication and database audit reports.

## Files modified

- `package.json`: upgraded Next.js, added repeatable security commands, and declared the patched Node engine range.
- `package-lock.json`: resolved Next.js `16.4.3` and recorded the Node engine requirement.
- `.nvmrc`: pinned Node `24.22.1` for compatible version managers.
- `next.config.ts`: added production-aware CSP/HSTS and baseline browser security headers.
- `scripts/security-api-audit.mjs`: added non-destructive automated response-header, CORS, banner, and nonexistent-API checks.
- `proxy.ts` and `lib/security/uri.ts`: reject malformed path encoding before routing and safely decode route values.
- `scripts/security-injection-audit.mjs`: added non-destructive XSS, SSRF, traversal, CRLF, malformed-path, and source-sink regression checks.
- `.gitignore`: excludes local browser-profile and temporary QA output directories.
- `scripts/security-supply-chain-audit.mjs`: added lockfile, registry, integrity, lifecycle, duplicate-package, ignore-rule, source-secret, and browser-bundle checks.
- `SECURITY_AUTH_AUDIT.md`: authentication/authorization evidence and requirements.
- `SECURITY_DATABASE_AUDIT.md`: database/SQL scope, evidence, and limitations.
- `SECURITY_API_AUDIT.md`: API inventory, header fix, tests, and API requirements.
- `SECURITY_NEXT_NODE_AUDIT.md`: this consolidated report.
- `SECURITY_INJECTION_AUDIT.md`: focused XSS, SSRF, RCE, path traversal, upload, and injection audit.
- `SECURITY_SUPPLY_CHAIN_AUDIT.md`: dependency, secrets, Git hygiene, and software supply-chain audit.

No UI layout, business workflow, database schema, or production data was changed. The untracked `output` directory was not touched.

## Before-and-after verification

| Control/finding | Before | After | Result |
| --- | --- | --- | --- |
| Next.js dependency | 16.4.0; production audit reported published advisories | 16.4.3; zero audit findings | Fixed |
| Response CSP | Missing | Present on tested pages; production has no `unsafe-eval` | Fixed |
| HSTS | Missing | Present in production only | Fixed locally; verify at real TLS edge |
| MIME/frame/referrer/permissions headers | Missing | Present and asserted automatically | Fixed |
| Framework banner | Disabled already | Still absent | Passed |
| Node runtime policy | No project pin; host v24.13.0 | engine and `.nvmrc` require 24.22.1; host still v24.13.0 | Partial |
| Authentication | None; anonymous routes return 200 | Unchanged | Open/Critical |
| Server RBAC | None | Unchanged | Open/High |
| Client-bundle secrets | No targeted secret identifiers found | Still none found | Passed for tested patterns |
| Browser source maps | No public maps found | Still zero under `.next/static` | Passed |
| Personnel-style browser data | Present | Unchanged | Open pending synthetic-data confirmation |
| Production error disclosure | No stack/source path in tested 404 | Unchanged | Passed for tested route |
| Open redirects | Tested inputs remained same-origin | Unchanged | Passed for tested inputs |

## Test results

| Test | Command/method | Result |
| --- | --- | --- |
| Production dependency audit | `npm run security:audit` | Passed: 0 vulnerabilities |
| Type checking/lint script | `npm run lint` (`tsc --noEmit`) | Passed |
| Production build | `npm run build` | Passed: 152 pages generated |
| Header/CORS/banner probes | `npm run security:api` | Passed |
| Anonymous route access | cookie-free local GETs | Failed security requirement: protected-looking pages return 200 |
| Redirect/path normalization | non-destructive local GETs with redirect disabled | No cross-origin redirect observed |
| Production error disclosure | nonexistent-route body scan | No tested stack/source disclosure |
| Browser source maps | `.next/static` inventory | 0 map files |
| Client secret identifiers | generated-bundle targeted scan | 0 matching bundle files |
| Client personnel data | generated-bundle targeted scan | Present in 9 bundle files |
| API inventory | source and route scan | 0 API handlers/actions |
| SQL/backend inventory | source/dependency scan | No backend or SQL execution surface supplied |

The local `node_modules` directory contains two extraneous optional image-runtime packages according to `npm ls`. They are not declared application dependencies and produced no audit finding. Production/CI should use `npm ci` from a clean workspace so undeclared local packages cannot influence builds.

## Remaining risks and required inputs

1. Critical: design and implement server-validated authentication before any public or real-data deployment.
2. High: implement server-side authorization for every object and operation; do not trust UI role checks.
3. High: install Node `24.22.1` (or a later approved Node 24 LTS patch), rebuild, and rerun all tests.
4. Confirm whether the personnel-style records are synthetic. Treat them as a potential privacy incident if they are real.
5. Replace `localStorage` persistence before accepting real operational records.
6. Supply the actual Node/MySQL backend repository, schema/migrations, sanitized environment template, role/tenant rules, and disposable staging accounts.
7. Supply production hosting, TLS/reverse-proxy/CDN, process/service account, firewall, secret-manager, logging, backup, and monitoring configuration for infrastructure validation.
8. Evaluate a nonce-based CSP after authentication and dynamic rendering exist.
9. Add organization-approved secret scanning and dependency/security checks to CI.

Do not send production passwords, tokens, private keys, connection strings, or real customer/personnel exports for the follow-up audit.

## Production deployment security checklist

### Identity and authorization

- [ ] Every non-public route and API requires a server-validated identity.
- [ ] Disabled/deleted users and revoked sessions are denied immediately.
- [ ] Authorization is enforced server-side for role, ownership, company, branch, and tenant scope.
- [ ] Ordinary, privileged, cross-tenant, disabled, and unauthenticated negative tests pass.
- [ ] Cookie-authenticated writes have CSRF protection; cookies use `HttpOnly`, production `Secure`, and an appropriate `SameSite` policy.

### Runtime and dependencies

- [x] Next.js upgraded to 16.4.3 and production audit is clean.
- [ ] Deployment runs approved Node 24 LTS at 24.22.1 or later patched 24.x.
- [ ] CI uses a clean `npm ci`, runs audit/type-check/build/security tests, and blocks failures.
- [ ] Dependency and Node security advisories are monitored with an upgrade SLA.

### Secrets and data

- [x] `.env*` is excluded from Git.
- [ ] A redacted `.env.example` documents variable names, server/client classification, and ownership.
- [ ] Secrets come from a production secrets manager and are never prefixed `NEXT_PUBLIC_`.
- [ ] Full provider-aware secret/history scan passes; exposed credentials, if any, are rotated.
- [ ] Prototype personnel records are confirmed synthetic or removed.
- [ ] Real business data is removed from browser `localStorage` and static bundles.

### Browser, transport, and caching

- [x] Baseline CSP, frame protection, MIME protection, referrer policy, and permissions policy are configured.
- [x] Production CSP does not allow `unsafe-eval`.
- [ ] Real deployment enforces HTTPS at the edge and HSTS is verified over HTTPS.
- [ ] `includeSubDomains`/preload is enabled only after all subdomains are confirmed HTTPS-ready.
- [ ] Authenticated and user-specific responses are dynamic and private/no-store.
- [ ] Nonce/hash-based CSP is evaluated and tested.

### Backend/API/database

- [ ] Actual API inventory and versioned contract are reviewed.
- [ ] Every input has a server schema, bounds, and unknown-field policy.
- [ ] CORS uses an exact allowlist only if cross-origin access is required.
- [ ] Rate limits, body limits, timeouts, proxy trust, and resource caps are tested.
- [ ] SQL uses parameter binding and allowlists for dynamic identifiers.
- [ ] MySQL is private-network-only, TLS-protected as appropriate, and accessed by least-privileged non-root accounts.
- [ ] Uploads, downloads, SSRF, webhooks, replay, race conditions, transactions, and errors are tested where applicable.

### Operations

- [ ] Production errors are generic; structured logs are redacted and access-controlled.
- [ ] Browser source maps and internal build artifacts are not publicly served.
- [ ] Security events, authentication failures, privilege changes, and sensitive exports are monitored.
- [ ] Backups are encrypted, access-controlled, retained appropriately, and restore-tested.
- [ ] Incident response, credential rotation, vulnerability patching, and rollback procedures are documented and exercised.
