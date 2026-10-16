"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { exportPages } from "./export-data";

export function ExportScreen({ page, recordId }: { page: keyof typeof exportPages; recordId?: string }) {
  const source = exportPages[page] ?? exportPages.overview;
  const dynamicPages = ["order-details", "buyer-details", "lc-details", "shipment-details", "container-details", "freight-details"];
  const config: ReferencePageConfig = recordId && dynamicPages.includes(page)
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · controlled export record` }
    : source;
  return <ReferenceModulePage config={config} appSection="exports" />;
}
