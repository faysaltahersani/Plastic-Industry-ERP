"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { approvalPages } from "./approval-data";

export function ApprovalScreen({ page, recordId }: { page: string; recordId?: string }) {
  const source = approvalPages[page] ?? approvalPages.dashboard;
  const config: ReferencePageConfig = recordId
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · workflow record` }
    : source;
  return <ReferenceModulePage config={config} appSection="approvals" />;
}
