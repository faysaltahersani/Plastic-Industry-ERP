# MySQL and SQL Injection Security Audit

Audit date: 2026-10-25  
Scope: `D:\Plastic Industry ERP\Web`  
Safety: Read-only source inspection and non-destructive local HTTP probes only. No production connection, credential use, SQL execution, schema change, or data mutation was performed.

## Executive summary

No executable SQL, MySQL driver, ORM, database connection, schema, migration, API route, controller, repository, or server-side data service exists in this checkout. The repository is a Next.js/React interface prototype that renders static data and stores a limited set of organization-form drafts in browser `localStorage`.

Accordingly, the audit found **no confirmed SQL injection vulnerability in the supplied code**, because there is no SQL execution sink. It also cannot verify the stated MySQL environment, database permissions, TLS, version, schema constraints, indexes, backups, transactions, tenant isolation, or database-backed authorization. Those controls are absent from the supplied repository rather than passing the audit.

The application must not be considered database-production-ready until the actual Node.js/MySQL backend, schema, migrations, and a non-production test database are provided and audited.

## Repository and database inventory

### Files and components inspected

- `package.json` and `package-lock.json`
- `.gitignore`, `README.md`, and `next.config.ts`
- All source files under `app`, `components`, and `scripts`
- Query/path input handling in `app/imports/[[...slug]]/page.tsx` (`ImportsPage`)
- Query input handling in `app/procurement/rfqs/new/page.tsx` (`Page`)
- Browser persistence in company, branch, department, and factory form components
- Tracked file names and database/credential patterns across all 56 Git commits

### Database objects found

None. No database, table, view, stored procedure, function, trigger, event, index, foreign key, user, role, grant, or migration definition is present.

### Server/database implementation found

None of the following were present:

- `.sql` files, Prisma schemas, or migration directories
- MySQL/MariaDB drivers or ORM/query-builder packages
- `route.ts` API handlers, server controllers, repositories, or database services
- Database environment files or connection configuration
- `SELECT`, `INSERT`, `UPDATE`, `DELETE`, stored-procedure calls, or raw-query execution
- A local MySQL/MariaDB service, listener on ports 3306/33060, or MySQL command-line client

The `.gitignore` correctly excludes `.env*` while allowing a future `.env.example`. No environment file is currently present.

## Confirmed SQL injection findings

No confirmed SQL injection vulnerability was found in the supplied repository.

Search hits containing words such as “update” or “current” were static UI copy, not SQL. The two components accepting URL query parameters only select mock screen data; they do not pass input to a database, shell, or raw query API.

This result means “no SQL surface supplied,” not “the claimed MySQL application is secure.”

## Unresolved risks and production blockers

### DB-ARCH-001 — Actual MySQL backend is missing from the audit scope

- Severity: High production-readiness gap
- Affected component: The claimed Node.js/MySQL backend and database environment, which are not present in this checkout.
- Evidence: No database package, connection file, schema, migration, API route, SQL statement, or database service was found.
- Attack scenario: An unaudited backend may contain raw string-concatenated SQL, excessive database privileges, public database exposure, insecure TLS, or tenant/authorization failures that cannot be seen from this frontend repository.
- Impact: Unknown SQL injection, unauthorized data access, data corruption, credential exposure, or database compromise may remain in the real backend.
- Recommended fix: Provide the backend repository, schema/migrations, sanitized configuration, and a non-production test database. Inventory every query and retest through the real endpoints.
- Status: Unresolved; not testable with the supplied files.

### DB-AUTHZ-001 — No server-side authorization boundary exists before future database operations

- Severity: High
- Affected files: `app/layout.tsx`, `components/layout/app-shell.tsx`, and all future database endpoints.
- Evidence: The related authentication audit confirmed that representative administration and business routes are anonymously accessible and no authentication/authorization middleware exists.
- Attack scenario: Adding database-backed CRUD endpoints without a deny-by-default authorization layer would allow horizontal or vertical access-control failures even if queries are parameterized.
- Impact: Unauthorized reading or modification of ERP, financial, inventory, personnel, or tenant data.
- Recommended fix: Authenticate server-side, derive actor and tenant scope from trusted session state, authorize every query/mutation, and never trust client-provided user IDs, roles, company IDs, or ownership fields.
- Status: Unresolved; backend architecture is absent.

### DATA-LOCAL-001 — Business form records are persisted in browser localStorage

- Severity: Medium if used with real operational data; Low in the current prototype
- Affected files/functions: `components/companies/company-create-form.tsx`, `components/companies/company-edit-form.tsx`, `components/branches/branch-create-form.tsx`, `components/departments/department-create-form.tsx`, `components/factories/factory-create-form.tsx` and their related directory/detail components.
- Evidence: Form drafts and created/edited records are serialized into `window.localStorage`.
- Attack scenario: Any script executing in the same origin, browser extension, shared workstation user, or person with local browser access can read or alter these records. Client-side edits have no database integrity or authorization boundary.
- Impact: Confidentiality and integrity loss if real business data is entered.
- Recommended fix: Treat local storage as prototype-only. Store real records through authenticated, authorized server endpoints; minimize client-cached fields and never store credentials, tokens, passwords, or sensitive financial/personnel data there.
- Status: Unresolved pending backend implementation.

### DB-CONFIG-001 — Database hardening controls cannot be verified

- Severity: Medium production-readiness gap
- Affected objects: MySQL server, application account, migration account, network controls, backups, and monitoring—not supplied.
- Evidence: No MySQL service/client/listener was present locally, and no configuration or grant output was provided.
- Controls not tested: MySQL version, patch level, bind address, public exposure, TLS, `require_secure_transport`, account host restrictions, root usage, grants, password policy, connection pool limits, query timeouts, logging/redaction, backup encryption, restore tests, and retention/deletion rules.
- Recommended fix: Review these controls against a staging database using sanitized evidence and least-privileged audit access.
- Status: Not tested.

## Credential and Git-history review

- Current tracked source contains no database URL, MySQL connection string, database password variable, connection constructor, or hardcoded database credential pattern.
- No `.env`, SQL, schema, migration, compose, or database configuration file appeared in the tracked file-name history.
- File-name-only/content-pattern scanning across 56 commits found no `mysql://`, `mariadb://`, `DATABASE_URL`, `DB_PASSWORD`, `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD`, `createPool`, or `createConnection` occurrence.
- Git remotes do not embed credentials.

This targeted scan reduces risk but is not a substitute for an organization-approved secret scanner with entropy detection and provider-specific rules.

## Controlled injection probes

The only relevant URL inputs were tested locally with harmless encoded strings resembling boolean and union SQL-injection payloads:

| Input surface | Result |
| --- | --- |
| `/procurement/rfqs/new?requisition=...` | HTTP 200; no SQL/database error leakage |
| `/imports/proforma-invoices?detail=...` | HTTP 200; no SQL/database error leakage |
| `/imports/requests/[encoded input]` | HTTP 200; no SQL/database error leakage |

These probes exercised only mock UI lookup paths. They did not reach or test a database.

## Code fixes implemented

No database code fix was appropriate because no database layer or SQL query exists. Creating a new database architecture would violate the requirement to preserve the existing architecture and would not be an evidence-based vulnerability fix.

Existing protective conditions retained:

- `.env*` files remain excluded from Git.
- The previously added `npm run security:audit` command reports zero known production dependency vulnerabilities.
- No credential or production-data file was created.

## Secure implementation requirements for the future backend

1. Use a maintained MySQL driver or ORM and parameterized values for every data value. With `mysql2`, prefer `execute(sql, parameters)` and disable multiple statements.
2. Never parameterize SQL identifiers by concatenating untrusted text. Map requested sort columns, directions, table names, report fields, and aggregation names through explicit server-side allowlists.
3. Apply bounded pagination and maximum export/report sizes. Reject negative, extremely large, or non-numeric limits and offsets.
4. Authenticate and authorize before every database operation. Derive actor, tenant/company, and data scope from trusted session state.
5. Use separate accounts for application runtime, migrations, reporting, backups, and administration. The runtime account must not be `root` and should not receive `FILE`, `PROCESS`, `SUPER`, account-management, grant, or schema-administration privileges.
6. Restrict account hosts and database network access to private application infrastructure. Do not expose MySQL directly to the public internet.
7. Require TLS where traffic crosses a trust boundary and verify the server certificate. Keep credentials in environment/secret management, not source or frontend variables.
8. Configure a bounded connection pool, connect/acquire/query timeouts, retry limits, and backpressure. Avoid retrying non-idempotent transactions blindly.
9. Use explicit transactions for multi-step inventory, balance, approval, and permission changes. Roll back on failure and use suitable locking/isolation for race-sensitive operations.
10. Enforce schema invariants with foreign keys, unique constraints, checks where supported, non-null constraints, and indexes based on actual query plans.
11. Return generic errors to clients. Log structured server-side diagnostics without SQL credentials, passwords, tokens, complete sensitive records, or unnecessary parameter values.
12. Encrypt backups, restrict backup access separately, define retention/deletion schedules, and perform documented restore tests.

## Tests and actual results

| Check | Result |
| --- | --- |
| Full source SQL/ORM/driver search | No executable database code found |
| API/controller/repository inventory | None found |
| Environment/connection file inventory | None found |
| Tracked Git history credential-pattern scan | No targeted database credential pattern found across 56 commits |
| Safe malicious-input HTTP probes | HTTP 200; no SQL/database error leakage; no DB sink exists |
| Local MySQL service/ports/client | None present; database tests unavailable |
| Production dependency audit | Passed; zero known vulnerabilities |
| Permission/GRANT inspection | Not tested; no database connection or sanitized grant output |
| TLS/version/configuration inspection | Not tested; no database environment supplied |
| Schema constraints/index review | Not tested; no schema or migrations supplied |
| Transaction/race-condition testing | Not tested; no database-backed operations supplied |
| Backup/restore review | Not tested; no procedures or environment supplied |

No destructive payload, mass update/delete, stored-procedure invocation, or production test was executed.

## Production-readiness checklist

### Query safety

- [ ] Every real query and stored procedure has been inventoried.
- [ ] All data values use prepared statements/parameter binding.
- [ ] Dynamic identifiers use explicit allowlists.
- [ ] Raw SQL APIs are prohibited or centrally reviewed.
- [ ] Search, sort, filters, pagination, reports, and bulk operations have negative security tests.

### Access control and tenancy

- [ ] Every database endpoint authenticates and authorizes server-side.
- [ ] Tenant/company scope comes from trusted session state.
- [ ] IDOR, horizontal escalation, and vertical escalation tests pass.
- [ ] Administrative and bulk operations use explicit privileged policies.

### Database configuration

- [ ] Supported MySQL version and patch level are documented.
- [ ] MySQL is private-network-only and restricted by host/firewall rules.
- [ ] TLS and certificate validation are configured as required.
- [ ] Runtime account is non-root and least privileged.
- [ ] Migration, runtime, reporting, and backup privileges are separated.
- [ ] `FILE`, `PROCESS`, `SUPER`, grant, and account-management privileges are absent from runtime access.

### Reliability and sensitive data

- [ ] Pool limits, acquisition/connect/query timeouts, and retry policy are bounded.
- [ ] Critical multi-step writes use verified transaction and rollback behavior.
- [ ] Constraints, foreign keys, unique indexes, and performance indexes are reviewed.
- [ ] API responses and logs do not expose SQL details or sensitive fields.
- [ ] Backups are encrypted, access-controlled, retained appropriately, and restore-tested.
- [ ] Data retention and deletion requirements are implemented and tested.

## Inputs required to complete the audit

Provide the actual backend repository or directory, schema and migrations, sanitized configuration template, MySQL version, sanitized `SHOW GRANTS` output for runtime/migration accounts, network/TLS architecture, backup procedure, and access to an isolated test database with disposable test accounts. Do not send passwords, private keys, live tokens, or production connection strings.
