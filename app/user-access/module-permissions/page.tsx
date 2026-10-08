import type { Metadata } from "next";
import { ModulePermissionsScreen } from "@/components/user-access/access-security-pages";
export const metadata: Metadata = { title: "Module Permissions | PlasticPro" };
export default function Page() { return <ModulePermissionsScreen />; }
