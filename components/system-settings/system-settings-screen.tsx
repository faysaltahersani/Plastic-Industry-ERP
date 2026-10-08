"use client";

import { AppShell } from "@/components/layout/app-shell";
import { SystemSettingsMain } from "./system-settings-main";

export function SystemSettingsScreen() {
  return <AppShell>{(notify) => <SystemSettingsMain notify={notify} />}</AppShell>;
}
