import { MachineScreen } from "@/components/machine-management/machine-screen";
import type { MachineScreen as MachineScreenNumber } from "@/components/machine-management/machine-data";

const staticScreens: Record<string, MachineScreenNumber> = {
  "": 1,
  list: 2,
  new: 3,
  categories: 6,
  capacity: 7,
  allocation: 8,
  runtime: 9,
  utilization: 10,
  downtime: 11,
  breakdowns: 12,
  maintenance: 14,
  "maintenance/schedule": 15,
  cost: 16,
  oee: 17,
  performance: 18,
  history: 19,
  analytics: 20,
};

export default async function MachinesPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  let screen = staticScreens[path] ?? 1;
  let recordCode: string | undefined;
  let breakdownCode: string | undefined;

  if (slug[0] === "breakdowns" && slug[1]) {
    screen = 13;
    breakdownCode = decodeURIComponent(slug[1]);
  } else if (slug.length === 1 && !staticScreens[path]) {
    screen = 4;
    recordCode = decodeURIComponent(slug[0]);
  } else if (slug.length === 2 && slug[1] === "edit") {
    screen = 5;
    recordCode = decodeURIComponent(slug[0]);
  }

  return <MachineScreen screen={screen} recordCode={recordCode} breakdownCode={breakdownCode} />;
}
