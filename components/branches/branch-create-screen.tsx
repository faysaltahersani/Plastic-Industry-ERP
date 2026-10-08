"use client";

import { AppShell } from "@/components/layout/app-shell";
import { BranchCreateMain } from "./branch-create-main";

export function BranchCreateScreen() {
  return (
    <AppShell>
      {(notify) => <BranchCreateMain notify={notify} />}
    </AppShell>
  );
}
