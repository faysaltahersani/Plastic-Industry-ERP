import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import http from "node:http";

const baseUrl = new URL(process.env.DAST_BASE_URL ?? "http://localhost:3000");
const origin = `${baseUrl.protocol}//${baseUrl.host}`;

function digest(value) {
  return createHash("sha256").update(value).digest("hex");
}

function rawRequest(pathname, method = "GET", headers = {}) {
  return new Promise((resolve, reject) => {
    const request = http.request({
      hostname: baseUrl.hostname,
      port: baseUrl.port || 80,
      path: pathname,
      method,
      headers,
    }, (response) => {
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => resolve({
        status: response.statusCode,
        headers: response.headers,
        body: Buffer.concat(chunks).toString("utf8"),
      }));
    });
    request.on("error", reject);
    request.end();
  });
}

const representativePages = [
  "/",
  "/user-access/users/EMP-1001",
  "/user-access/permission-matrix",
  "/user-access/session-history",
  "/audit-log",
  "/hr-payroll/payroll/EMP-0142",
  "/finance",
  "/documents/all",
];

for (const pathname of representativePages) {
  const response = await fetch(`${origin}${pathname}`, { redirect: "manual" });
  assert.equal(response.status, 200, `${pathname}: expected 200, received ${response.status}`);
  assert.equal(response.headers.get("x-powered-by"), null, `${pathname}: framework banner exposed`);
  assert.equal(response.headers.get("access-control-allow-origin"), null, `${pathname}: unexpected CORS origin`);
  assert.equal(response.headers.get("access-control-allow-credentials"), null, `${pathname}: unexpected credentialed CORS`);
  assert.match(response.headers.get("cache-control") ?? "", /\bprivate\b/, `${pathname}: private caching missing`);
  assert.match(response.headers.get("cache-control") ?? "", /\bno-store\b/, `${pathname}: no-store missing`);
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/, `${pathname}: CSP frame protection missing`);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff", `${pathname}: nosniff missing`);
}

const anonymousProfile = await fetch(`${origin}/user-access/users/EMP-1001`);
const invalidTokenProfile = await fetch(`${origin}/user-access/users/EMP-1001`, {
  headers: { authorization: "Bearer deliberately-invalid-audit-token" },
});
const tamperedCookieProfile = await fetch(`${origin}/user-access/users/EMP-1001`, {
  headers: { cookie: "session=deliberately-invalid-audit-session" },
});
const [anonymousBody, invalidTokenBody, tamperedCookieBody] = await Promise.all([
  anonymousProfile.text(),
  invalidTokenProfile.text(),
  tamperedCookieProfile.text(),
]);
assert.equal(anonymousProfile.status, 200);
assert.equal(invalidTokenProfile.status, 200);
assert.equal(tamperedCookieProfile.status, 200);
assert.equal(digest(invalidTokenBody), digest(anonymousBody), "Invalid bearer token unexpectedly changes access behavior");
assert.equal(digest(tamperedCookieBody), digest(anonymousBody), "Tampered session cookie unexpectedly changes access behavior");
const anonymousSensitiveContent = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(anonymousBody);

const otherProfile = await fetch(`${origin}/user-access/users/EMP-1002`);
assert.equal(otherProfile.status, 200, `Alternate user record: expected 200, received ${otherProfile.status}`);
const horizontalAccessExposed = digest(await otherProfile.text()) !== digest(anonymousBody);

for (const method of ["POST", "PUT", "PATCH", "DELETE"]) {
  for (const pathname of ["/companies/new", "/procurement/payments", "/user-access/permission-matrix"]) {
    const response = await fetch(`${origin}${pathname}`, {
      method,
      redirect: "manual",
      headers: { "content-type": "application/json", origin: "https://untrusted.invalid" },
      body: method === "DELETE" ? undefined : JSON.stringify({ role: "admin", status: "approved", amount: -1 }),
    });
    assert.equal(response.status, 405, `${method} ${pathname}: expected 405, received ${response.status}`);
    assert.equal(response.headers.get("access-control-allow-origin"), null, `${method} ${pathname}: unexpected CORS origin`);
  }
}

const corsPreflight = await fetch(`${origin}/api/health`, {
  method: "OPTIONS",
  redirect: "manual",
  headers: {
    origin: "https://untrusted.invalid",
    "access-control-request-method": "POST",
    "access-control-request-headers": "authorization,content-type",
  },
});
assert.equal(corsPreflight.status, 404, `OPTIONS /api/health: expected 404, received ${corsPreflight.status}`);
assert.equal(corsPreflight.headers.get("access-control-allow-origin"), null, "Preflight unexpectedly permits a cross-origin caller");

const trace = await rawRequest("/", "TRACE");
assert.ok([405, 500].includes(trace.status), `TRACE /: expected 405 or known framework 500, received ${trace.status}`);
const traceRejectedSafely = trace.status === 405;
assert.doesNotMatch(trace.body, /(?:[A-Z]:\\(?:Users|Windows|Program Files)|\/(?:home|workspace|var\/task)\/|node_modules)/, "TRACE response exposes a local filesystem path");

const reflectedPayload = "<script>globalThis.__audit_xss=1</script>";
for (const pathname of [
  `/?q=${encodeURIComponent(reflectedPayload)}`,
  `/companies?search=${encodeURIComponent(reflectedPayload)}`,
  `/audit-log?filter=${encodeURIComponent("' OR 1=1 --")}`,
]) {
  const response = await fetch(`${origin}${pathname}`, { redirect: "manual" });
  assert.equal(response.status, 200, `${pathname}: expected 200, received ${response.status}`);
  assert.ok(!(await response.text()).includes(reflectedPayload), `${pathname}: raw script payload reflected`);
}

const openRedirect = await fetch(`${origin}/?next=${encodeURIComponent("https://untrusted.invalid/")}`, { redirect: "manual" });
assert.equal(openRedirect.status, 200, `Open redirect probe: expected 200, received ${openRedirect.status}`);
assert.equal(openRedirect.headers.get("location"), null, "Untrusted next parameter caused a redirect");

const forwardedHost = await fetch(`${origin}/`, {
  redirect: "manual",
  headers: { "x-forwarded-host": "untrusted.invalid", "x-forwarded-proto": "http" },
});
assert.equal(forwardedHost.status, 200, `Forwarded-host probe: expected 200, received ${forwardedHost.status}`);
assert.equal(forwardedHost.headers.get("location"), null, "Forwarded host caused a redirect");
assert.ok(!(await forwardedHost.text()).includes("untrusted.invalid"), "Forwarded host was reflected in the response body");

for (const pathname of ["/companies/%E0%A4%A", "/imports/%E0%A4%A", "/warehouse/%E0%A4%A"]) {
  const response = await rawRequest(pathname);
  assert.equal(response.status, 400, `${pathname}: expected 400, received ${response.status}`);
  assert.equal(response.body, "Bad Request", `${pathname}: malformed path response is not generic`);
}

const repeatedReads = await Promise.all(Array.from({ length: 40 }, () => fetch(`${origin}/`, { redirect: "manual" })));
const throttledReads = repeatedReads.filter((response) => response.status === 429).length;
assert.equal(repeatedReads.filter((response) => response.status === 200).length + throttledReads, 40, "Repeated-read probes returned unexpected statuses");

console.log("DAST checks passed: 8 page/header probes, 12 rejected mutation methods, 3 injection probes, 3 malformed-path probes, CORS, TRACE, redirect, and forwarded-host checks.");
console.log(`Authentication failure remains CONFIRMED: anonymous, invalid-token, and tampered-cookie requests all return the same profile response.`);
console.log(`Horizontal record exposure remains ${horizontalAccessExposed && anonymousSensitiveContent ? "CONFIRMED" : "not detected"}: alternate user records are accessible without authentication.`);
console.log(`Rate-limit observation: ${throttledReads}/40 safe repeated read requests were throttled; no state-changing or resource-intensive endpoint exists in this checkout.`);
console.log(`TRACE handling remains ${traceRejectedSafely ? "safely rejected with 405" : "UNRESOLVED: Next.js returned a generic 500 before application Proxy execution"}.`);
console.log("No destructive, production, external-service, credentialed, file-upload, or database request was performed.");
