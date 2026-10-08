"use client";

import { AppShell } from "@/components/layout/app-shell";
import { AuditLogMain } from "./audit-log-main";

export function AuditLogScreen() {
  return <AppShell>{(notify) => <AuditLogMain notify={notify} />}</AppShell>;
}
