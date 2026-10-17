import { notFound } from "next/navigation";
import { SalesScreen } from "@/components/sales-management/sales-screen";
import { salesPages } from "@/components/sales-management/sales-data";

const exact: Record<string, keyof typeof salesPages> = {
  "": "overview", quotations: "quotations", "quotations/new": "new-quotation", orders: "orders", "orders/new": "new-order", "orders/approval": "order-approval", "delivery-plan": "delivery", challans: "challans", invoices: "invoices", returns: "returns", credits: "credits", receipts: "receipts", receivables: "receivables", commission: "commission", targets: "targets", achievement: "achievement", profitability: "profitability", analytics: "analytics",
};

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params; const path = slug.join("/");
  const page = exact[path];
  if (page) return <SalesScreen page={page} />;
  if (/^quotations\/[^/]+\/approval$/.test(path)) return <SalesScreen page="quote-approval" recordId={slug[1]} />;
  if (/^quotations\/[^/]+$/.test(path)) return <SalesScreen page="quote-details" recordId={slug[1]} />;
  if (/^orders\/[^/]+\/approval$/.test(path)) return <SalesScreen page="order-approval" recordId={slug[1]} />;
  if (/^orders\/[^/]+$/.test(path)) return <SalesScreen page="order-details" recordId={slug[1]} />;
  if (/^(deliveries|challans)\/[^/]+$/.test(path)) return <SalesScreen page="delivery-details" recordId={slug[1]} />;
  if (/^invoices\/[^/]+$/.test(path)) return <SalesScreen page="invoice-details" recordId={slug[1]} />;
  if (/^returns\/[^/]+$/.test(path)) return <SalesScreen page="return-details" recordId={slug[1]} />;
  if (/^receipts\/[^/]+$/.test(path)) return <SalesScreen page="receipt-details" recordId={slug[1]} />;
  notFound();
}
