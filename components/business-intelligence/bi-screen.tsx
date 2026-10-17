"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import { biPages } from "./bi-data";

export function BiScreen({ page }: { page: string }) {
  return <ReferenceModulePage config={biPages[page] ?? biPages.executive} appSection="bi" />;
}
