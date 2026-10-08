import type { Metadata } from "next";
import { UserActivityLogScreen } from "@/components/user-access/access-security-pages";
export const metadata: Metadata = { title: "User Activity Log | PlasticPro" };
export default function Page() { return <UserActivityLogScreen />; }
