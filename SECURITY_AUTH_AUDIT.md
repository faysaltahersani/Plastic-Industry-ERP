# Authentication and Authorization Security Audit

Audit date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web`  
Stack observed: Next.js and React frontend prototype. No Node.js API layer, MySQL integration, or authentication service is present in this checkout.

## Executive summary

The application is currently a client-side ERP interface prototype, not an authenticated ERP application. Every inspected route is publicly reachable, role and permission screens are presentation-only, and no server-side identity or authorization boundary exists. This is a production deployment blocker if the application will expose real data or mutations.

The audit also confirmed that the installed Next.js 16.4.0 runtime was in the vulnerable range for three published advisories. It was upgraded to 16.4.3 and the production dependency audit now reports zero known vulnerabilities.

## Scope and evidence collected

- Inspected the application tree, package manifest and lockfile, root layout, shared application shell, user/role forms, permission matrix, session/activity screens, and user access data.
- Searched for middleware, route handlers, API routes, Server Actions, authentication libraries, JWT libraries, password hashing, cookies, database clients, schemas, and SQL usage.
- Sent anonymous requests to representative administration and business routes without cookies or authorization headers.
- Ran the production dependency audit before and after the Next.js upgrade.
- Ran TypeScript and production-build regression checks after the fix.

### Key files inspected

- `package.json`, `package-lock.json`, `next.config.ts`
- `app/layout.tsx`, representative route pages under `app/user-access`, `app/finance`, and `app/approvals`
- `components/layout/app-shell.tsx`
- `components/user-access/access-form-pages.tsx`
- `components/user-access/access-security-pages.tsx`
- `components/user-access/access-pages-data.ts`
- `components/user-access/user-access-data.ts`

### Files modified

- `package.json`: upgraded Next.js requirement and added the `security:audit` command.
- `package-lock.json`: resolved Next.js and matching runtime packages at 16.4.3.
- `SECURITY_AUTH_AUDIT.md`: added this evidence-based report, verification status, remaining risks, and control checklist.

No authentication, authorization, role, or business-permission behavior was silently changed.

## Confirmed findings

### AUTH-001 — No authentication gate on application routes

- Severity: Critical deployment blocker
- Affected files/functions: `app/layout.tsx` (`RootLayout`), `components/layout/app-shell.tsx` (`AppShell`), and all routes rendered through them.
- Evidence: Anonymous requests returned HTTP 200 for `/user-access`, `/user-access/users/EMP-1001`, `/user-access/users/EMP-1001/edit`, `/user-access/roles/new`, `/user-access/module-permissions`, `/finance`, and `/approvals`. None returned an authentication cookie. No login route, authentication middleware, session lookup, or protected layout exists.
- Exploitation scenario: Any visitor who can reach the deployment can directly request administration, finance, approval, and user-management pages.
- Impact: The current checkout exposes only mock UI data, but connecting real data or mutations without first adding authentication would expose the entire ERP.
- Recommended fix: Define the identity provider and account lifecycle, add a server-validated session, protect routes in a server layout or request boundary, and deny by default. Do not rely on client redirects.
- Verification status: Unresolved. Implementing this requires product decisions and a real user/session datastore that are absent from the repository.

### AUTHZ-001 — Role and permission controls are not enforced server-side

- Severity: High
- Affected files/functions: `components/user-access/access-form-pages.tsx` (`UserForm`, `RoleForm`), `components/user-access/access-security-pages.tsx` (`ModulePermissionsMain`).
- Evidence: User creation, role assignment, role creation, and permission changes only update React state, display a toast, and navigate. There is no protected API, controller, service, or database write. The role value is entirely client-controlled.
- Exploitation scenario: A visitor can open all role and permission screens directly and manipulate the presentation state. If a future API trusts these submitted role or scope fields, vertical privilege escalation would be possible.
- Impact: The current prototype provides no security enforcement. The visible permission matrix can be mistaken for an active control.
- Recommended fix: Model roles and permissions in the server datastore, derive identity from the validated session, authorize every read and mutation on the server, reject client-supplied actor identity/role, and add horizontal and vertical authorization tests.
- Verification status: Unresolved. There is no backend authorization layer to patch or test.

### DEP-001 — Next.js runtime contained published critical vulnerabilities

- Severity: Critical
- Affected files: `package.json`, `package-lock.json`.
- Evidence: `npm audit --omit=dev` reported Next.js 16.4.0 in the vulnerable range for GHSA-2464-fhr4-w9xw, GHSA-p3m5-59mp-jv5r, and GHSA-673q-mjm6-r5xr. The project did not contain `next/image`, `use cache`, or Server Action usage, so direct exploitability of the referenced paths was not demonstrated; the vulnerable runtime was nevertheless installed.
- Exploitation scenario: A deployment later enabling an affected feature, or an unobserved framework path, could expose unauthenticated RCE or denial of service.
- Impact: Potential server compromise or availability loss on an affected deployment.
- Fix applied: Upgraded Next.js and its matching runtime packages from 16.4.0 to 16.4.3. Added `npm run security:audit` for repeatable production dependency checks.
- Verification status: Fixed. The post-upgrade production audit reports zero known vulnerabilities.

### DATA-001 — Personnel-like records are shipped in the public client bundle

- Severity: Low for confirmed prototype data; Medium if any records are real
- Affected file: `components/user-access/access-pages-data.ts` (`accessUsers`, `sessionRows`, `activityRows`).
- Evidence: Names, company-style email addresses, employee IDs, IP addresses, roles, branches, and session/activity records are statically imported by client components and are retrievable without authentication.
- Exploitation scenario: A visitor downloads the application bundle or opens the public user/session screens and collects the embedded records.
- Impact: Privacy and internal-structure disclosure if the data represents real people or infrastructure.
- Recommended fix: Confirm that all records are synthetic. Remove real identifiers from source history and load genuine records only from authenticated, authorized server endpoints with field minimization.
- Verification status: Unresolved pending confirmation that the records are synthetic.

### ASSURANCE-001 — Security-control indicators are static presentation data

- Severity: Low
- Affected files: `components/user-access/access-security-pages.tsx`, `components/user-access/access-pages-data.ts`, `components/user-access/access-form-pages.tsx`.
- Evidence: MFA adoption, blocked sign-ins, session termination, audit retention, invitation verification, and security review states are hardcoded strings or local UI state. No corresponding control implementation exists.
- Exploitation scenario: Operators or reviewers may interpret prototype labels as evidence that MFA, logging, invitation verification, and session revocation are active.
- Impact: False assurance and unsafe production-readiness decisions.
- Recommended fix: Clearly label prototype data until controls are implemented; only display security status derived from trusted server records.
- Verification status: Unresolved.

## Authentication, JWT, password, and session review

The following items could not be dynamically tested because their implementations do not exist in this checkout:

- Registration, login, logout, email verification, password reset, and account recovery.
- Password policy, password reuse prevention, Argon2id/bcrypt hashing, and credential storage.
- Account enumeration, brute-force protection, rate limiting, and credential-stuffing defenses.
- Disabled/deleted-account authentication checks.
- JWT signing and validation, algorithm allowlisting, issuer/audience/expiry validation, refresh rotation, and revocation.
- Secure cookie flags, inactivity/absolute session timeouts, fixation prevention, concurrent-session policy, and invalidation after logout/password/account changes.
- CSRF protection for cookie-authenticated mutations.
- MySQL query safety, database privileges, schema constraints, and sensitive authentication data handling.

These are not passing controls; they are absent controls and must be implemented before production use.

## Required architecture decisions before remediation

1. Authentication approach and identity source (for example, a managed identity provider or a documented first-party credential service).
2. MySQL schema/migration tooling and the location of the backend/API service.
3. Authoritative role, permission, company, branch, and factory-scope rules.
4. Session model, lifetime, inactivity timeout, revocation, and concurrent-session policy.
5. Password and recovery requirements if passwords are managed by this application.
6. Email delivery and verification/recovery token lifecycle.

## Security test and regression status

| Check | Result |
| --- | --- |
| Anonymous protected-route probe | Failed by design: routes return 200; AUTH-001 remains open |
| Server-side RBAC test | Not testable: no server authorization layer |
| Password/hash test | Not testable: no credential implementation |
| JWT/session rejection tests | Not testable: no JWT/session implementation |
| Production dependency audit | Passed after fix: zero known vulnerabilities |
| TypeScript check | Passed |
| Next.js production build | Passed |
| Representative route regression | Passed after dependency upgrade |

## Final checklist

### Authentication

- [ ] Server-validated authentication protects every non-public route.
- [ ] Registration/invitation, login, logout, verification, and recovery flows are implemented and tested.
- [ ] Passwords use Argon2id or an appropriately configured bcrypt implementation.
- [ ] Password policy, reuse prevention, generic error responses, and rate limits are enforced.
- [ ] Disabled and deleted accounts are denied immediately.

### Authorization and RBAC

- [ ] Authorization is enforced server-side on every protected read and mutation.
- [ ] Actor identity, role, company, branch, and scope come from trusted server state.
- [ ] Horizontal and vertical privilege-escalation tests exist.
- [ ] Role/permission changes require appropriate authorization and an immutable audit trail.
- [ ] Administrative and sensitive operations deny by default.

### JWT (if selected)

- [ ] Signature and explicit algorithm allowlist are validated.
- [ ] Expiration, not-before, issuer, audience, subject, and token purpose are validated.
- [ ] Expired, malformed, unsigned, and tampered tokens are rejected by tests.
- [ ] Refresh tokens rotate, detect reuse, and can be revoked.
- [ ] Tokens never appear in URLs or application logs.

### Sessions and cookies

- [ ] Cookies are `HttpOnly`, `Secure` in production, and use an appropriate `SameSite` policy.
- [ ] Session identifiers rotate after authentication and privilege changes.
- [ ] Absolute and inactivity timeouts are enforced server-side.
- [ ] Logout, password change, account deactivation, and security resets invalidate sessions.
- [ ] Cookie-authenticated mutations have CSRF protection.

### Dependencies and operations

- [x] Next.js upgraded out of the confirmed vulnerable range.
- [x] Repeatable production dependency audit command added.
- [ ] Dependency audit runs in CI and blocks high/critical findings.
- [ ] Real security events replace prototype session/activity data.
- [ ] Production secrets and database permissions are managed outside source control with least privilege.
