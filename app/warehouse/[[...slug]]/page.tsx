import type { WarehouseScreen as Screen } from "@/components/warehouse-inventory/warehouse-data";
import { WarehouseScreen } from "@/components/warehouse-inventory/warehouse-screen";
import { safeDecodeURIComponent } from "@/lib/security/uri";

const pages: Record<string, Screen> = {
  "": 1, list: 2, new: 3, zones: 5, bins: 6, stock: 7,
  "stock/raw-material": 8, "stock/wip": 9, "stock/finished-goods": 10, "stock/packaging": 11, "stock/spares": 12, "stock/scrap": 13,
  "movements/receive": 14, "movements/issue": 15, "movements/transfer/new": 16, "movements/transfers/TR-2026-0096": 17, "movements/adjustment": 18,
  "counts/cycle": 19, "counts/physical": 20, "traceability/batches/PET-260930": 21, "traceability/lots/FG-PET-1006-A": 22, "traceability/serials": 23,
  transactions: 24, "finance/valuation": 25, "replenishment/reorder": 26, "replenishment/low-stock": 27, "replenishment/dead-stock": 28, "analytics/aging": 29, analytics: 30,
};

export default async function WarehousePage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  let screen = pages[path] ?? 1;
  let code: string | undefined;
  let edit = false;
  if (slug.length === 2 && slug[1] === "edit") { screen = 3; code = safeDecodeURIComponent(slug[0]); edit = true; }
  else if (slug.length === 1 && !pages[path]) { screen = 4; code = safeDecodeURIComponent(slug[0]); }
  return <WarehouseScreen screen={screen} code={code} edit={edit} />;
}
