import type { Metadata } from "next";
import { ProductMasterScreen } from "@/components/product-master/product-master-screen";
export const metadata: Metadata = { title: "Product change history | PlasticPro" };
export default function Page() { return <ProductMasterScreen screen={30} />; }
