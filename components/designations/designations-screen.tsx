"use client";

import { AppShell } from "@/components/layout/app-shell";
import { DesignationsMain } from "./designations-main";

export function DesignationsScreen() {
  return <AppShell>{(notify) => <DesignationsMain notify={notify} />}</AppShell>;
}
