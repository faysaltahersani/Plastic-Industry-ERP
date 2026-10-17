import { notFound } from "next/navigation";
import { BiScreen } from "@/components/business-intelligence/bi-screen";
import { biPathToKey } from "@/components/business-intelligence/bi-data";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const page = biPathToKey[slug.join("/")];
  if (!page) notFound();
  return <BiScreen page={page} />;
}
