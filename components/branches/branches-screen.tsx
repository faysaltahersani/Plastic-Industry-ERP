"use client";

import { AppShell } from "@/components/layout/app-shell";
import { BranchesMain } from "./branches-main";

export function BranchesScreen() {
  return (
    <AppShell>
      {(notify) => <BranchesMain notify={notify} />}
    </AppShell>
  );
}
