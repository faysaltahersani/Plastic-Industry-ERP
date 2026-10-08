"use client";

import { AppShell } from "@/components/layout/app-shell";
import { FactoryCreateMain } from "./factory-create-main";

export function FactoryCreateScreen() {
  return <AppShell>{(notify) => <FactoryCreateMain notify={notify} />}</AppShell>;
}
