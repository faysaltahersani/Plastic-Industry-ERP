import type { Metadata } from "next";
import { UserDetailsScreen } from "@/components/user-access/access-detail-pages";
export const metadata: Metadata = { title: "User Details | PlasticPro" };
export default function Page() { return <UserDetailsScreen />; }
