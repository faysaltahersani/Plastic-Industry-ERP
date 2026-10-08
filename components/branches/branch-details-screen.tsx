"use client";

import { AppShell } from "@/components/layout/app-shell";
import { BranchDetailsMain } from "./branch-details-main";

export function BranchDetailsScreen({ code }: { code: string }) {
  return (
    <AppShell>
      {(notify) => <BranchDetailsMain code={code} notify={notify} />}
    </AppShell>
  );
}
