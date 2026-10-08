"use client";

import { AppShell } from "@/components/layout/app-shell";
import { UserAccessMain } from "./user-access-main";

export function UserAccessScreen() {
  return <AppShell>{(notify) => <UserAccessMain notify={notify} />}</AppShell>;
}
