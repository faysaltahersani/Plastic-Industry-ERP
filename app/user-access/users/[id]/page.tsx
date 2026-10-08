import type { Metadata } from "next";
import { UserDetailsScreen } from "@/components/user-access/access-detail-pages";
export const metadata: Metadata = { title: "User Details | PlasticPro" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <UserDetailsScreen id={id} />;
}
