import type { Metadata } from "next";
import { PermissionMatrixScreen } from "@/components/user-access/access-security-pages";
export const metadata: Metadata = { title: "Permission Matrix | PlasticPro" };
export default function Page() { return <PermissionMatrixScreen />; }
