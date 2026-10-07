"use client";

import { AppShell } from "@/components/layout/app-shell";
import { CompanyDetailsMain } from "./company-details-main";

export function CompanyDetailsScreen({ code }: { code: string }) {
  return (
    <AppShell>
      {(notify) => <CompanyDetailsMain code={code} notify={notify} />}
    </AppShell>
  );
}
