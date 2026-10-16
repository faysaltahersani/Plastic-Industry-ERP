import type { ScrapScreen as Screen } from "@/components/scrap-recycling/scrap-data";
import { ScrapRecyclingScreen } from "@/components/scrap-recycling/scrap-screen";

const pages: Record<string, Screen> = {
  "": 1,
  scrap: 2,
  "scrap/new": 3,
  categories: 5,
  warehouse: 6,
  "transfers/ST-2026-0064": 7,
  sales: 8,
  materials: 10,
  batches: 11,
  production: 12,
  stock: 13,
  reuse: 14,
  costing: 15,
  "analytics/loss": 16,
  "analytics/efficiency": 17,
  reports: 18,
};

const prefixScreens: Array<[string, Screen]> = [
  ["scrap/", 4],
  ["transfers/", 7],
  ["sales/", 9],
  ["materials/", 10],
  ["batches/", 11],
  ["production/", 12],
  ["stock/", 13],
  ["reuse/", 14],
  ["costing/", 15],
  ["analytics/loss/", 16],
  ["analytics/efficiency/", 17],
  ["reports/", 18],
];

export default async function ScrapRecyclingPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const fallback = prefixScreens.find(([prefix]) => path.startsWith(prefix))?.[1] ?? 1;
  const screen = pages[path] ?? fallback;
  const recordId = slug.at(-1);
  return <ScrapRecyclingScreen screen={screen} recordId={recordId} />;
}
