import { notFound } from "next/navigation";
import { CostingScreen } from "@/components/product-costing/costing-screen";
import { costingPages } from "@/components/product-costing/costing-data";

const exact: Record<string, keyof typeof costingPages> = {
  "": "overview", standard: "standard", actual: "actual", "raw-material": "material", machine: "machine", labor: "labor", overhead: "overhead", packaging: "packaging", "import-landed": "landed", export: "export", batch: "batch", products: "products", "cost-sheet": "sheet", comparison: "comparison", variance: "variance", history: "history", margins: "margins", "product-profit": "profit", customers: "customers", analytics: "analytics",
};

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  if (/^products\/[^/]+$/.test(path)) return <CostingScreen page="product-details" recordId={slug[1]} />;
  const page = exact[path];
  if (!page) notFound();
  return <CostingScreen page={page} />;
}
