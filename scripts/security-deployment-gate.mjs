const baseUrl = new URL(process.env.DEPLOYMENT_GATE_BASE_URL ?? "http://localhost:3000");
const requiredNode = { major: 24, minor: 22, patch: 1 };
const protectedPaths = [
  "/user-access/permission-matrix",
  "/user-access/session-history",
  "/audit-log",
  "/hr-payroll/payroll/EMP-0142",
  "/finance",
  "/documents/all",
];

const failures = [];

function versionAtLeast(actual, required) {
  const [major, minor, patch] = actual.replace(/^v/, "").split(".").map(Number);
  if (major !== required.major) return false;
  if (minor !== required.minor) return minor > required.minor;
  return patch >= required.patch;
}

if (!versionAtLeast(process.version, requiredNode)) {
  failures.push(
    `Node ${process.version} does not satisfy the security baseline >=${requiredNode.major}.${requiredNode.minor}.${requiredNode.patch} <25`,
  );
}

for (const pathname of protectedPaths) {
  const response = await fetch(new URL(pathname, baseUrl), { redirect: "manual" });
  const location = response.headers.get("location") ?? "";
  const rejected = response.status === 401 || response.status === 403;
  const redirectedToAuth = response.status >= 300
    && response.status < 400
    && /(?:login|sign-in|auth)/i.test(location);

  if (!rejected && !redirectedToAuth) {
    failures.push(`${pathname} is anonymously accessible with HTTP ${response.status}`);
  }
}

if (failures.length > 0) {
  console.error("PRODUCTION DEPLOYMENT GATE: NO-GO");
  for (const failure of failures) console.error(`- ${failure}`);
  console.error("Deployment remains blocked until every gate failure is remediated and verified.");
  process.exitCode = 1;
} else {
  console.log(`Production deployment gate passed for ${baseUrl.origin}.`);
}
