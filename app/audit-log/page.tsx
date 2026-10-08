import type { Metadata } from "next";
import { AuditLogScreen } from "@/components/audit-log/audit-log-screen";

export const metadata: Metadata = {
  title: "Audit Log | PlasticPro",
  description: "Trace user activity and important organization changes",
};

export default function AuditLogPage() {
  return <AuditLogScreen />;
}
