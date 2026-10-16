"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { salesPages } from "./sales-data";

export function SalesScreen({ page, recordId }: { page: keyof typeof salesPages; recordId?: string }) {
  const source = salesPages[page] ?? salesPages.overview;
  const config: ReferencePageConfig = recordId && ["quote-details", "order-details", "invoice-details", "return-details", "receipt-details"].includes(page)
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · verified sales record` }
    : source;
  return <ReferenceModulePage config={config} appSection="sales" />;
}
