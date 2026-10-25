import { PlanningScreen } from "@/components/planning-mrp/planning-screen";
import type { PlanningScreen as PlanningScreenNumber } from "@/components/planning-mrp/planning-data";
import { safeDecodeURIComponent } from "@/lib/security/uri";

const staticScreens: Record<string, PlanningScreenNumber> = {
  "": 1,
  forecast: 2,
  demand: 3,
  requirements: 4,
  mrp: 5,
  "mrp/run": 6,
  materials: 7,
  shortages: 8,
  "recommendations/purchase": 9,
  "recommendations/production": 10,
  capacity: 11,
  "capacity/machines": 12,
  "capacity/workforce": 13,
  calendar: 14,
  schedule: 15,
  shifts: 16,
  allocation: 17,
  priority: 18,
  approval: 19,
  scenarios: 20,
  "reports/accuracy": 21,
  "material-planning": 22,
  "reports/utilization": 23,
  variance: 24,
  reports: 25,
};

export default async function PlanningPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  let screen = staticScreens[path] ?? 1;
  let productCode: string | undefined;
  if (slug[0] === "requirements" && slug[1]) {
    screen = 4;
    productCode = safeDecodeURIComponent(slug[1]);
  }
  return <PlanningScreen screen={screen} productCode={productCode} />;
}
