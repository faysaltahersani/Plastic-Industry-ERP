import type { Metadata } from "next";
import { RawMaterialScreen } from "@/components/raw-materials/raw-material-screen";
export const metadata: Metadata = { title: "Material price history | PlasticPro" };
export default function Page() { return <RawMaterialScreen screen={19} />; }
