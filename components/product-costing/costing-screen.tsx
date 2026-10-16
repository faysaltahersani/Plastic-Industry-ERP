"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { costingPages } from "./costing-data";

export function CostingScreen({ page, recordId }: { page: keyof typeof costingPages; recordId?: string }) {
  const source = costingPages[page] ?? costingPages.overview;
  const config: ReferencePageConfig = recordId && page === "product-details"
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · controlled product cost` }
    : source;
  return <ReferenceModulePage config={config} appSection="costing" />;
}
