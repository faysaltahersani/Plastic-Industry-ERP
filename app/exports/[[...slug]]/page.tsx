import { notFound } from "next/navigation";
import { ExportScreen } from "@/components/export-management/export-screen";
import { exportPages } from "@/components/export-management/export-data";

const exact: Record<string, keyof typeof exportPages> = {
  "": "overview",
  inquiries: "inquiries",
  quotations: "quotations",
  orders: "orders",
  buyers: "buyers",
  contract: "contract",
  proforma: "proforma",
  "pi-approval": "pi-approval",
  "letters-of-credit": "lc",
  "exp-forms": "exp",
  "commercial-invoice": "invoice",
  packing: "packing",
  "origin-certificate": "origin",
  insurance: "insurance",
  shipments: "shipments",
  containers: "containers",
  "bill-of-lading": "bol",
  freight: "freight",
  "customs-documents": "customs",
  clearance: "clearance",
  "port-operations": "port",
  expenses: "expenses",
  costing: "costing",
  profitability: "profitability",
  tracking: "tracking",
  receivables: "receivables",
  documents: "documents",
  receipts: "receipts",
  analytics: "analytics",
};

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  if (/^orders\/[^/]+$/.test(path)) return <ExportScreen page="order-details" recordId={slug[1]} />;
  if (/^buyers\/[^/]+$/.test(path)) return <ExportScreen page="buyer-details" recordId={slug[1]} />;
  if (/^letters-of-credit\/[^/]+$/.test(path)) return <ExportScreen page="lc-details" recordId={slug[1]} />;
  if (/^shipments\/[^/]+$/.test(path)) return <ExportScreen page="shipment-details" recordId={slug[1]} />;
  if (/^containers\/[^/]+$/.test(path)) return <ExportScreen page="container-details" recordId={slug[1]} />;
  if (/^freight\/[^/]+$/.test(path)) return <ExportScreen page="freight-details" recordId={slug[1]} />;
  const page = exact[path];
  if (!page) notFound();
  return <ExportScreen page={page} />;
}
