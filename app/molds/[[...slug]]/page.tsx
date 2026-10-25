import { MoldScreen } from "@/components/mold-management/mold-screen";
import type { MoldScreen as MoldScreenNumber } from "@/components/mold-management/mold-data";
import { safeDecodeURIComponent } from "@/lib/security/uri";

const staticScreens: Record<string, MoldScreenNumber> = {
  "": 1,
  list: 2,
  new: 3,
  types: 5,
  cavities: 6,
  allocation: 7,
  usage: 8,
  lifecycle: 9,
  maintenance: 10,
  repair: 11,
  cost: 12,
  history: 13,
  performance: 14,
  analytics: 15,
};

export default async function MoldsPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  let screen = staticScreens[path] ?? 1;
  let recordCode: string | undefined;
  let edit = false;

  if (slug.length === 2 && slug[1] === "edit") {
    screen = 3;
    recordCode = safeDecodeURIComponent(slug[0]);
    edit = true;
  } else if (slug.length === 1 && !staticScreens[path]) {
    screen = 4;
    recordCode = safeDecodeURIComponent(slug[0]);
  }

  return <MoldScreen screen={screen} recordCode={recordCode} edit={edit} />;
}
