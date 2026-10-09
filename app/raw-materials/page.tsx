import type { Metadata } from "next";
import { RawMaterialScreen } from "@/components/raw-materials/raw-material-screen";
export const metadata: Metadata = { title: "Raw material dashboard | PlasticPro" };
export default function Page() { return <RawMaterialScreen screen={1} />; }
