import type { Metadata } from "next";
import { RoleDetailsScreen } from "@/components/user-access/access-detail-pages";
export const metadata: Metadata = { title: "Role Details | PlasticPro" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RoleDetailsScreen id={id} />;
}
