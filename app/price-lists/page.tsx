import type { Metadata } from "next";
import { ProductMasterScreen } from "@/components/product-master/product-master-screen";
export const metadata: Metadata = { title: "Product price list | PlasticPro" };
export default function Page() { return <ProductMasterScreen screen={21} />; }
