"use client";

import { AppShell } from "@/components/layout/app-shell";
import { DashboardMain } from "./dashboard-main";

export function OrganizationDashboard() {
  return (
    <AppShell>
      {(notify) => <DashboardMain onAction={notify} />}
    </AppShell>
  );
}
