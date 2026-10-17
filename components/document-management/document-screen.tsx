"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { documentPages } from "./document-data";

const documents: Record<string, { title: string; category: string; owner: string; status: string }> = {
  "DOC-2026-2487": { title: "PET Preform 28 mm · Data pack", category: "Product specification", owner: "R. Chowdhury", status: "Approved" },
  "PI-2026-0074": { title: "BlueWave Proforma Invoice", category: "Commercial", owner: "Farhana Akter", status: "Pending" },
  "QA-2026-0912": { title: "Batch quality certificate", category: "Quality", owner: "N. Rahman", status: "Active" },
  "HR-2026-0348": { title: "Employee policy handbook", category: "HR & policy", owner: "S. Ahmed", status: "Review" },
  "EXP-2026-0186": { title: "Export packing declaration", category: "Export", owner: "M. Hasan", status: "Approved" },
};

export function DocumentScreen({ page, recordId }: { page: string; recordId?: string }) {
  const source = documentPages[page] ?? documentPages.dashboard;
  const record = recordId ? documents[recordId] : undefined;
  const config: ReferencePageConfig = recordId
    ? {
        ...source,
        metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId, note: record?.title ?? "Controlled document" } : index === 1 && record ? { ...item, value: record.status, note: record.category } : item),
        panelTitle: `${record?.title ?? recordId} · controlled document`,
        profile: { initials: recordId.slice(0, 2), name: record?.title ?? recordId, note: `${record?.category ?? "Controlled file"} · ${record?.owner ?? "Assigned owner"}`, tags: [record?.status ?? "Active", "Version controlled"] },
        facts: [["Document ID", recordId], ["Title", record?.title ?? "Controlled document"], ["Category", record?.category ?? "Repository file"], ["Owner", record?.owner ?? "Assigned owner"], ["Version", "v1.0"], ["Status", record?.status ?? "Active"]],
      }
    : source;
  return <ReferenceModulePage config={config} appSection="documents" />;
}
