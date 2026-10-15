import type { QualityScreen as Screen } from "@/components/quality-control/quality-data";
import { QualityScreen } from "@/components/quality-control/quality-screen";

const pages: Record<string, Screen> = {
  "": 1,
  standards: 2,
  parameters: 3,
  planning: 4,
  incoming: 5,
  "incoming/material": 6,
  "samples/new": 7,
  "samples/QC-S-0418": 8,
  laboratory: 9,
  "laboratory/TR-2026-0386": 10,
  production: 11,
  "production/IPC-2026-0189": 12,
  "finished-goods": 13,
  "finished-goods/FIN-2026-0214": 14,
  approvals: 15,
  rejections: 16,
  holds: 17,
  "releases/REL-2026-0116": 18,
  defects: 19,
  "defects/categories": 20,
  rework: 21,
  complaints: 22,
  "complaints/CC-2026-0042": 23,
  suppliers: 24,
  "suppliers/SR-2026-0029": 25,
  certificates: 26,
  "certificates/COA-2026-0116": 27,
  history: 28,
  "analytics/trend": 29,
  analytics: 30,
};

const prefixScreens: Array<[string, Screen]> = [
  ["standards/", 2], ["parameters/", 3], ["incoming/", 5], ["samples/", 8], ["laboratory/", 10],
  ["production/", 12], ["finished-goods/", 14], ["approvals/", 15], ["rejections/", 16], ["holds/", 17],
  ["releases/", 18], ["defects/categories/", 20], ["defects/", 19], ["rework/", 21], ["complaints/", 23],
  ["suppliers/", 25], ["certificates/COA", 27], ["history/", 28],
];

export default async function QualityControlPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const fallback = prefixScreens.find(([prefix]) => path.startsWith(prefix))?.[1] ?? 1;
  return <QualityScreen screen={pages[path] ?? fallback} />;
}
