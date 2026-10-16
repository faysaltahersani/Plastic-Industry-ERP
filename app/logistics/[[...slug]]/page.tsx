import { notFound } from "next/navigation";
import { LogisticsScreen } from "@/components/logistics-delivery/logistics-screen";
import { logisticsPages } from "@/components/logistics-delivery/logistics-data";

const exact: Record<string, keyof typeof logisticsPages> = {
  "": "overview", vehicles: "vehicles", drivers: "drivers", assignment: "assignment", schedule: "schedule", routes: "routes", tracking: "tracking", status: "status", pod: "pod", "transport-cost": "cost", "vehicle-expense": "expense", history: "history", performance: "performance", analytics: "analytics",
};

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  if (/^vehicles\/[^/]+$/.test(path)) return <LogisticsScreen page="vehicle-details" recordId={slug[1]} />;
  if (/^tracking\/[^/]+$/.test(path)) return <LogisticsScreen page="tracking" recordId={slug[1]} />;
  const page = exact[path];
  if (!page) notFound();
  return <LogisticsScreen page={page} />;
}
