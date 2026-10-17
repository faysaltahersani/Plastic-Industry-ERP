"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { financePages } from "./finance-data";

const financeRecords: Record<string, { name: string; type: string; value: string; status: string }> = {
  "1102": { name: "Cash at bank · BRAC", type: "Asset · Current asset", value: "৳ 4,650,000", status: "Active" },
  "1104": { name: "Cash in hand · Head Office", type: "Asset · Current asset", value: "৳ 250,000", status: "Active" },
  "1201": { name: "Trade receivables", type: "Asset · Current asset", value: "৳ 6,100,000", status: "Active" },
  "2101": { name: "Trade payables", type: "Liability · Current liability", value: "৳ 4,900,000", status: "Active" },
  "4101": { name: "Domestic sales", type: "Income · Operating income", value: "৳ 12,800,000", status: "Active" },
  "JE-2026-0118": { name: "October utilities accrual", type: "General journal", value: "৳ 250,000", status: "Posted" },
  "EXP-2026-0112": { name: "Petty cash expense", type: "Cash transaction", value: "৳ 5,000", status: "Complete" },
  "TRX-2026-0098": { name: "Supplier bank payment", type: "Bank transaction", value: "৳ 250,000", status: "Reconciled" },
  "CUST-0012": { name: "Delta Packaging", type: "Customer ledger", value: "৳ 6,100,000", status: "Open" },
  "RCPT-2026-0214": { name: "Delta Packaging receipt", type: "Customer payment", value: "৳ 250,000", status: "Allocated" },
  "SUP-001": { name: "PolyResin Trading", type: "Supplier ledger", value: "৳ 3,500,000", status: "Open" },
  "PAY-2026-0171": { name: "PolyResin Trading payment", type: "Supplier payment", value: "৳ 1,500,000", status: "Approved" },
  "VAT-2026-1008": { name: "Output VAT posting", type: "VAT transaction", value: "৳ 11,400", status: "Posted" },
  "TAX-2026-1008": { name: "Withholding tax", type: "Tax transaction", value: "৳ 280,000", status: "Filed" },
  "FA-2026-0184": { name: "Injection molding machine · IM-07", type: "Fixed asset", value: "৳ 4,200,000 NBV", status: "Active" },
};

export function FinanceScreen({ page, recordId }: { page: string; recordId?: string }) {
  const source = financePages[page] ?? financePages.dashboard;
  const record = recordId ? financeRecords[recordId] : undefined;
  const config: ReferencePageConfig = recordId
    ? {
        ...source,
        metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId, note: record?.name ?? "Verified finance record" } : index === 1 && record ? { ...item, value: record.value, note: record.type } : item),
        panelTitle: `${record?.name ?? recordId} · ${recordId}`,
        facts: [["Reference", recordId], ["Record", record?.name ?? "Finance record"], ["Classification", record?.type ?? page.replaceAll("-", " ")], ["Amount / balance", record?.value ?? "Posted value"], ["Status", record?.status ?? "Validated"], ["Audit", "Source and posting trail linked"]],
      }
    : source;
  return <ReferenceModulePage config={config} appSection="finance" />;
}
