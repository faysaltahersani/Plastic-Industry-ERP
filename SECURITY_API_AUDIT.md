# API Security Audit

Audit date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web`  
Framework: Next.js 16.4.3 / React 19.3.0  
Safety: Local, non-destructive source review and HTTP probing only. No production, third-party, credentialed, or data-mutating request was performed.

## Executive summary

The supplied checkout contains **zero API endpoints**. It has no Next.js Route Handlers, Pages API routes, Server Actions, Express/Fastify handlers, webhook handlers, upload handlers, outbound API clients, database operations, OpenAPI document, or Swagger endpoint. Its business operations are client-side interface simulations backed by static data and limited browser `localStorage` persistence.

Consequently, no API-specific BOLA, mass assignment, injection, JWT, session, CSRF, rate-limit, SSRF, upload, replay, transaction, or workflow vulnerability could be confirmed in an API implementation. Those controls are not passing; the relevant API layer does not exist in this repository.

One confirmed security-misconfiguration issue affected all HTTP responses: the application omitted common browser security headers. A baseline CSP and related headers were added and verified against the production server. The existing absence of authentication and server-side authorization remains a critical blocker before any real API is introduced; see `SECURITY_AUTH_AUDIT.md`.

## Complete API endpoint inventory

| Endpoint type | Count | Evidence |
| --- | ---: | --- |
| Next.js App Router `route.ts` handlers | 0 | No matching file or HTTP-method export found |
| Next.js Pages Router `/pages/api` routes | 0 | No `pages/api` directory |
| Server Actions | 0 | No `use server` directive |
| Express/Fastify/Koa/Node HTTP handlers | 0 | No server framework or handler usage |
| Webhooks | 0 | No webhook route or verifier |
| File upload/download API handlers | 0 | No file input or server upload handler |
| Outbound HTTP clients | 0 | No `fetch`, Axios, XHR, EventSource, or WebSocket usage in source |
| OpenAPI/Swagger endpoints | 0 | No specification or documentation endpoint |

The routes listed by the Next.js build are UI page routes, not JSON/API endpoints.

## Confirmed vulnerability

### API-HDR-001 — Missing HTTP response security headers

- OWASP category: API8:2023 Security Misconfiguration
- Severity: Medium
- Affected endpoint/method: All page responses, including `GET /` and `GET /user-access`
- Affected file/function: `next.config.ts` (`nextConfig`)
- Before evidence: Production-like local responses omitted `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Permitted-Cross-Domain-Policies`.
- Safe reproduction: Request `/user-access` and inspect the listed response headers.
- Impact: Reduced browser protection against injected content, clickjacking, MIME confusion, excessive referrer disclosure, and unnecessary browser feature access. HTTPS-only behavior was not declared to supporting browsers.
- Fix implemented:
  - Added a Next.js `headers()` configuration covering every path.
  - Added a development/production-aware CSP.
  - Added `X-Content-Type-Options: nosniff`.
  - Added `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'`.
  - Added `Referrer-Policy: strict-origin-when-cross-origin`.
  - Disabled camera, microphone, geolocation, and browsing-topics through `Permissions-Policy`.
  - Added `X-Permitted-Cross-Domain-Policies: none`.
  - Added production-only `Strict-Transport-Security: max-age=31536000`.
  - Preserved `poweredByHeader: false`.
- Retest: `npm run security:api` verified required headers on `/` and `/user-access`, rejected unexpected CORS headers, confirmed no `X-Powered-By`, and confirmed production CSP does not contain `unsafe-eval`.
- Status: Fixed and verified.

## API security observations and untested areas

### API-AUTH-001 — No authentication or server authorization layer exists

- OWASP categories: API2:2023 Broken Authentication; API5:2023 Broken Function Level Authorization
- Severity: Critical production blocker, but not an exploitable API finding because no API exists
- Evidence: Representative administration, permissions, finance, and approval pages are anonymously accessible; no session/auth middleware or protected server endpoint exists.
- Risk: Adding real endpoints behind the current UI without first creating a deny-by-default server authorization boundary would expose all application data and mutations.
- Status: Unresolved. Requires the actual backend, identity/session design, RBAC rules, and test accounts.

### API-METHOD-001 — UI page route accepts POST without mutation

- OWASP category: API8:2023 Security Misconfiguration (hardening observation)
- Severity: Low
- Evidence: `POST /user-access` returned HTTP 200 with the rendered page. No server action, body processing, state change, cookie change, or database write occurred.
- Impact: No current security impact. The behavior could confuse monitoring or future assumptions about allowed methods.
- Recommendation: When a real API is added, implement explicit method handlers and return 405 with an `Allow` header for unsupported methods. Do not add a global method blocker that could silently break future forms or framework behavior.
- Status: Unresolved hardening observation; no unsafe operation exists to patch.

### API-CSP-001 — Baseline CSP still permits inline scripts/styles

- OWASP category: API8:2023 Security Misconfiguration
- Severity: Low residual risk
- Evidence: Static Next.js rendering requires the non-nonce configuration to permit inline scripts/styles. Production does not allow `unsafe-eval`; development adds it only for React debugging.
- Impact: The CSP reduces exposure but is less restrictive than a nonce- or hash-based policy.
- Recommendation: Before processing sensitive production data, evaluate a nonce-based dynamically rendered CSP or vetted SRI approach and add browser-based CSP violation testing.
- Status: Partially mitigated by the verified baseline CSP.

## OWASP API Security Top 10 coverage

| Category | Result |
| --- | --- |
| API1 Broken Object Level Authorization | Not testable; no object API |
| API2 Broken Authentication | Authentication absent; no API token/session implementation to test |
| API3 Broken Object Property Level Authorization | Not testable; no request-body model or serializer |
| API4 Unrestricted Resource Consumption | Not testable; no API, query, upload, or report endpoint |
| API5 Broken Function Level Authorization | Server authorization absent; no API operation to exercise |
| API6 Unrestricted Access to Sensitive Business Flows | Not testable; flows are UI simulations |
| API7 Server-Side Request Forgery | No outbound request or user-supplied URL sink found |
| API8 Security Misconfiguration | Missing headers fixed; baseline CSP residual risk documented |
| API9 Improper Inventory Management | Inventory completed: zero API endpoints; no obsolete versions found |
| API10 Unsafe Consumption of APIs | No third-party/outbound API consumption found |

## CORS, cookies, caching, and response review

- No `Access-Control-Allow-Origin` or `Access-Control-Allow-Credentials` header is emitted.
- No API preflight handler exists; `OPTIONS /api/health` returns 404.
- No authentication cookies or tokens exist to review.
- Cache behavior varies by rendering mode: the current production build returned long-lived shared caching for static pages such as `/` and `/user-access`, and `private, no-cache, no-store` for dynamic pages such as `/finance`. No private API response exists. Static caching is acceptable only while the pages contain public prototype data; authenticated or user-specific pages must be dynamic and explicitly private/no-store.
- `X-Powered-By` remains disabled.
- No passwords, hashes, tokens, API keys, or database credentials were found in an API response because no API exists.
- Personnel-like mock data remains embedded in client bundles and public pages; this is documented in `SECURITY_AUTH_AUDIT.md` and must be removed if it is not synthetic.

## Safe test cases and actual results

| Test | Actual result |
| --- | --- |
| Route Handler/API/Server Action inventory | Zero endpoints found |
| `GET /api/health` | 404 |
| `OPTIONS /api/health` | 404; no CORS origin/credentials headers |
| `POST /user-access` | 200 page render; no mutation or body processing |
| Required headers on `GET /` | Passed after fix |
| Required headers on `GET /user-access` | Passed after fix |
| Production CSP `unsafe-eval` rejection | Passed |
| Framework banner exposure | Passed; `X-Powered-By` absent |
| Production dependency audit | Passed; zero known vulnerabilities |
| TypeScript check | Passed |
| Production build | Passed; 152 pages generated |

Automated retest command:

```bash
npm run security:api
```

The test uses `API_SECURITY_BASE_URL` when provided and otherwise targets `http://localhost:3000`. It performs only GET/OPTIONS requests.

## Files modified

- `next.config.ts`: added verified response security headers and environment-aware CSP/HSTS behavior.
- `package.json`: added the repeatable `security:api` test command.
- `scripts/security-api-audit.mjs`: added non-destructive header, CORS, banner, and API-surface probes.
- `SECURITY_API_AUDIT.md`: added this report and readiness checklist.

No business permissions, UI behavior, API contract, database code, or production data was changed.

## Requirements for any future API

1. Maintain an OpenAPI inventory covering method, path, authentication, authorization, inputs, outputs, errors, cache policy, and database effects.
2. Authenticate every non-public endpoint using a server-validated session or token; validate expiry, issuer, audience, purpose, and revocation according to the selected design.
3. Authorize every object and function server-side. Derive actor, role, ownership, company, and tenant from trusted session/database state.
4. Validate request bodies, path/query parameters, headers, and files with explicit schemas, length/range bounds, enumerations, and unknown-field rejection.
5. Prevent mass assignment by mapping allowed fields individually; never accept actor IDs, roles, prices, ownership, approval status, or tenant scope without trusted verification.
6. Use parameterized MySQL queries and strict allowlists for dynamic identifiers.
7. Keep CORS disabled unless cross-origin access is required; then use an exact origin/method/header allowlist and never combine credentials with wildcard origins.
8. Add CSRF protection for cookie-authenticated state changes and use `HttpOnly`, production `Secure`, and appropriate `SameSite` cookies.
9. Apply route-specific rate limits, bounded body sizes, pagination/export caps, timeouts, and backpressure based on trusted proxy configuration.
10. Return generic client errors and structured, redacted server logs. Never expose stack traces, secrets, tokens, password material, SQL details, or unnecessary personal fields.
11. Use idempotency keys or unique constraints for replay-sensitive writes, and transactions for financial, inventory, permission, and workflow operations.
12. Restrict outbound URLs against SSRF, validate uploads by content/size, isolate storage, authorize downloads, and authenticate/replay-protect webhooks.

## Final API security readiness checklist

### Inventory and exposure

- [x] Current API inventory completed: zero endpoints.
- [x] No undocumented health/debug/API endpoint found.
- [ ] Future endpoints are recorded in versioned OpenAPI documentation.
- [ ] Obsolete endpoints and versions have a documented retirement process.

### Authentication and authorization

- [ ] Server authentication protects every non-public endpoint.
- [ ] BOLA/IDOR tests cover every object identifier and tenant boundary.
- [ ] Function-level authorization blocks ordinary users from administrative operations.
- [ ] Client-provided roles, ownership, prices, statuses, and tenant fields are ignored or independently verified.

### Inputs and business logic

- [ ] Every endpoint has strict schemas, size/range limits, and unknown-field handling.
- [ ] Injection, mass assignment, malformed input, and oversized input tests pass.
- [ ] Replay, duplicate-submission, workflow-order, and race-condition tests pass.
- [ ] Critical writes are atomic and preserve invariants on failure.

### Browser and transport controls

- [x] Baseline CSP and response security headers are applied and tested.
- [x] CORS is not unintentionally enabled.
- [x] Production dependency audit reports zero known vulnerabilities.
- [ ] Production TLS termination and HTTPS redirect are verified in the deployment environment.
- [ ] Authentication cookie and CSRF behavior are verified after implementation.
- [ ] Strict nonce/hash-based CSP is evaluated before handling sensitive data.

### Abuse prevention and observability

- [ ] Authentication, recovery, OTP, exports, search, uploads, and expensive endpoints have tested rate limits.
- [ ] Proxy/IP trust cannot be spoofed to bypass rate limits.
- [ ] Private responses use appropriate no-store/private cache directives.
- [ ] Logs are structured, redacted, access-controlled, and monitored.

## Inputs required to complete the API audit

Provide the actual API/backend repository or directory, OpenAPI specification if one exists, sanitized configuration template, authentication/session design, role and tenant rules, and access to a local or staging environment with disposable test accounts representing ordinary, privileged, cross-tenant, disabled, and unauthenticated users. Do not provide production passwords, live tokens, private keys, or real customer records.
