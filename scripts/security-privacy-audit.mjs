import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { createCsv, escapeCsvCell } from "../lib/security/csv.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const baseUrl = (process.env.PRIVACY_AUDIT_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const sourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx"]);
const ignoredDirectories = new Set([".git", ".next", "node_modules", "output"]);

async function walk(directory, allFiles = false) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath, allFiles));
    else if (allFiles || sourceExtensions.has(path.extname(entry.name))) files.push(fullPath);
  }
  return files;
}

const sourceRoots = ["app", "components", "lib"].map((directory) => path.join(root, directory));
const sourceFiles = (await Promise.all(sourceRoots.map(walk))).flat();
const sources = await Promise.all(sourceFiles.map(async (file) => [file, await readFile(file, "utf8")]));
const allSource = sources.map(([, source]) => source).join("\n");

assert.equal(sources.filter(([, source]) => /\bconsole\.(?:log|info|warn|error|debug|trace)\b/.test(source)).length, 0, "Application source contains direct console logging");
assert.doesNotMatch(allSource, /(?:token|password|session|secret|api[_-]?key)=[^&"'\s]+/i, "Sensitive value appears embedded in a URL query string");
assert.doesNotMatch(allSource, /NEXT_PUBLIC_[A-Z0-9_]*(?:SECRET|TOKEN|PASSWORD|PRIVATE|CREDENTIAL|API_KEY)/, "Secret-like public environment variable name found");

assert.equal(escapeCsvCell("=2+2"), '"\'=2+2"');
assert.equal(escapeCsvCell("  +SUM(A1:A2)"), '"\'  +SUM(A1:A2)"');
assert.equal(escapeCsvCell("@command"), '"\'@command"');
assert.equal(escapeCsvCell("-10"), '"\'-10"');
assert.equal(escapeCsvCell("ordinary"), '"ordinary"');
assert.equal(createCsv([["name", "value"], ["sample", "=1+1"]]), '"name","value"\r\n"sample","\'=1+1"');

const exporters = [
  "components/audit-log/audit-log-data.ts",
  "components/companies/companies-table.tsx",
  "components/branches/branches-table.tsx",
  "components/departments/departments-table.tsx",
  "components/designations/designations-table.tsx",
  "components/factories/factories-table.tsx",
  "components/reference-module/reference-ui.tsx",
  "components/scrap-recycling/scrap-shared.tsx",
];
for (const relativePath of exporters) {
  const source = await readFile(path.join(root, relativePath), "utf8");
  assert.match(source, /createCsv\(/, `${relativePath}: shared CSV protection is missing`);
}

for (const relativePath of ["app/error.tsx", "app/global-error.tsx"]) {
  const source = await readFile(path.join(root, relativePath), "utf8");
  assert.doesNotMatch(source, /error\.(?:message|stack|digest)|console\./, `${relativePath}: diagnostic detail could be disclosed`);
  assert.match(source, /No internal diagnostic details are displayed/, `${relativePath}: generic error copy is missing`);
}

const publicFiles = await walk(path.join(root, "public"), true);
assert.equal(publicFiles.filter((file) => /\.(?:sql|bak|dump|zip|csv|xlsx?|docx?|pdf|map)$/i.test(file)).length, 0, "Sensitive document, dump, archive, or source map exists under public/");

const staticFiles = await walk(path.join(root, ".next", "static"), true);
assert.equal(staticFiles.filter((file) => file.endsWith(".map")).length, 0, "Production browser source maps are publicly emitted");

for (const route of ["/audit-log", "/user-access/session-history", "/hr-payroll/payroll/EMP-0142", "/documents/all"]) {
  const response = await fetch(`${baseUrl}${route}`, { redirect: "manual" });
  assert.equal(response.status, 200, `${route}: expected 200, received ${response.status}`);
  const cacheControl = response.headers.get("cache-control") ?? "";
  assert.match(cacheControl, /\bprivate\b/, `${route}: private cache directive is missing`);
  assert.match(cacheControl, /\bno-store\b/, `${route}: no-store cache directive is missing`);
  assert.equal(response.headers.get("strict-transport-security"), "max-age=31536000", `${route}: HSTS header is missing`);
}

const notFound = await fetch(`${baseUrl}/privacy-audit-not-found`, { redirect: "manual" });
assert.equal(notFound.status, 404, `Unknown route: expected 404, received ${notFound.status}`);
const notFoundBody = await notFound.text();
assert.doesNotMatch(notFoundBody, /(?:[A-Z]:\\(?:Users|Windows|Program Files)|\/(?:home|workspace|var\/task)\/|node_modules)/, "404 response exposes a local filesystem path");
assert.doesNotMatch(notFoundBody, /Error:\s[^<]{1,500}\bat\s+[^<]{1,500}/i, "404 response exposes a stack trace");

const malformed = await fetch(`${baseUrl}/companies/%E0%A4%A`, { redirect: "manual" });
assert.equal(malformed.status, 400, `Malformed path: expected 400, received ${malformed.status}`);
assert.equal(await malformed.text(), "Bad Request", "Malformed path response should remain generic");

const anonymousProfile = await fetch(`${baseUrl}/user-access/users/EMP-1001`, { redirect: "manual" });
const anonymousProfileBody = await anonymousProfile.text();
const anonymousSensitiveContent = anonymousProfile.status === 200 && /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(anonymousProfileBody);

console.log(`Privacy checks passed: ${sourceFiles.length} source files, ${exporters.length} CSV exporters, and 4 sensitive page cache policies verified.`);
console.log("CSV formula neutralization passed 6 unit assertions; generic 400/404 disclosure checks passed.");
console.log(`Anonymous profile data exposure remains ${anonymousSensitiveContent ? "CONFIRMED and unresolved" : "not detected"}; authentication is absent from this checkout.`);
console.log("At-rest encryption, MySQL TLS, backup encryption, log access/retention, and restoration controls remain unverified because their infrastructure is absent.");
