import { notFound } from "next/navigation";
import { DocumentScreen } from "@/components/document-management/document-screen";
import { documentPathToKey } from "@/components/document-management/document-data";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const exact = documentPathToKey[path];
  if (exact) return <DocumentScreen page={exact} />;
  if (/^documents\/[^/]+$/.test(path)) return <DocumentScreen page="details" recordId={slug[1]} />;
  if (/^approvals\/[^/]+$/.test(path)) return <DocumentScreen page="approval" recordId={slug[1]} />;
  if (/^versions\/[^/]+$/.test(path)) return <DocumentScreen page="version" recordId={slug[1]} />;
  if (/^history\/[^/]+$/.test(path)) return <DocumentScreen page="history" recordId={slug[1]} />;
  notFound();
}
