import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";

const root = process.cwd();
const baseUrl = new URL(process.env.INJECTION_SECURITY_BASE_URL ?? "http://localhost:3000");
const sourceExtensions = new Set([".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx"]);

async function sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await sourceFiles(absolute));
    else if (sourceExtensions.has(path.extname(entry.name))) files.push(absolute);
  }
  return files;
}

const applicationFiles = [
  ...await sourceFiles(path.join(root, "app")),
  ...await sourceFiles(path.join(root, "components")),
];

const prohibitedSourcePatterns = [
  ["unsafe HTML DOM sink", /dangerouslySetInnerHTML|\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|document\.write|createContextualFragment|\bsrcdoc\b/],
  ["runtime code execution", /\beval\s*\(|new\s+Function\s*\(|node:child_process|from\s+["']child_process["']|require\s*\(\s*["']child_process["']/],
  ["server URL request", /\bfetch\s*\(|\baxios\b|XMLHttpRequest|node:https|node:http|from\s+["']undici["']/],
  ["server filesystem operation", /node:fs|from\s+["']fs["']|require\s*\(\s*["']fs["']|createReadStream\s*\(|createWriteStream\s*\(/],
  ["database execution", /from\s+["']mysql|require\s*\(\s*["']mysql|from\s+["']sequelize|from\s+["']@prisma|\$queryRaw|\$executeRaw/],
];

for (const file of applicationFiles) {
  const source = await readFile(file, "utf8");
  for (const [label, pattern] of prohibitedSourcePatterns) {
    assert.ok(!pattern.test(source), `${path.relative(root, file)} contains ${label}`);
  }
}

const uploadSource = await readFile(path.join(root, "components", "product-master", "product-master-screen.tsx"), "utf8");
assert.match(uploadSource, /<input type="file" accept="\.xlsx,\.csv"/, "expected prototype file picker was not found");
assert.ok(!/FileReader|FormData|arrayBuffer\s*\(|\.text\s*\(|\.stream\s*\(/.test(uploadSource), "prototype file picker unexpectedly processes file content");

function request(requestPath) {
  return new Promise((resolve, reject) => {
    const request = http.request({
      protocol: baseUrl.protocol,
      hostname: baseUrl.hostname,
      port: baseUrl.port,
      method: "GET",
      path: requestPath,
      headers: { Host: baseUrl.host },
    }, (response) => {
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => resolve({
        status: response.statusCode ?? 0,
        headers: response.headers,
        body: Buffer.concat(chunks).toString("utf8"),
      }));
    });
    request.on("error", reject);
    request.end();
  });
}

for (const requestPath of [
  "/?q=%3Csvg%20data-security-probe%3D%22xss%22%3E",
  "/imports/requests/%3Csvg%20data-security-probe%3D%22xss%22%3E",
]) {
  const response = await request(requestPath);
  assert.equal(response.status, 200, `${requestPath}: expected HTTP 200`);
  assert.ok(!response.body.includes('<svg data-security-probe="xss">'), `${requestPath}: probe rendered as raw markup`);
}

const ssrfProbe = await request("/?url=http%3A%2F%2F127.0.0.1%3A3000%2Fdefinitely-not-a-real-route");
assert.equal(ssrfProbe.status, 200, "URL-shaped query changed the root response status");

for (const requestPath of [
  "/.env",
  "/package.json",
  "/..%2fpackage.json",
  "/%2e%2e/package.json",
  "/%252e%252e%252fpackage.json",
  "/..%5cpackage.json",
  "/imports/requests/%2e%2e/%2e%2e/package.json",
]) {
  const response = await request(requestPath);
  assert.equal(response.status, 404, `${requestPath}: expected HTTP 404`);
  assert.ok(!response.body.includes("plasticpro-organization-dashboard"), `${requestPath}: package metadata disclosed`);
  assert.ok(!/DATABASE_URL=|BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/.test(response.body), `${requestPath}: sensitive file content disclosed`);
}

const headerProbe = await request("/?q=probe%0d%0aX-Security-Probe%3Ayes");
assert.equal(headerProbe.headers["x-security-probe"], undefined, "CRLF input injected a response header");

for (const requestPath of [
  "/imports/requests/%E0%A4%A",
  "/machines/breakdowns/%E0%A4%A",
  "/molds/%E0%A4%A",
  "/planning/requirements/%E0%A4%A",
  "/production/orders/%E0%A4%A",
  "/warehouse/%E0%A4%A",
]) {
  const response = await request(requestPath);
  assert.equal(response.status, 400, `${requestPath}: malformed encoding was not rejected with HTTP 400`);
  assert.equal(response.headers["cache-control"], "no-store", `${requestPath}: rejection response must not be cached`);
  assert.ok(!/node_modules|\.tsx?:\d+|Call Stack/i.test(response.body), `${requestPath}: internal stack details disclosed`);
}

console.log(`Injection security checks passed: ${applicationFiles.length} source files and 17 local HTTP probes verified.`);
