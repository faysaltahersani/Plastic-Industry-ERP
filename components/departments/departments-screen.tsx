"use client";

import { AppShell } from "@/components/layout/app-shell";
import { DepartmentsMain } from "./departments-main";

export function DepartmentsScreen() {
  return <AppShell>{(notify) => <DepartmentsMain notify={notify} />}</AppShell>;
}
