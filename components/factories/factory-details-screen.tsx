"use client";

import { AppShell } from "@/components/layout/app-shell";
import { FactoryDetailsMain } from "./factory-details-main";

export function FactoryDetailsScreen({ code }: { code: string }) {
  return <AppShell>{(notify) => <FactoryDetailsMain code={code} notify={notify} />}</AppShell>;
}
