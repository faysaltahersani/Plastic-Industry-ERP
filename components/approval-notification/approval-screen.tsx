"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { approvalPages } from "./approval-data";

const approvalRecords: Record<string, { name: string; module: string; value: string; owner: string; status: string }> = {
  "PI-2026-0074": { name: "BlueWave proforma invoice", module: "Export / Documents", value: "USD 60,000", owner: "Director", status: "Sign-off" },
  "LV-2026-0394": { name: "Ayesha annual leave", module: "HR & Payroll", value: "2 workdays", owner: "Planning Manager", status: "Decision" },
  "LC-2026-0348": { name: "Buyer LC amendment", module: "Export / Bank", value: "USD 60,000", owner: "Finance Head", status: "Review" },
  "PO-2026-0412": { name: "PP resin purchase", module: "Supplier & Procurement", value: "৳ 1,250,000", owner: "Procurement Manager", status: "Decision" },
  "DOC-2026-2482": { name: "Supplier certificate", module: "Document Management", value: "Renewal file", owner: "Compliance Lead", status: "Review" },
};

const notificationRecords: Record<string, { name: string; module: string; source: string; priority: string }> = {
  "NTF-2026-0814": { name: "PI sign-off due tomorrow", module: "Export Approval", source: "PI-2026-0074", priority: "High" },
  "NTF-2026-0812": { name: "Buyer LC needs wording review", module: "Export / Bank", source: "LC-2026-0348", priority: "High" },
  "NTF-2026-0808": { name: "Ayesha leave awaiting manager", module: "HR & Payroll", source: "LV-2026-0394", priority: "Normal" },
  "NTF-2026-0802": { name: "Supplier certificate expiring", module: "Procurement", source: "SUP-CERT-0115", priority: "Warning" },
  "NTF-2026-0799": { name: "QC certificate released", module: "Quality Control", source: "QC-2026-0418", priority: "Information" },
};

export function ApprovalScreen({ page, recordId }: { page: string; recordId?: string }) {
  const source = approvalPages[page] ?? approvalPages.dashboard;
  let config: ReferencePageConfig = source;
  if (recordId && page === "details") {
    const record = approvalRecords[recordId] ?? { name: "Approval request", module: "Cross-module", value: "Controlled value", owner: "Assigned approver", status: "Pending" };
    config = {
      ...source,
      metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId, note: record.name } : index === 1 ? { ...item, value: record.value, note: record.module } : item),
      panelTitle: `${record.name} · ${recordId}`,
      profile: { initials: recordId.slice(0, 2), name: `${recordId} · ${record.name}`, note: `${record.module} · ${record.owner}`, tags: [record.status, "Audit recorded"] },
      facts: [["Reference", recordId], ["Request", record.name], ["Module", record.module], ["Value / impact", record.value], ["Approver", record.owner], ["State", record.status]],
    };
  } else if (recordId && page === "notification-details") {
    const record = notificationRecords[recordId] ?? { name: "Workflow notification", module: "Cross-module", source: "Linked record", priority: "Normal" };
    config = {
      ...source,
      metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId, note: record.name } : index === 1 ? { ...item, value: record.priority, note: record.module } : item),
      panelTitle: `${record.name} · ${recordId}`,
      profile: { initials: "!", name: `${recordId} · ${record.name}`, note: `${record.module} · ${record.source}`, tags: [record.priority, "Unread"] },
      facts: [["Alert", recordId], ["Subject", record.name], ["Module", record.module], ["Related record", record.source], ["Priority", record.priority], ["State", "Unread"]],
    };
  }
  return <ReferenceModulePage config={config} appSection="approvals" />;
}
