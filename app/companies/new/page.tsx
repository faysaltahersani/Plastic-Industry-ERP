import type { Metadata } from "next";
import { CompanyCreateScreen } from "@/components/companies/company-create-screen";

export const metadata: Metadata = {
  title: "Add Company | PlasticPro",
  description: "Create a PlasticPro legal entity and its primary operating details",
};

export default function NewCompanyPage() {
  return <CompanyCreateScreen />;
}
