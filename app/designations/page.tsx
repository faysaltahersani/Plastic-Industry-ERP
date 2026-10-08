import type { Metadata } from "next";
import { DesignationsScreen } from "@/components/designations/designations-screen";

export const metadata: Metadata = {
  title: "Designations | PlasticPro",
  description: "Define PlasticPro job titles, levels and functional roles",
};

export default function DesignationsPage() {
  return <DesignationsScreen />;
}
