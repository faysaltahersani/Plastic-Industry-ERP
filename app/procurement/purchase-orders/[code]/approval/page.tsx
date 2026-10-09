import { ProcurementScreen } from "@/components/procurement/procurement-screen";
export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <ProcurementScreen screen={19} purchaseOrderCode={code} />;
}
