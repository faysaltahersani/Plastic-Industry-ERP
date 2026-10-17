import { notFound } from "next/navigation";
import { ApprovalScreen } from "@/components/approval-notification/approval-screen";
import { approvalPathToKey } from "@/components/approval-notification/approval-data";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const exact = approvalPathToKey[path];
  if (exact) return <ApprovalScreen page={exact} />;
  if (/^details\/[^/]+$/.test(path)) return <ApprovalScreen page="details" recordId={slug[1]} />;
  if (/^notifications\/[^/]+$/.test(path)) return <ApprovalScreen page="notification-details" recordId={slug[1]} />;
  notFound();
}
