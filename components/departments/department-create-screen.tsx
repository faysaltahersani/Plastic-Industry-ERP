"use client";

import { AppShell } from "@/components/layout/app-shell";
import { DepartmentCreateMain } from "./department-create-main";

export function DepartmentCreateScreen() {
  return <AppShell>{(notify) => <DepartmentCreateMain notify={notify} />}</AppShell>;
}
