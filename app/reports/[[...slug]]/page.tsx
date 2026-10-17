import { notFound } from "next/navigation";
import { ReportsScreen } from "@/components/reports-mis/reports-screen";
import { reportPathToKey } from "@/components/reports-mis/reports-data";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const page = reportPathToKey[slug.join("/")];
  if (!page) notFound();
  return <ReportsScreen page={page} />;
}
