"use client";

import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { auditEvents, downloadAuditEvents } from "./audit-log-data";
import { AuditLogInsights } from "./audit-log-insights";
import { AuditLogSummary } from "./audit-log-summary";
import { AuditLogTable } from "./audit-log-table";

export function AuditLogMain({ notify }: { notify: Notify }) {
  const exportLog = () => {
    downloadAuditEvents(auditEvents);
    notify("Audit log exported");
  };

  return (
    <main className="main-content audit-log-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading"><p className="breadcrumb">System / Audit log</p><h1>Audit log</h1><p>Trace user activity and important organization changes.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><button type="button" className="secondary-button audit-heading-export-button" onClick={exportLog}><Icon name="download" size={17} />Export log</button></div>
      </div>
      <AuditLogSummary />
      <AuditLogTable notify={notify} />
      <AuditLogInsights />
    </main>
  );
}
