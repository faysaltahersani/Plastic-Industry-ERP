import type { Metadata } from "next";
import { FactoriesScreen } from "@/components/factories/factories-screen";

export const metadata: Metadata = {
  title: "Factories | PlasticPro",
  description: "Monitor PlasticPro production sites, capacity and operating status",
};

export default function FactoriesPage() {
  return <FactoriesScreen />;
}
