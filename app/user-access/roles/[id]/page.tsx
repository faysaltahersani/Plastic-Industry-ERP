import type { Metadata } from "next";
import { RoleDetailsScreen } from "@/components/user-access/access-detail-pages";
export const metadata: Metadata = { title: "Role Details | PlasticPro" };
export default function Page() { return <RoleDetailsScreen />; }
