"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { financePages } from "./finance-data";

export function FinanceScreen({ page, recordId }: { page: string; recordId?: string }) {
  const source = financePages[page] ?? financePages.dashboard;
  const config: ReferencePageConfig = recordId
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · verified finance record` }
    : source;
  return <ReferenceModulePage config={config} appSection="finance" />;
}
