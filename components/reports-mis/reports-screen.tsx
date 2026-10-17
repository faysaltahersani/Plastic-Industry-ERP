"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import { reportPages } from "./reports-data";

export function ReportsScreen({ page }: { page: string }) {
  return <ReferenceModulePage config={reportPages[page] ?? reportPages.dashboard} appSection="reports" />;
}
