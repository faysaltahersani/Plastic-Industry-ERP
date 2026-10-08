import type { Metadata } from "next";
import { SystemSettingsScreen } from "@/components/system-settings/system-settings-screen";

export const metadata: Metadata = {
  title: "System Configuration | PlasticPro",
  description: "Configure organization defaults, document numbering and security",
};

export default function SystemSettingsPage() {
  return <SystemSettingsScreen />;
}
