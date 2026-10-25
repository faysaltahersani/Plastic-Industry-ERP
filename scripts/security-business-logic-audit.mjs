import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  normalizeRecordCode,
  validateLocalRecordIdentity,
} from "../lib/client-record-validation.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const baseUrl = (process.env.BUSINESS_LOGIC_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const sourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx"]);
const ignoredDirectories = new Set([".git", ".next", "node_modules", "output"]);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (sourceExtensions.has(path.extname(entry.name))) files.push(fullPath);
  }
  return files;
}

const sourceFiles = await walk(root);
const sources = await Promise.all(sourceFiles.map(async (file) => [file, await readFile(file, "utf8")]));
const relative = (file) => path.relative(root, file).replaceAll("\\", "/");
const matches = (pattern) => sources.filter(([, source]) => pattern.test(source)).map(([file]) => relative(file));

const formFiles = matches(/<form\b|\bonSubmit=/);
const storageFiles = matches(/localStorage\.(?:getItem|setItem|removeItem)/);
const routeHandlers = sourceFiles.filter((file) => /(?:^|[\\/])route\.(?:ts|js)$/.test(file)).map(relative);
const serverActions = matches(/^\s*["']use server["']/m);

const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const dependencyNames = Object.keys({ ...packageJson.dependencies, ...packageJson.devDependencies });
const databaseDependencies = dependencyNames.filter((name) => /^(?:mysql2?|prisma|@prisma\/client|drizzle-orm|sequelize|typeorm|knex|mongoose)$/.test(name));

assert.ok(formFiles.length > 0, "Expected the UI form inventory to be non-empty");
assert.ok(storageFiles.length > 0, "Expected the browser-persistence inventory to be non-empty");
assert.deepEqual(routeHandlers, [], "A Route Handler was added and requires a fresh server-side validation audit");
assert.deepEqual(serverActions, [], "A Server Action was added and requires a fresh server-side validation audit");
assert.deepEqual(databaseDependencies, [], "A database dependency was added and requires transaction/constraint testing");

assert.equal(normalizeRecordCode(" dpi-009 "), "DPI-009");
assert.match(validateLocalRecordIdentity("Company", "   ", "DPI-009", []) ?? "", /cannot be blank/);
assert.match(validateLocalRecordIdentity("Company", "Acme", "bad code!", []) ?? "", /letters, numbers/);
assert.match(validateLocalRecordIdentity("Company", "Acme", "dpi-001", [{ code: "DPI-001" }]) ?? "", /already exists/);
assert.equal(validateLocalRecordIdentity("Company", " Acme ", " ac-1 ", []), null);

const protectedForms = [
  "components/companies/company-create-form.tsx",
  "components/branches/branch-create-form.tsx",
  "components/departments/department-create-form.tsx",
  "components/factories/factory-create-form.tsx",
];
for (const file of protectedForms) {
  const source = await readFile(path.join(root, file), "utf8");
  assert.match(source, /validateLocalRecordIdentity\(/, `${file}: duplicate/identity validation is missing`);
  assert.match(source, /Array\.isArray\(stored\)/, `${file}: stored record shape check is missing`);
  assert.match(source, /maxLength=\{32\}/, `${file}: code length constraint is missing`);
}

const before = await fetch(`${baseUrl}/companies`, { redirect: "manual" });
assert.equal(before.status, 200, `GET /companies: expected 200, received ${before.status}`);
const beforeBody = await before.text();

const hostileBody = JSON.stringify({
  companyCode: "DPI-001",
  quantity: -1,
  amount: "NaN",
  status: "Approved",
  role: "Super Admin",
  __proto__: { isAdmin: true },
});
const mutationProbes = await Promise.all(
  Array.from({ length: 12 }, () => fetch(`${baseUrl}/companies/new`, {
    method: "POST",
    redirect: "manual",
    headers: { "content-type": "application/json", "idempotency-key": "audit-duplicate-request" },
    body: hostileBody,
  })),
);
for (const response of mutationProbes) {
  assert.equal(response.status, 405, `POST /companies/new: expected 405, received ${response.status}`);
}

for (const method of ["PUT", "PATCH", "DELETE"]) {
  const response = await fetch(`${baseUrl}/companies/new`, { method, redirect: "manual" });
  assert.equal(response.status, 405, `${method} /companies/new: expected 405, received ${response.status}`);
}

const after = await fetch(`${baseUrl}/companies`, { redirect: "manual" });
assert.equal(after.status, 200, `GET /companies after probes: expected 200, received ${after.status}`);
const afterBody = await after.text();
assert.equal(
  createHash("sha256").update(afterBody).digest("hex"),
  createHash("sha256").update(beforeBody).digest("hex"),
  "Concurrent HTTP probes changed the server-rendered company page",
);

console.log(`Business-logic audit passed: ${formFiles.length} form files and ${storageFiles.length} localStorage files inventoried.`);
console.log("Validated local record identity rules with 5 unit assertions across 4 persisted create forms.");
console.log("Verified 12 concurrent invalid POSTs plus PUT/PATCH/DELETE are rejected with 405 and do not change server output.");
console.log("Server mutation, database transaction, idempotency, and row-lock tests remain unavailable because no backend or database layer exists.");
