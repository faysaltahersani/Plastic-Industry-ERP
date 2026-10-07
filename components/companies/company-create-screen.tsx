"use client";

import { AppShell } from "@/components/layout/app-shell";
import { CompanyCreateMain } from "./company-create-main";

export function CompanyCreateScreen() {
  return <AppShell>{(notify) => <CompanyCreateMain notify={notify} />}</AppShell>;
}
