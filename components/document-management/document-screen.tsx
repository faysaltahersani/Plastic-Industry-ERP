"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { documentPages } from "./document-data";

export function DocumentScreen({ page, recordId }: { page: string; recordId?: string }) {
  const source = documentPages[page] ?? documentPages.dashboard;
  const config: ReferencePageConfig = recordId
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · controlled document` }
    : source;
  return <ReferenceModulePage config={config} appSection="documents" />;
}
