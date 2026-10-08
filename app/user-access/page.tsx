import type { Metadata } from "next";
import { UserAccessScreen } from "@/components/user-access/user-access-screen";

export const metadata: Metadata = {
  title: "User, Role & Permission | PlasticPro",
  description: "Control user accounts, role assignments and secure access across the ERP",
};

export default function UserAccessPage() {
  return <UserAccessScreen />;
}
