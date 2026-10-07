import { CompanyDetailsScreen } from "@/components/companies/company-details-screen";
import { initialCompanies } from "@/components/companies/companies-data";

export function generateStaticParams() {
  return initialCompanies.map((company) => ({ code: company.code }));
}

export default async function CompanyDetailsPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <CompanyDetailsScreen code={code} />;
}
