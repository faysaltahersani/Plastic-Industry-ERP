import type { Metadata } from "next";
import { RawMaterialScreen } from "@/components/raw-materials/raw-material-screen";
export const metadata: Metadata = { title: "Raw material details | PlasticPro" };
export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <RawMaterialScreen screen={4} materialCode={code} />;
}
