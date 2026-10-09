import type { Metadata } from "next";
import { RawMaterialScreen } from "@/components/raw-materials/raw-material-screen";
export const metadata: Metadata = { title: "Material lot | PlasticPro" };
export default function Page() { return <RawMaterialScreen screen={17} />; }
