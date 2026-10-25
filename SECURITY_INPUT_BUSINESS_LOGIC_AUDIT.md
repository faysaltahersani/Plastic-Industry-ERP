# Input Validation, Business Logic, and Race Condition Security Audit

Audit date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web`  
Safety: local source review, unit assertions, and non-destructive HTTP requests to `http://localhost:3000`. No production system, real account, external service, MySQL instance, or destructive workflow was used.

## Executive summary

This checkout is a Next.js/React interface prototype, not an authoritative ERP transaction system. The audit inventoried **18 form files**, **12 files using browser `localStorage`**, **42 dynamic route files**, and **zero** Route Handlers, Server Actions, database packages, schemas, migrations, SQL statements, or transaction implementations.

The only durable create flows found are browser-local company, branch, department, and factory records. They previously accepted whitespace-only identity values, appended duplicate record codes, trusted the top-level shape of stored JSON, and silently replaced an invalid stored list. These client-side integrity defects were fixed. Record names and codes are now normalized and bounded; code syntax and duplicates are checked against built-in and stored records; invalid stored collections fail closed without overwriting existing browser data.

These fixes improve prototype data quality, but they are **not a server-side security boundary** and cannot prevent a cross-tab time-of-check/time-of-use race. The repository still has no authenticated server mutation layer, no MySQL constraints, no transaction isolation, no idempotency implementation, no authoritative numeric calculations, and no enforceable workflow state machine. Those controls are unavailable rather than passing.

## Architecture and entry-point inventory

| Surface | Count | Result |
|---|---:|---|
| Files containing forms or submit handlers | 18 | Mostly HTML `required` constraints or notification-only demos |
| Browser persistence files | 12 | Organization records and drafts use `localStorage` |
| Dynamic route files | 42 | Used to select display records/pages; no server mutation sink |
| Next.js Route Handlers | 0 | No REST/JSON mutation boundary exists |
| Server Actions / Server Functions | 0 | No server-side form action exists |
| Database/ORM packages | 0 | No MySQL client, ORM, or query builder exists |
| Schemas/migrations/constraints | 0 | Database integrity cannot be assessed |
| Server transactions/locks | 0 | Concurrency correctness cannot be assessed |

Inputs examined included form state, route parameters, search/filter fields, query-like UI values, browser storage, prices, quantities, statuses, approval controls, and role/permission screens. No HTTP request body is consumed by application code.

## Confirmed findings

### BL-AUTH-001 — no authoritative authentication, authorization, or mutation boundary

Severity: **Critical production blocker**  
Status: **Unresolved; backend/authentication implementation is outside the supplied code**

All ERP screens and business controls are presentation-layer components. No authenticated server action re-verifies the user, role, tenant, record ownership, or approval authority. A browser user can change client state and invoke notification-only controls, but there is no real server transaction to protect. See `SECURITY_AUTH_AUDIT.md` for the dedicated authorization analysis.

Required remediation before real data is connected:

1. Add a server-only data access layer with authentication and per-resource authorization on every mutation.
2. Parse request data with strict allowlisted schemas; reject unknown keys and never spread request objects into database updates.
3. Return minimal DTOs and audit every successful and denied privileged mutation.

### BL-VALIDATION-001 — persisted browser records lacked identity and uniqueness checks

Severity: **Medium in the current prototype; High if copied into an authoritative backend**  
Status: **Fixed for the four browser-persisted create flows; server enforcement still required**

Before remediation, company, branch, department, and factory submissions directly appended records with `Date.now()` IDs and uppercased codes. The company UI explicitly described the code as unique, but no conflict check existed. HTML `required` also accepted whitespace-only values, and no code length or syntax boundary existed.

Impact in the supplied code was limited to inconsistent browser-local data, ambiguous detail routing, and duplicate display identities. A future backend using the same pattern would allow duplicate business identifiers and integrity failures.

Fix:

- Added shared normalization and identity validation in `lib/client-record-validation.ts`.
- Enforced trimmed non-blank names, 120-character name limits, 32-character code limits, uppercase canonical codes, a letters/numbers/single-hyphen code grammar, and case-insensitive duplicate detection.
- Applied the rule to company, branch, department, and factory create flows using both built-in and browser-stored records.
- Added matching HTML `maxLength`, `pattern`, and `title` constraints for immediate user feedback.

Residual risk: two browser tabs can still read the same `localStorage` snapshot and race to append the same code. Only a database `UNIQUE` constraint inside an authoritative transaction can guarantee uniqueness.

### BL-DATA-001 — invalid stored collection could be silently replaced

Severity: **Medium**  
Status: **Fixed for the four persisted create flows**

The previous catch blocks replaced an unparsable or wrong-shaped stored collection with a one-record array. That converted corruption or tampering into silent data loss. The create flows now require a parsed array and stop with a notification before changing any records when storage is invalid.

Residual risk: `localStorage` is user-controlled, has no integrity protection, and remains unsuitable for authoritative ERP records.

### BL-ASSURANCE-001 — business actions can report success without a business mutation

Severity: **High if deployed as an operational ERP; informational for a clearly labelled prototype**  
Status: **Unresolved by design**

The source contains at least 32 success-style notifications for actions such as save, submit, approve, post, or complete. Most corresponding pages render static examples or only call `notify(...)`; they do not update an authoritative record. This can create false operational assurance, especially around approvals, inventory, procurement, payments, and accounting.

Do not expose these controls to operational users until each action is backed by an authenticated, authorized, validated, atomic server mutation and the UI reflects the committed result.

## Input validation assessment

### Implemented controls

- React escapes rendered text by default; no business input was found flowing to `dangerouslySetInnerHTML` or an executable server sink.
- Several forms use native input types and `required`; two date modals constrain the end date with `min={startDate}`.
- Malformed percent-encoded route paths are rejected at the request boundary with HTTP 400 by the previously added `proxy.ts` guard.
- The four browser-persisted identity forms now have the additional canonicalization, bounds, grammar, duplicate, and stored-shape checks described above.

### Missing authoritative controls

- No server-side schemas validate type, length, format, ranges, enum membership, dates, or cross-field relationships.
- No server-side uniqueness checks or database constraints exist.
- No file/upload, header-processing, JSON body, multipart body, webhook, or external API input path exists in this checkout.
- Client-supplied status, role, amount, price, quantity, owner, tenant, and approval fields are not accepted by a server because no mutation server exists. Their security cannot be marked as passed.

## Business-rule mapping from existing UI text

The following are documented only because the current screens explicitly state them; no additional business requirements were invented.

| Displayed rule | Evidence category | Enforcement status |
|---|---|---|
| Company code is unique | Company create helper text | Client guard added; database uniqueness absent |
| Only one approved BOM version may be effective at a factory/date | BOM versions notice | Presentation only |
| Critical material substitutions require QA and finance approval | BOM approval notice | Presentation only |
| PO approval locks commercial fields | Procurement approval notice | Presentation only |
| Stock variance creates an adjustment only after recount | Warehouse count notice | Presentation only |
| Physical inventory freezes movement in active zones | Physical inventory notice | Presentation only |
| Stock issue requires supervisor approval | Stock issue workflow | Presentation only |
| Large adjustment values require finance review | Stock adjustment workflow | Presentation only |

Attempted bypasses such as skipping states, changing status/role fields, negative quantities, duplicate submissions, or stale approvals cannot reach an authoritative operation in this repository. This prevents confirmation of an exploit but also means the rules are not implemented.

## Mass-assignment and data-integrity assessment

No server mass-assignment sink was found. The four local create flows explicitly construct their stored record objects rather than copying an entire submitted object, which is the safer pattern. Draft restoration merges user-controlled browser JSON into component state, but those values do not cross a server authorization boundary.

When a backend is introduced, use per-operation DTOs such as `CreatePurchaseOrderInput` and `ApprovePurchaseOrderInput`; do not accept fields such as `id`, `tenantId`, `status`, `approvedBy`, `role`, calculated totals, stock balance, or audit columns from the client. Re-read protected values from the database inside the transaction.

## Numeric and financial logic assessment

Prices, totals, quantities, balances, yields, taxes, rates, and inventory values are primarily formatted display strings in static component data. No authoritative calculation or posting implementation exists, so integer overflow, floating-point rounding, decimal scale, negative-value handling, currency conversion, tax rounding, and aggregate consistency cannot be meaningfully tested.

For a future MySQL implementation:

- use fixed-scale `DECIMAL`, not JavaScript binary floating point, for money and measured quantities;
- define currency, scale, rounding mode, and unit conversion centrally;
- reject non-finite values, negatives where disallowed, excessive scale, overflow, and totals that do not recompute server-side;
- store both source values and calculated/posting values needed for auditability.

## Race condition, idempotency, and MySQL assessment

Twelve concurrent POST requests containing a duplicate company code, negative quantity, non-numeric amount, privileged status, privileged role, and a repeated idempotency key were sent to `/companies/new`. Every request returned HTTP 405. PUT, PATCH, and DELETE returned HTTP 405 as well. The `/companies` server-rendered response hash was identical before and after the probes.

This verifies that the current page route does not expose an accidental HTTP mutation. It does **not** verify business concurrency because there is no operation, database, transaction, or row to race.

The following remain mandatory for the future backend:

- database `UNIQUE`, `FOREIGN KEY`, `NOT NULL`, and appropriate `CHECK` constraints;
- transactions with explicit isolation appropriate to stock, payment, approval, and sequence allocation workflows;
- conditional state transitions (`UPDATE ... WHERE id=? AND status=?`) and affected-row checks;
- row locks or atomic guarded updates for inventory/reservation and monetary balance changes;
- unique idempotency keys scoped to tenant/user/operation, storing the committed response;
- duplicate-key handling as a normal conflict result, not a 500;
- deterministic lock order, retry policy for deadlocks/serialization failures, and invariant-focused concurrent tests.

## Automated checks added

Run:

```powershell
npm.cmd run security:logic
```

The script:

- inventories forms and browser persistence;
- fails if a Route Handler, Server Action, or database dependency appears without a fresh audit;
- runs five unit assertions for normalization, blank values, invalid syntax, duplicates, and valid input;
- verifies the four persisted create forms retain validation, storage-shape checks, and code bounds;
- sends 12 concurrent invalid POST probes plus PUT/PATCH/DELETE probes;
- verifies all mutation probes return 405 and server-rendered output is unchanged.

## Files changed for this audit

- `lib/client-record-validation.ts`
- `components/companies/company-create-form.tsx`
- `components/branches/branch-create-form.tsx`
- `components/departments/department-create-form.tsx`
- `components/factories/factory-create-form.tsx`
- `scripts/security-business-logic-audit.mjs`
- `package.json`
- `SECURITY_INPUT_BUSINESS_LOGIC_AUDIT.md`

## Verification results

| Check | Result |
|---|---|
| `npm.cmd run lint` | Passed |
| Identity validation unit assertions | 5 passed |
| Persisted create-flow source guards | 4 forms passed |
| Concurrent invalid POST probes | 12/12 returned 405 |
| PUT/PATCH/DELETE probes | 3/3 returned 405 |
| Server output mutation check | Unchanged SHA-256 |

## Production-readiness checklist

- [x] Client-side identity normalization and duplicate feedback for the four browser-persisted create forms
- [x] Invalid stored collection no longer silently overwritten by those create flows
- [x] Reproducible source and non-destructive HTTP regression check
- [ ] Authenticated server mutation layer
- [ ] Per-operation strict server schemas and unknown-field rejection
- [ ] Server-side RBAC, tenant isolation, ownership, and approval authority
- [ ] MySQL schema, constraints, migrations, and least-privilege connection
- [ ] Transactions, guarded state transitions, row locking, and idempotency
- [ ] Fixed-precision financial and quantity calculations
- [ ] Concurrent integration tests against an isolated test database
- [ ] Auditable committed outcomes instead of notification-only success messages

The unchecked items are release blockers for an ERP handling real inventory, procurement, approvals, payroll, payments, accounting, or customer data.
