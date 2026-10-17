"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { hrPages } from "./hr-data";

export function HrScreen({ page, recordId }: { page: string; recordId?: string }) {
  const source = hrPages[page] ?? hrPages.dashboard;
  const config: ReferencePageConfig = recordId
    ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId } : item), panelTitle: `${recordId} · verified HR record` }
    : source;
  return <ReferenceModulePage config={config} appSection="hr" />;
}
