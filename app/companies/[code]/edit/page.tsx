import { CompanyEditScreen } from "@/components/companies/company-edit-screen";
import { initialCompanies } from "@/components/companies/companies-data";

export function generateStaticParams() {
  return initialCompanies.map((company) => ({ code: company.code }));
}

export default async function CompanyEditPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <CompanyEditScreen code={code} />;
}
