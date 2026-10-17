import { notFound } from "next/navigation";
import { HrScreen } from "@/components/hr-payroll/hr-screen";
import { hrPathToKey } from "@/components/hr-payroll/hr-data";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const exact = hrPathToKey[path];
  if (exact) return <HrScreen page={exact} />;
  if (/^employees\/(?!new$)[^/]+$/.test(path)) return <HrScreen page="employee-details" recordId={slug[1]} />;
  if (/^attendance\/[^/]+$/.test(path)) return <HrScreen page="attendance-details" recordId={slug[1]} />;
  if (/^leave\/[^/]+\/approval$/.test(path)) return <HrScreen page="leave-approval" recordId={slug[1]} />;
  if (/^payroll\/[^/]+$/.test(path)) return <HrScreen page="payroll-details" recordId={slug[1]} />;
  notFound();
}
