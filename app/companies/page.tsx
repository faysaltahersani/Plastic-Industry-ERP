import type { Metadata } from "next";
import { CompaniesScreen } from "@/components/companies/companies-screen";

export const metadata: Metadata = {
  title: "Companies | PlasticPro",
  description: "Manage PlasticPro legal entities and company profiles",
};

export default function CompaniesPage() {
  return <CompaniesScreen />;
}
