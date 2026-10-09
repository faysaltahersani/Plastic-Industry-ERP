import { ProcurementScreen } from "@/components/procurement/procurement-screen";
export default async function Page({ searchParams }: { searchParams: Promise<{ requisition?: string }> }) {
  const { requisition } = await searchParams;
  return <ProcurementScreen screen={11} requisitionCode={requisition} />;
}
