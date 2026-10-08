import type { Metadata } from "next";
import { ProductMasterScreen } from "@/components/product-master/product-master-screen";
export const metadata: Metadata = { title: "Supplier-specific product | PlasticPro" };
export default function Page() { return <ProductMasterScreen screen={23} />; }
