import { notFound } from "next/navigation";
import { CrmScreen } from "@/components/customer-crm/crm-screen";
import { crmPages } from "@/components/customer-crm/crm-data";

const routeMap: Record<string, keyof typeof crmPages> = {
  "": "overview",
  accounts: "accounts",
  "new-account": "new-account",
  people: "people",
  segmentation: "segmentation",
  "credit-control": "credit",
  pricing: "pricing",
  "sales-history": "sales-history",
  payments: "payments",
  "follow-ups": "follow-ups",
  leads: "leads",
  pipeline: "pipeline",
  complaints: "complaints",
  communication: "communication",
  documents: "documents",
  profitability: "profitability",
  analytics: "analytics",
};

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  if (path.startsWith("customers/")) return <CrmScreen page="customer" />;
  const page = routeMap[path];
  if (!page) notFound();
  return <CrmScreen page={page} />;
}
