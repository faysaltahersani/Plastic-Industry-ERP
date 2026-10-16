import { notFound } from "next/navigation";
import { MaintenanceScreen } from "@/components/maintenance-management/maintenance-screen";
import { maintenancePages } from "@/components/maintenance-management/maintenance-data";

const exact: Record<string, keyof typeof maintenancePages> = {
  "": "overview", assets: "assets", requests: "requests", "work-orders": "work-orders", preventive: "preventive", corrective: "corrective", breakdowns: "breakdowns", technicians: "technicians", schedule: "schedule", "spare-parts": "spares", "parts-issue": "parts-issue", "cost-ledger": "cost", history: "history", downtime: "downtime", mtbf: "mtbf", mttr: "mttr", analytics: "analytics",
};

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  if (/^assets\/[^/]+$/.test(path)) return <MaintenanceScreen page="asset-details" recordId={slug[1]} />;
  if (/^work-orders\/[^/]+$/.test(path)) return <MaintenanceScreen page="work-orders" recordId={slug[1]} />;
  const page = exact[path];
  if (!page) notFound();
  return <MaintenanceScreen page={page} />;
}
