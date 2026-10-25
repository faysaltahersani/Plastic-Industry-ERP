import assert from "node:assert/strict";

const baseUrl = (process.env.API_SECURITY_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const requiredHeaders = {
  "content-security-policy": [
    "default-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ],
  "strict-transport-security": ["max-age=31536000"],
  "x-content-type-options": ["nosniff"],
  "x-frame-options": ["DENY"],
  "referrer-policy": ["strict-origin-when-cross-origin"],
  "permissions-policy": ["camera=()", "microphone=()", "geolocation=()"],
  "x-permitted-cross-domain-policies": ["none"],
};

function verifyHeaders(response, path) {
  for (const [name, expectedFragments] of Object.entries(requiredHeaders)) {
    const value = response.headers.get(name);
    assert.ok(value, `${path}: missing ${name}`);
    for (const fragment of expectedFragments) {
      assert.ok(value.includes(fragment), `${path}: ${name} is missing ${fragment}`);
    }
  }

  const csp = response.headers.get("content-security-policy") ?? "";
  assert.ok(!csp.includes("'unsafe-eval'"), `${path}: production CSP must not allow unsafe-eval`);
  assert.equal(response.headers.get("access-control-allow-origin"), null, `${path}: unexpected CORS origin`);
  assert.equal(response.headers.get("access-control-allow-credentials"), null, `${path}: unexpected credentialed CORS`);
  assert.equal(response.headers.get("x-powered-by"), null, `${path}: framework banner exposed`);
}

for (const path of ["/", "/user-access"]) {
  const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
  assert.equal(response.status, 200, `${path}: expected HTTP 200, received ${response.status}`);
  verifyHeaders(response, path);
}

for (const method of ["GET", "OPTIONS"]) {
  const response = await fetch(`${baseUrl}/api/health`, { method, redirect: "manual" });
  assert.equal(response.status, 404, `${method} /api/health: expected HTTP 404, received ${response.status}`);
  assert.equal(response.headers.get("access-control-allow-origin"), null, `${method} /api/health: unexpected CORS origin`);
  assert.equal(response.headers.get("access-control-allow-credentials"), null, `${method} /api/health: unexpected credentialed CORS`);
}

console.log("API security checks passed: security headers on 2 page responses and 2 nonexistent API probes verified.");
