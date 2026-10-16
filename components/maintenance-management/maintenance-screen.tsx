"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { maintenancePages } from "./maintenance-data";

export function MaintenanceScreen({ page, recordId }: { page: keyof typeof maintenancePages; recordId?: string }) {
  const source = maintenancePages[page] ?? maintenancePages.overview;
  const config: ReferencePageConfig = recordId && ["asset-details", "work-orders"].includes(page)
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · controlled maintenance record` }
    : source;
  return <ReferenceModulePage config={config} appSection="maintenance" />;
}
