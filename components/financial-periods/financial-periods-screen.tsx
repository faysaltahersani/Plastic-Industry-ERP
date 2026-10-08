"use client";

import { AppShell } from "@/components/layout/app-shell";
import { FinancialPeriodsMain } from "./financial-periods-main";

export function FinancialPeriodsScreen() {
  return <AppShell>{(notify) => <FinancialPeriodsMain notify={notify} />}</AppShell>;
}
