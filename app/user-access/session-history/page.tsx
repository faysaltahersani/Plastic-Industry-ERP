import type { Metadata } from "next";
import { SessionHistoryScreen } from "@/components/user-access/access-security-pages";
export const metadata: Metadata = { title: "Session History | PlasticPro" };
export default function Page() { return <SessionHistoryScreen />; }
