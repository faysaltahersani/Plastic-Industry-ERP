"use client";

import { AppShell } from "@/components/layout/app-shell";
import { CompanyEditMain } from "./company-edit-main";

export function CompanyEditScreen({ code }: { code: string }) {
  return (
    <AppShell>
      {(notify) => <CompanyEditMain code={code} notify={notify} />}
    </AppShell>
  );
}
