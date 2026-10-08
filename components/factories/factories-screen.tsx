"use client";

import { AppShell } from "@/components/layout/app-shell";
import { FactoriesMain } from "./factories-main";

export function FactoriesScreen() {
  return <AppShell>{(notify) => <FactoriesMain notify={notify} />}</AppShell>;
}
