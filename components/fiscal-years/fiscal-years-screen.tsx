"use client";

import { AppShell } from "@/components/layout/app-shell";
import { FiscalYearsMain } from "./fiscal-years-main";

export function FiscalYearsScreen() {
  return <AppShell>{(notify) => <FiscalYearsMain notify={notify} />}</AppShell>;
}
