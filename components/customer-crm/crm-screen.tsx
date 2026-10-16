"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import { crmPages } from "./crm-data";

export function CrmScreen({ page }: { page: keyof typeof crmPages }) {
  return <ReferenceModulePage config={crmPages[page] ?? crmPages.overview} appSection="crm" />;
}
