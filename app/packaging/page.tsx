import type { Metadata } from "next";
import { ProductMasterScreen } from "@/components/product-master/product-master-screen";
export const metadata: Metadata = { title: "Packaging configuration | PlasticPro" };
export default function Page() { return <ProductMasterScreen screen={18} />; }
