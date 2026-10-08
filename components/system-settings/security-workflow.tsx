"use client";

import { useState } from "react";

const items = [
  { id: "two-factor", label: "Two-factor authentication", detail: "Require verification for admins", enabled: true },
  { id: "audit-retention", label: "Audit log retention", detail: "Keep activity for 7 years", enabled: true },
  { id: "approval-notifications", label: "Approval notifications", detail: "Email assigned approvers", enabled: true },
  { id: "session-timeout", label: "Session timeout", detail: "Sign out after 30 minutes", enabled: false },
];

export function SecurityWorkflow() {
  const [settings, setSettings] = useState(() => Object.fromEntries(items.map((item) => [item.id, item.enabled])) as Record<string, boolean>);

  return (
    <section className="system-settings-panel security-workflow-panel">
      <header>
        <h2>Security &amp; workflow</h2>
        <p>Control access and auditability</p>
      </header>
      <div className="security-toggle-list">
        {items.map((item) => {
          const enabled = settings[item.id];
          return (
            <div className="security-toggle-row" key={item.id}>
              <div><strong>{item.label}</strong><span>{item.detail}</span></div>
              <button
                type="button"
                className={`settings-switch ${enabled ? "is-on" : ""}`}
                role="switch"
                aria-checked={enabled}
                aria-label={item.label}
                onClick={() => setSettings((current) => ({ ...current, [item.id]: !current[item.id] }))}
              ><span /></button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
