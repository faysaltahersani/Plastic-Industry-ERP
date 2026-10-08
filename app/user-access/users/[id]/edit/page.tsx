import type { Metadata } from "next";
import { EditUserScreen } from "@/components/user-access/access-form-pages";
export const metadata: Metadata = { title: "Edit User | PlasticPro" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EditUserScreen id={id} />;
}
