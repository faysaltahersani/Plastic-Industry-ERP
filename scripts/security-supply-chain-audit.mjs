import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const manifest = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
const lock = JSON.parse(readFileSync(path.join(root, "package-lock.json"), "utf8"));
const rootLock = lock.packages?.[""];

assert.equal(lock.lockfileVersion, 3, "package-lock.json must use lockfileVersion 3");
assert.ok(rootLock, "package-lock.json is missing the root package entry");
assert.equal(rootLock.name, manifest.name, "manifest and lockfile package names differ");
assert.equal(rootLock.version, manifest.version, "manifest and lockfile package versions differ");
assert.deepEqual(rootLock.dependencies ?? {}, manifest.dependencies ?? {}, "production dependencies differ between manifest and lockfile");
assert.deepEqual(rootLock.devDependencies ?? {}, manifest.devDependencies ?? {}, "development dependencies differ between manifest and lockfile");
assert.deepEqual(rootLock.engines ?? {}, manifest.engines ?? {}, "Node engine policy differs between manifest and lockfile");
assert.equal(manifest.engines?.node, ">=24.22.1 <25", "patched Node 24 runtime range is not enforced");

const packageEntries = Object.entries(lock.packages ?? {}).filter(([packagePath]) => packagePath);
for (const [packagePath, metadata] of packageEntries) {
  if (metadata.resolved) {
    assert.ok(metadata.resolved.startsWith("https://registry.npmjs.org/"), `${packagePath} uses a non-approved package source`);
    assert.ok(metadata.integrity, `${packagePath} is missing a lockfile integrity hash`);
  }
  assert.ok(!metadata.hasInstallScript, `${packagePath} declares an install lifecycle script`);
}

const versionsByName = new Map();
for (const [packagePath, metadata] of packageEntries) {
  if (!metadata.version) continue;
  const name = packagePath.split("node_modules/").at(-1);
  const versions = versionsByName.get(name) ?? new Set();
  versions.add(metadata.version);
  versionsByName.set(name, versions);
}
const duplicateVersions = [...versionsByName.entries()].filter(([, versions]) => versions.size > 1);
assert.equal(duplicateVersions.length, 0, `duplicate package versions found: ${duplicateVersions.map(([name]) => name).join(", ")}`);

const gitignore = readFileSync(path.join(root, ".gitignore"), "utf8");
for (const rule of ["/node_modules", "/.next", ".env*", "*.log", "/output/", "/.tmp-production-qa/"]) {
  assert.ok(gitignore.includes(rule), `.gitignore is missing ${rule}`);
}

const sourceExtensions = new Set([".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx", ".json", ".yml", ".yaml"]);
const secretPatterns = [
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["AWS access key", /AKIA[0-9A-Z]{16}/],
  ["GitHub token", /gh[pousr]_[A-Za-z0-9]{30,}/],
  ["Slack token", /xox[baprs]-[A-Za-z0-9-]{20,}/],
  ["credentialed MySQL URL", /mysql:\/\/[^\s:@]+:[^\s@]+@[^\s/]+/i],
  ["assigned secret", /(?:password|passwd|api[_-]?key|access[_-]?token|refresh[_-]?token|client[_-]?secret|jwt[_-]?secret)\s*[:=]\s*["'][^"']{8,}["']/i],
];

let sourceFileCount = 0;
function scanDirectory(directory) {
  if (!existsSync(directory)) return;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      scanDirectory(absolute);
      continue;
    }
    if (!sourceExtensions.has(path.extname(entry.name))) continue;
    sourceFileCount += 1;
    const source = readFileSync(absolute, "utf8");
    for (const [label, pattern] of secretPatterns) {
      assert.ok(!pattern.test(source), `${path.relative(root, absolute)} contains a possible ${label}`);
    }
  }
}

for (const directory of ["app", "components", "lib"]) scanDirectory(path.join(root, directory));
for (const file of ["next.config.ts", "proxy.ts", "package.json", "package-lock.json"]) {
  const absolute = path.join(root, file);
  if (!existsSync(absolute)) continue;
  sourceFileCount += 1;
  const source = readFileSync(absolute, "utf8");
  for (const [label, pattern] of secretPatterns) {
    assert.ok(!pattern.test(source), `${file} contains a possible ${label}`);
  }
}

let browserBundleCount = 0;
const staticBuildDirectory = path.join(root, ".next", "static");
function scanBrowserBundles(directory) {
  if (!existsSync(directory)) return;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      scanBrowserBundles(absolute);
      continue;
    }
    if (![".js", ".json"].includes(path.extname(entry.name))) continue;
    browserBundleCount += 1;
    const source = readFileSync(absolute, "utf8");
    for (const [label, pattern] of secretPatterns) {
      assert.ok(!pattern.test(source), `${path.relative(root, absolute)} contains a possible ${label}`);
    }
  }
}
scanBrowserBundles(staticBuildDirectory);

console.log(`Supply-chain checks passed: ${packageEntries.length} locked packages, ${sourceFileCount} source/config files, and ${browserBundleCount} browser artifacts verified.`);
