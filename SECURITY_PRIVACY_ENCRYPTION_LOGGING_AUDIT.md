# Data Privacy, Encryption, Logging, and Error-Handling Security Audit

Audit date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web`  
Safety: local source and generated-bundle inspection plus synthetic, non-destructive HTTP probes against `http://localhost:3000`. No production system, real credential, external service, MySQL instance, private document, or user record was accessed or changed.

## Executive summary

The supplied checkout is a Next.js/React ERP interface prototype. It contains substantial static demonstration data representing identities, contact details, HR/payroll data, session and audit data, commercial records, document metadata, banking/payment information, and operational records. It also stores a limited set of organization-form data and drafts in browser `localStorage`.

It does **not** contain an authentication service, session implementation, API endpoint, Server Action, Node.js backend, MySQL client, schema, migration, storage service, real logging pipeline, TLS/reverse-proxy configuration, or backup system. Consequently, database encryption, password hashing, cookie controls, token protection, API response minimization, log access/retention, MySQL TLS, backup encryption, restoration, and secure deletion cannot be verified.

The audit confirmed four material application findings:

1. Sensitive-looking user, session, payroll, audit, document, and commercial screens are anonymously reachable. This remains a critical production blocker.
2. Static audit and session pages were eligible for shared caching for one year. All application page responses are now forced to `private, no-store`; hashed static assets remain excluded.
3. Browser CSV exports did not neutralize spreadsheet formula prefixes. All eight export implementations now use a shared safe CSV encoder.
4. The application had no explicit error boundary. Generic application and root error fallbacks were added without displaying error messages, stacks, file paths, or digests.

Browser draft retention remains unresolved because changing or deleting retained draft data without an approved retention decision would violate the audit's safety requirements. No existing draft data was deleted.

## Sensitive-data inventory and lifecycle

No value that appeared credential-like was copied into this report. The categories below describe fields and locations only.

| Category | Collection / processing | Storage | Transmission / exposure | Status |
|---|---|---|---|---|
| Employee and user identity | User access, HR, department, approval, and audit components | Static source data; some organization drafts in browser storage | Rendered in HTML/RSC and anonymously reachable | Critical access control gap |
| Email, phone, and address data | User/CRM screens and organization forms | Static source data; company/branch drafts in `localStorage` | Rendered to the browser; organization exports may include related fields | Retention and access controls absent |
| Authentication/session data | Session and activity screens show representative devices, IPs, MFA states, and outcomes | Static source data only | Anonymous session/history pages | No actual password, hash, cookie, JWT, refresh token, or session implementation found |
| Financial/payroll/payment data | Finance, HR/payroll, procurement, sales, import/export, and CRM screens | Static source data | Rendered in anonymous page responses and some CSV exports | Critical access control gap |
| Tax/registration identifiers | Company and customer forms/details | Static source data; company drafts in `localStorage` | Rendered to browser | Plain browser storage; no retention policy |
| Bank/payment references | Import, procurement, finance, and payroll screens | Static source data | Rendered to browser; displayed account references are masked where observed | No authoritative payment backend found |
| Audit and network metadata | Audit log and session-history screens | Static source data | Anonymous HTML and audit CSV export | Shared caching fixed; authentication still absent |
| Documents and business records | Document, QA, import/export, procurement, HR, and product modules | Static metadata in source | Rendered to browser | No actual private file bytes or storage service found |
| Uploaded/imported files | One product-import file input | Browser reads the selected filename only | No upload request or file content processing occurs | Demonstration UI, not a real upload pipeline |
| System configuration | Security/settings screens | Static source data | Rendered to browser | Presentation only; no operational configuration store |

Repository inventory:

- 394 tracked/discoverable project files outside dependencies, build output, and ignored browser artifacts.
- 0 `.env` files.
- 0 database dumps, backup files, repository archives, or private-key container files.
- 0 browser production source maps.
- 0 document/database/archive files under `public/`.
- 0 application `console.log`, `console.warn`, or `console.error` calls.
- 0 Route Handlers, Server Actions, database adapters, or outbound network clients.

## Confirmed findings

### PRIV-ACCESS-001 — anonymous access to sensitive-looking ERP records

Severity: **Critical production blocker**  
Status: **Unresolved**

Anonymous GET requests returned HTTP 200 for representative user profile, session history, audit log, payroll, and document routes. Response bodies contained email-like, IP-like, or financial/payroll content depending on the route. The current values appear to be demonstration fixtures, but the route behavior would disclose real data if connected to production records.

Impact: exposure of employee identity, contact information, security activity, payroll, financial, document, and operational data; inability to apply least privilege; possible privacy and contractual breach.

Required remediation:

- Implement a real identity/session layer.
- Enforce authorization and tenant/record scope on the server before loading data.
- Use server-only data access and minimal DTOs.
- Deny by default and add tests for anonymous, wrong-role, wrong-tenant, and wrong-owner access.

The existing UI permission matrix is not an enforcement mechanism.

### PRIV-CACHE-001 — sensitive static pages allowed shared one-year caching

Severity: **High**  
Status: **Fixed and verified**

Before remediation, static audit-log and session-history responses used `Cache-Control: s-maxage=31536000`. A shared proxy/CDN could retain those pages for one year.

Fix: `proxy.ts` now sets `Cache-Control: private, no-store, no-cache, max-age=0, must-revalidate` and `Pragma: no-cache` for application routes. The matcher continues to exclude hashed Next.js static assets and image optimization paths.

Verification: the privacy regression suite checks audit, session, payroll, and document pages for both `private` and `no-store`.

### PRIV-STORAGE-001 — sensitive drafts retained unencrypted in browser localStorage

Severity: **High if real data is entered; Medium for the current prototype**  
Status: **Unresolved pending retention and architecture decision**

Company and branch drafts can contain registration, tax, address, phone, and email fields. Drafts are written to `localStorage`, which is readable by any script executing in the same origin and persists without a defined expiry. Department/factory drafts also contain employee or site/operational data.

Application-level browser encryption would not solve this: the decryption key would also have to be available to browser code. Preferred remediation is to define an approved draft-retention requirement, minimize the fields retained, use an authenticated server draft store where needed, and expire/delete drafts according to policy. Existing drafts were not deleted because the audit explicitly prohibits unapproved retention changes.

### PRIV-CSV-001 — exported cells could execute spreadsheet formulas

Severity: **Medium**  
Status: **Fixed and verified**

Eight browser export paths quoted cells but did not neutralize values beginning with spreadsheet formula characters. Several exporters include records sourced from browser storage, so a crafted organization value could become an active formula when opened in compatible spreadsheet software.

Fix: `lib/security/csv.ts` canonicalizes line endings, detects dangerous formula prefixes even after whitespace/control characters, prefixes them with a literal apostrophe, and applies RFC-style quote escaping. Audit, company, branch, department, designation, factory, reference-module, and recycling exports now use this shared encoder.

Verification: six unit assertions cover four dangerous prefixes, ordinary values, and multi-row CSV output; source guards verify all eight exporters use the shared encoder.

### PRIV-ERROR-001 — no explicit safe application error fallback

Severity: **Low**  
Status: **Fixed and verified**

The application relied on framework defaults and had no `app/error.tsx` or `app/global-error.tsx`. Generic fallbacks now provide retry controls without displaying or logging the caught error, message, stack, local path, digest, configuration, or data values.

Verification: source guards reject diagnostic property rendering or console calls in both boundaries. HTTP tests verify that unknown and malformed paths return generic 404/400 responses without stack or local-path disclosure.

### PRIV-MONITORING-001 — no operational security logging or monitoring pipeline

Severity: **High for production**  
Status: **Unresolved**

No real application logging, authentication event pipeline, audit persistence, alert integration, rotation, access restriction, or retention configuration exists. The audit-log screens are static demonstration data. The absence of console logging reduces accidental leakage in this prototype but is not a monitoring control.

A future implementation should use structured server-side events, an allowlist of fields, centralized redaction, newline/control-character normalization, restricted access, documented retention, alerting for suspicious activity, and immutable audit events for privileged mutations. Never log request bodies, cookies, authorization headers, password values/hashes, token material, database credentials, financial account details, or uploaded document content.

## Encryption at rest

### Confirmed

- No password values, password hashes, database credentials, API secrets, private keys, dumps, or backup archives were found in the project files or public assets by the local filename, content-pattern, bundle, and supply-chain scans.
- No private document bytes are stored under `public/`.
- The generated browser bundle contains no source maps.

### Unprotected

- Static demonstration business and personal data is plaintext in source and therefore also rendered into application output.
- Organization drafts and created records are plaintext in browser `localStorage`.

### Unverified

- MySQL table/column encryption and transparent storage encryption.
- Disk, volume, object-storage, temporary-file, export, dump, and backup encryption.
- Password hashing algorithm and parameters, because no credential store exists.
- Key management, separation, rotation, access permissions, escrow, and recovery.

Recommendations must be applied to the actual backend/infrastructure: use a modern password hashing function such as Argon2id with deployment-appropriate parameters; use managed KMS/HSM-backed keys where field encryption is genuinely required; separate keys from ciphertext; encrypt backups and storage volumes; and test recovery in an isolated environment. Do not encrypt searchable fields at application level without a documented access/query design.

## Encryption in transit

### Confirmed in application configuration

- Production CSP contains `upgrade-insecure-requests`.
- Production responses contain HSTS with a one-year max age.
- CSP restricts connections to the same origin in production.
- No code disables TLS certificate verification.
- No external API client, database connection, storage client, or token-bearing request was found.

### Unverified infrastructure

- HTTPS listener, certificate chain, allowed protocol/cipher configuration, renewal, and downgrade behavior.
- Reverse-proxy trust and forwarded-header sanitization.
- Next.js-to-backend and backend-to-MySQL TLS.
- External API and file-storage TLS.

Local verification used HTTP on localhost; HSTS is effective only after receipt over HTTPS. TLS must be tested on the real staging/production endpoint.

## Authentication data and secret protection

No executable password authentication, hashing, JWT, OAuth, refresh-token, API-key, cookie, or session implementation exists. No `.env` files, key containers, credential configuration, or secret-like `NEXT_PUBLIC_` variable names were found. The only runtime environment access in application code is `NODE_ENV` for security-header behavior.

This does not establish secure authentication. It means there is no authentication data lifecycle to test. When implemented, credentials must never appear in URLs, logs, analytics, browser storage, error details, or DTOs; cookies must be `Secure`, `HttpOnly`, narrowly scoped, and use an appropriate `SameSite` policy; password hashes and token material must never be returned to the browser.

## API data-exposure assessment

There are zero API endpoints and zero Server Actions. No database object is serialized by server mutation/read code because no such layer exists. API field allowlists, record ownership, tenant isolation, private caching, BOLA/IDOR, and unauthorized alternate-endpoint access therefore cannot be marked as passed.

The current exposure is page-level: complete static objects are bundled/rendered into anonymous pages. A future data access layer should fetch only after authorization and return minimal per-screen DTOs rather than complete user, employee, payroll, customer, supplier, document, or audit records.

## Logging and monitoring assessment

| Control | Result |
|---|---|
| Direct application console logging | None found |
| Password/token/secret logging | No implementation or sink found |
| Structured server logging | Absent |
| Central redaction | Absent because no logging pipeline exists |
| Authentication/security event persistence | Static demo only |
| Administrative audit trail | Static demo only |
| Log access restrictions | Unverified infrastructure |
| Rotation and retention | Unverified; UI text is not evidence |
| Alerting/incident integration | Absent |

## Error handling and disclosure

- Malformed route encoding returns a generic HTTP 400 with `no-store`.
- Unknown routes return HTTP 404 without a local path or stack trace.
- New application error boundaries provide generic user messages and retry controls.
- Local-storage parse errors are handled without rendering exception details.
- No SQL/database errors or external integration exceptions exist to inspect.
- Production Next.js server-error serialization protects server messages by default, but future APIs/actions must still map expected errors to safe codes/messages and log only redacted diagnostic context.

## Data minimization, retention, and privacy

The repository contains far more identity, HR, payroll, audit, financial, and operational example data than a public interface requires. It appears synthetic, but that is not programmatically guaranteed or labelled in code. Before deployment:

- replace all development fixtures with clearly synthetic datasets;
- gate sensitive pages before connecting real data;
- document purposes and field-level access needs;
- define retention for drafts, logs, audit records, exports, documents, backups, and deleted accounts;
- implement correction, export, deletion, legal-hold, and secure-disposal workflows according to approved requirements;
- mask real data in development and testing;
- document privacy notices and consent only where legally/business required.

The UI states that some audit data is retained for a specific multi-year period, but no storage or retention implementation exists. This audit makes no legal-compliance claim.

## Database, backup, and recovery assessment

No MySQL connection, schema, account, grants, TLS settings, migrations, backup scripts, dumps, retention policy, restore procedure, or test environment exists in this checkout. Therefore all of the following are **not tested**:

- database least privilege and network restrictions;
- encrypted MySQL transport and certificate validation;
- storage/table/field encryption and masking;
- backup encryption, permissions, retention, secure deletion, and credential separation;
- recovery objectives and isolated restoration testing;
- restored access controls and key availability.

No restoration test was attempted.

## File storage and export assessment

- No actual upload handler, object store, signed URL, download endpoint, or server temporary-file path exists.
- The product import control reads only the selected filename and performs no transfer.
- No document, dump, archive, or source-map file exists under `public/`.
- Browser CSV exports create an in-memory Blob, trigger a download, and revoke the object URL.
- Spreadsheet formula neutralization is now centralized and verified.
- Export authorization and record scoping remain impossible to enforce until authentication and a server export path exist.

## Files modified

- `proxy.ts`
- `app/error.tsx`
- `app/global-error.tsx`
- `lib/security/csv.ts`
- `components/audit-log/audit-log-data.ts`
- `components/companies/companies-table.tsx`
- `components/branches/branches-table.tsx`
- `components/departments/departments-table.tsx`
- `components/designations/designations-table.tsx`
- `components/factories/factories-table.tsx`
- `components/reference-module/reference-ui.tsx`
- `components/scrap-recycling/scrap-shared.tsx`
- `scripts/security-privacy-audit.mjs`
- `package.json`
- `SECURITY_PRIVACY_ENCRYPTION_LOGGING_AUDIT.md`

## Automated verification

Run:

```powershell
npm.cmd run security:privacy
```

The suite verifies:

- absence of application console logging and secret-like URL parameters/public environment variables;
- six safe-CSV assertions and adoption across eight exporters;
- generic error-boundary source behavior;
- absence of private document/dump/archive/source-map files in `public/`;
- absence of production browser source maps;
- `private, no-store` headers on four representative sensitive pages;
- HSTS on production responses;
- generic 400 and 404 responses;
- continued detection/reporting of unresolved anonymous profile exposure.

### Actual test results

| Test | Result |
|---|---|
| `npm.cmd run lint` | Passed |
| `npm.cmd run build` | Passed; 152 application pages generated |
| `npm.cmd run security:privacy` | Passed; 343 source files, 8 exporters, 6 CSV assertions, 4 cache-policy probes, and generic 400/404 checks |
| Sensitive-page cache probe | `private, no-store`; `Pragma: no-cache` |
| Hashed static-asset cache probe | `public, max-age=31536000, immutable` |
| Anonymous sensitive-profile probe | Exposure still confirmed and reported as unresolved |
| `npm.cmd run security:api` | Passed; 4 probes |
| `npm.cmd run security:logic` | Passed; 12 concurrent POST probes plus PUT/PATCH/DELETE |
| `npm.cmd run security:injection` | Passed; 340 source files and 17 HTTP probes |
| `npm.cmd run security:supply-chain` | Passed; 60 locked packages, 344 source/config files, and 63 browser artifacts |
| `npm.cmd run security:audit` | Passed; 0 known production dependency vulnerabilities |
| `git diff --check` | Passed; only line-ending conversion notices were emitted |

## Production data-protection checklist

- [x] Sensitive application pages are marked private and non-cacheable
- [x] CSV spreadsheet-formula injection is neutralized centrally
- [x] Generic application and root error fallbacks avoid diagnostic disclosure
- [x] No application console logging found
- [x] No public documents, dumps, archives, private-key files, or browser source maps found
- [x] Baseline CSP, HSTS, referrer, framing, MIME, and permissions headers configured
- [ ] Authentication and server-side least-privilege authorization
- [ ] Minimal, allowlisted DTOs for every sensitive response/export
- [ ] Approved browser-draft retention/minimization decision and cleanup plan
- [ ] Password hashing, token/cookie protection, revocation, and rotation
- [ ] Structured redacted logs, immutable audit trail, monitoring, access, rotation, and retention
- [ ] Verified production HTTPS, certificate policy, proxy trust, and forwarded-header controls
- [ ] MySQL TLS, least privilege, schema review, encryption, and masking
- [ ] Encrypted backups, isolated restoration test, retention, and secure disposal
- [ ] Authorized private file storage, scoped downloads/signed URLs, and cleanup
- [ ] Privacy purpose, notice, correction, export, deletion, legal-hold, and development-data masking requirements

The unchecked items are release blockers before the application handles real personal, payroll, financial, authentication, audit, or private document data.
