"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { logisticsPages } from "./logistics-data";

export function LogisticsScreen({ page, recordId }: { page: keyof typeof logisticsPages; recordId?: string }) {
  const source = logisticsPages[page] ?? logisticsPages.overview;
  const config: ReferencePageConfig = recordId && ["vehicle-details", "tracking"].includes(page)
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · controlled logistics record` }
    : source;
  return <ReferenceModulePage config={config} appSection="logistics" />;
}
