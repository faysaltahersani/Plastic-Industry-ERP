import { ProductionScreen } from "@/components/production-management/production-screen";
import type { ProductionScreen as ProductionScreenNumber } from "@/components/production-management/production-data";
import { safeDecodeURIComponent } from "@/lib/security/uri";

const staticScreens: Record<string, ProductionScreenNumber> = {
  "": 1,
  orders: 2,
  "orders/new": 3,
  "orders/approval": 5,
  schedule: 6,
  calendar: 7,
  materials: 8,
  "materials/issues/new": 9,
  "materials/issues/MI-2026-0118": 10,
  "materials/returns/new": 11,
  batches: 12,
  "entries/new": 14,
  progress: 15,
  wip: 16,
  "finished-goods": 18,
  "by-products": 19,
  scrap: 20,
  rework: 21,
  qc: 22,
  rejections: 23,
  "adjustments/new": 24,
  costing: 25,
  "costing/labor": 26,
  "costing/machine": 27,
  "costing/overhead": 28,
  "reports/efficiency": 29,
  "reports/variance": 30,
  history: 31,
  closing: 32,
  "reports/daily": 33,
  "reports/shifts": 34,
  analytics: 35,
};

export default async function ProductionPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  let screen = staticScreens[path] ?? 1;
  const props: { orderCode?: string; batchCode?: string; wipCode?: string } = {};

  if (slug[0] === "orders" && slug[1] && slug[1] !== "new" && slug[1] !== "approval") {
    props.orderCode = safeDecodeURIComponent(slug[1]);
    screen = slug[2] === "approval" ? 5 : 4;
  }
  if (slug[0] === "batches" && slug[1]) { props.batchCode = safeDecodeURIComponent(slug[1]); screen = 13; }
  if (slug[0] === "wip" && slug[1]) { props.wipCode = safeDecodeURIComponent(slug[1]); screen = 17; }

  return <ProductionScreen screen={screen} {...props} />;
}
