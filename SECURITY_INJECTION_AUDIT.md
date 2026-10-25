# XSS, SSRF, RCE, Path Traversal, Upload, and Injection Security Audit

Audit date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web`  
Environment: authorized local production build at `http://localhost:3000`  
Safety: source review and non-destructive local HTTP probes only. No production host, external target, real user data, destructive payload, command execution, or file mutation was tested.

## Executive summary

The supplied repository is a Next.js/React ERP interface prototype. It contains no API Route Handlers, Server Actions, standalone Node/Express backend, MySQL integration, outbound URL-fetching service, server filesystem operation, or actual upload-processing pipeline.

One exploitable robustness issue in scope was confirmed and fixed: malformed percent-encoded path segments caused HTTP 500 responses in multiple catch-all routes. A request-boundary validation guard now rejects malformed path encoding with HTTP 400, and all manual decoding uses a shared non-throwing helper. The before/after behavior was verified on six affected route families.

No confirmed reflected, stored, or DOM XSS sink; SSRF sink; RCE/command-execution sink; filesystem traversal sink; SQL execution sink; header/CRLF injection; template injection; dynamic regular expression; or unsafe server deserialization was found in the supplied code. This means those execution surfaces are absent from this checkout, not that an unavailable backend or future implementation is secure.

## Confirmed finding

### INJ-PATH-001 - malformed route encoding caused unhandled server errors

- Category: improper input validation / exceptional-condition handling; related path injection availability issue.
- Severity: Low.
- Status: Fixed and verified.
- Affected routes before the fix:
  - `app/imports/[[...slug]]/page.tsx`
  - `app/machines/[[...slug]]/page.tsx`
  - `app/molds/[[...slug]]/page.tsx`
  - `app/planning/[[...slug]]/page.tsx`
  - `app/production/[[...slug]]/page.tsx`
  - `app/warehouse/[[...slug]]/page.tsx`
  - downstream decoding in `components/import-management/import-trade-pages.tsx` and `components/export-management/export-screen.tsx`.
- Evidence: a harmless request containing an incomplete percent-encoded UTF-8 sequence returned HTTP 500 on imports, machines, molds, planning, and production routes. The response body was generic and did not expose a stack trace.
- Safe reproduction before fix: request `/imports/requests/%E0%A4%A` from the local production server with redirects disabled.
- Impact: unauthenticated requests could trigger avoidable server exceptions, increase logging/monitoring noise, consume error-handling resources, and reduce availability under repetition.
- Root cause: route path values are untrusted. `decodeURIComponent` throws `URIError` for malformed percent encoding, and framework dynamic-route parsing can fail before page code handles the value.
- Fix:
  - Added `proxy.ts`, which validates the raw pathname before dynamic route resolution and returns a minimal HTTP 400 response with `Cache-Control: no-store` when encoding is malformed.
  - Added `lib/security/uri.ts` with `safeDecodeURIComponent` as defense in depth for every manual route-value decode.
  - Replaced all direct application `decodeURIComponent` calls with the shared helper.
  - Added automated regression coverage in `scripts/security-injection-audit.mjs`.
- Retest: six malformed route probes now return HTTP 400, expose no stack/source path, and the full production build and normal-route security tests pass.

## 1. XSS security audit

### Result

No confirmed reflected, stored, or DOM-based XSS vulnerability was found in the supplied repository.

### Evidence

- Scanned all application files under `app` and `components` for:
  - `dangerouslySetInnerHTML`
  - direct `innerHTML`/`outerHTML` assignment
  - `insertAdjacentHTML`
  - `document.write`
  - `srcdoc`
  - contextual-fragment/HTML-parser sinks
  - literal `javascript:` URLs.
- No matching sink exists.
- User-entered organization values stored in `localStorage` are interpolated as React text nodes, so React performs HTML escaping.
- User-controlled company, branch, and factory codes used in links pass through `encodeURIComponent` and remain same-origin application paths.
- Company email and telephone links receive fixed `mailto:` and `tel:` scheme prefixes rather than using an arbitrary user-controlled scheme.
- The product import file picker displays only `File.name` as a React text node.
- Benign markup-shaped probes sent through a query parameter and an import route parameter were not emitted as raw HTML.
- The production CSP blocks objects, base-tag changes, external form actions, and framing. Production does not allow `unsafe-eval`.

### Limitations and residual risk

- The baseline CSP still permits inline scripts and styles for current Next.js compatibility. This is a Low residual defense-in-depth limitation; a nonce/hash policy should be evaluated before sensitive deployment.
- Stored XSS through MySQL could not be tested because no database, API, persistence service, or server rendering of database records exists.
- Browser `localStorage` values were reviewed statically. A real authenticated multi-user storage flow does not exist for cross-user stored-XSS testing.
- Any future rich-text editor must use a narrowly configured, maintained HTML sanitizer and context-appropriate output handling. None exists now.

### Status

- Confirmed XSS vulnerabilities: none.
- CSP hardening: partially fixed by the previously verified baseline policy; nonce/hash migration remains recommended.
- MySQL stored-XSS testing: not tested because the backend is absent.

## 2. SSRF security audit

### Result

No SSRF-capable application sink exists in this checkout.

### Evidence

- Application source under `app` and `components` contains no `fetch`, Axios, XHR, Node HTTP/HTTPS client, Undici client, webhook delivery, URL preview, server-side image fetch, or integration client.
- No arbitrary URL is passed to Next.js image optimization; `next/image` remote configuration is absent.
- Image and SVG `href` values are selected from static local asset maps.
- A URL-shaped query parameter targeting local loopback did not change the page response and no source path consumes it.
- There are no API routes, Server Actions, backend controllers, or services that can reach localhost, RFC1918 networks, link-local services, or cloud metadata endpoints.

### Untested future controls

DNS resolution, redirect revalidation, scheme/port allowlists, DNS rebinding resistance, response-size limits, timeouts, credential stripping, and network egress controls cannot be tested until an outbound-fetch feature exists.

### Status

- Confirmed SSRF vulnerabilities: none.
- Backend/network SSRF controls: not tested; implementation absent.

## 3. RCE risk assessment

### Result

No application-level RCE or command-injection sink was found.

### Evidence

- No `eval`, `new Function`, Node `vm`, `child_process`, shell execution, executable template engine, runtime expression evaluator, or user-controlled dynamic module import exists.
- No server file conversion, archive extraction, image transformation, document parser, or unsafe deserialization package exists.
- Direct runtime dependencies are limited to Next.js, React, and React DOM.
- `npm run security:audit` reports zero known production dependency vulnerabilities.
- Next.js is pinned at the previously remediated `16.4.3` release.

### Remaining runtime risk

The machine still runs Node `24.13.0`, while the repository requires patched Node `>=24.22.1 <25`. This remains a High runtime deployment issue documented in `SECURITY_NEXT_NODE_AUDIT.md`; exploitability through this application was not demonstrated.

### Status

- Application RCE/command injection: no confirmed vulnerability.
- Node runtime patch level: unresolved until the host runtime is upgraded and tests are rerun.

## 4. Path traversal audit

### Result

No server filesystem traversal surface exists. The malformed-encoding availability issue INJ-PATH-001 was fixed.

### Evidence

- No application source imports Node filesystem/path APIs or reads, writes, deletes, downloads, replaces, or streams server files.
- No database record controls a server path because no database exists.
- Harmless probes for `.env`, `package.json`, encoded `../`, double-encoded traversal, encoded backslashes, and nested traversal all returned HTTP 404.
- Responses did not contain package metadata, environment contents, private-key markers, or source code.
- The new request-boundary guard returns HTTP 400 for malformed percent encoding before dynamic routing.

### Untested future controls

Storage-root containment, symlink handling, private-file ownership, temporary files, download authorization, replacement/deletion authorization, and archive extraction cannot be tested because those features are absent.

### Status

- Filesystem traversal: no confirmed vulnerability/sink.
- Malformed encoding: fixed and verified.

## 5. File upload security audit

### Observed feature

`components/product-master/product-master-screen.tsx` contains one prototype file picker accepting `.xlsx` and `.csv`.

### Actual behavior

- The browser reads only the selected file's name.
- No bytes are read through `FileReader`, `arrayBuffer`, streams, or text parsing.
- No `FormData`, HTTP request, API handler, upload middleware, storage location, or database import exists.
- The UI's validation/import progress and record counts are static simulation data.
- The filename is rendered as React text, not HTML.

### Security conclusion

There is no actual upload endpoint to exploit or certify. The `accept` attribute and displayed “max 10 MB” text are browser/UI hints, not server security controls. The feature must remain prototype-only until a backend implements server-side controls.

### Required controls before implementation

1. Authenticate and authorize upload and import operations server-side.
2. Enforce request and decompressed-content size/row/column/string limits.
3. Generate server-side object names and never use a client filename as a path.
4. Verify allowed file signatures and parse using a maintained library; do not trust extension or MIME type.
5. Reject or neutralize spreadsheet formulas where exported/opened content could trigger formula injection.
6. Store uploads outside executable/source directories with private-by-default access.
7. Add malware scanning according to deployment risk.
8. Prevent archive traversal and decompression bombs if archives are later supported.
9. Serve downloads with safe content types, `nosniff`, and authorization.
10. Audit and authorize replacement/deletion operations.

### Status

- Actual upload security: not tested; no upload implementation exists.
- Prototype filename rendering: reviewed; no XSS sink found.

## 6. Related injection vulnerability report

| Class | Result | Evidence/limitation |
| --- | --- | --- |
| SQL injection | Not testable; no SQL sink | No MySQL driver, ORM, query, schema, migration, or API exists |
| Command injection | No confirmed sink | No child process, shell, executable argument, or command builder |
| HTTP header/CRLF injection | Probe passed | Encoded CRLF query input did not create the test response header |
| Template injection | No confirmed sink | No server template/expression engine; JSX values are React-rendered |
| Log injection | Not testable | No backend application logger or request-derived structured logs |
| ReDoS | No confirmed sink | No user-controlled `RegExp` construction found |
| Prototype pollution | No confirmed sink | No untrusted recursive merge or prototype assignment found; static `Object.assign` uses trusted constants |
| Open redirect | Previously tested; no confirmed issue | URL-shaped redirect parameters remained same-origin and unused |
| Unsafe URL handling | No confirmed sink | Dynamic application links are internal; relevant identifiers are encoded |
| Unsafe deserialization | No confirmed server sink | `JSON.parse` is limited to browser-local prototype records; no code execution or server trust boundary |
| Spreadsheet formula injection | Not testable | Upload/import/export processing is simulated only |

## 7. Files affected and implemented fixes

### New files

- `proxy.ts`: rejects malformed pathname encoding with a minimal HTTP 400 response before dynamic route parsing.
- `lib/security/uri.ts`: shared non-throwing route-component decoder.
- `scripts/security-injection-audit.mjs`: repeatable source and local HTTP regression tests.
- `SECURITY_INJECTION_AUDIT.md`: this report.

### Modified files

- `package.json`: added `npm run security:injection`.
- `app/imports/[[...slug]]/page.tsx`
- `app/machines/[[...slug]]/page.tsx`
- `app/molds/[[...slug]]/page.tsx`
- `app/planning/[[...slug]]/page.tsx`
- `app/production/[[...slug]]/page.tsx`
- `app/warehouse/[[...slug]]/page.tsx`
- `components/import-management/import-trade-pages.tsx`
- `components/export-management/export-screen.tsx`

Every direct route-value `decodeURIComponent` call now uses the shared safe decoder. Existing UI, route mapping, and normal decoded-identifier behavior are preserved.

## 8. Security test cases and actual results

| Test | Actual result |
| --- | --- |
| Dangerous DOM/HTML sink scan | Passed: none in application source |
| Runtime code-execution/child-process scan | Passed: none |
| Server URL-request/SSRF sink scan | Passed: none |
| Server filesystem-operation scan | Passed: none |
| Database execution/import scan | Passed: none |
| Prototype upload behavior assertion | Passed: filename-only; no content processing or request |
| Query-string markup probe | Passed: HTTP 200, no raw probe markup |
| Dynamic-route markup probe | Passed: HTTP 200, no raw probe markup |
| URL-shaped loopback query | Passed: ignored; no URL-fetching source exists |
| `.env` and `package.json` direct requests | Passed: HTTP 404, no content disclosure |
| Encoded/double-encoded/backslash traversal | Passed: HTTP 404, no content disclosure |
| CRLF response-header probe | Passed: no injected header |
| Six malformed percent-encoding routes | Passed after fix: HTTP 400, no stack/source disclosure |
| Automated suite | `npm run security:injection` passed: 338 source files and 17 HTTP probes |

## 9. Regression and production-build results

| Check | Result |
| --- | --- |
| TypeScript check | `npm run lint` passed |
| Production dependency audit | `npm run security:audit` passed: zero vulnerabilities |
| Production build | `npm run build` passed: 152 pages generated and Proxy included |
| Existing API/header regression suite | `npm run security:api` passed |
| New injection regression suite | `npm run security:injection` passed |
| Normal route/UI architecture | Preserved; representative pages return HTTP 200 |

## 10. Remaining risks and untested areas

1. Critical authentication and High server-side authorization gaps remain, as documented in the consolidated audit.
2. The actual Node/MySQL backend is absent. Its queries, controllers, serializers, file handlers, external requests, authorization, logs, and deployment configuration remain unaudited.
3. The host Node runtime must be upgraded to the declared patched version.
4. The CSP permits inline scripts/styles; evaluate a nonce/hash policy before sensitive production use.
5. Browser-local organization data lacks runtime schema validation and must not be treated as trusted server data.
6. The prototype upload screen performs no real validation. Do not connect it to storage/import logic without the controls listed above.
7. Real stored-XSS, cross-user file authorization, SQL injection, SSRF network egress, archive handling, malware scanning, and formula-injection tests require an isolated backend/staging environment with disposable data.

Inputs required for a complete follow-up: actual backend repository, schema and migrations, sanitized configuration template, API contract, upload/storage design, outbound-integration inventory, authorization rules, and disposable staging accounts/files. Do not provide production secrets, live tokens, private keys, or real personal/customer files.

## 11. Final checklist

### XSS

- [x] No unsafe HTML/DOM sink found in current source.
- [x] Benign reflected and route-input probes do not render raw markup.
- [x] Production CSP and frame/object/base/form restrictions are active.
- [ ] Nonce/hash CSP evaluated and browser-tested.
- [ ] Future rich text uses a maintained allowlist sanitizer.
- [ ] Real database-backed create/view flows receive stored-XSS tests.

### SSRF

- [x] No current server URL-fetching sink exists.
- [ ] Future outbound requests use scheme/host/port allowlists and deny loopback, private, link-local, multicast, and metadata destinations.
- [ ] DNS results and every redirect hop are revalidated; rebinding is mitigated.
- [ ] Egress firewall, timeouts, byte limits, redirect limits, and response filtering are enforced.

### RCE and injection

- [x] No eval, runtime function creation, child process, shell, or unsafe server deserialization found.
- [x] Dependency audit reports zero known vulnerabilities.
- [x] Malformed route encoding is rejected at the request boundary.
- [ ] Host Node runtime upgraded and retested.
- [ ] Future SQL uses parameter binding and allowlists for dynamic identifiers.
- [ ] Future logging neutralizes line breaks and redacts secrets.

### Paths and files

- [x] Traversal probes cannot read repository/environment files.
- [x] No current server filesystem operation exists.
- [ ] Future paths are resolved against an explicit storage root and containment is verified after normalization.
- [ ] Symlink, ownership, download, replacement, deletion, and temporary-file controls are tested.

### Uploads

- [x] Current picker is confirmed as UI-only and filename-only.
- [ ] Real upload endpoint authenticates and authorizes every operation.
- [ ] File type is verified from content, with bounded size and parser limits.
- [ ] Filenames are server-generated and storage is non-executable/private by default.
- [ ] Spreadsheet formulas, archives, SVG/HTML, malware, decompression bombs, and safe download MIME behavior are addressed where supported.
