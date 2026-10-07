"use client";

import { AppShell } from "@/components/layout/app-shell";
import { CompaniesMain } from "./companies-main";

export function CompaniesScreen() {
  return (
    <AppShell>
      {(notify) => <CompaniesMain notify={notify} />}
    </AppShell>
  );
}
