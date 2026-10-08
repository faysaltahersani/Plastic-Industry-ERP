import type { Metadata } from "next";
import { RolesScreen } from "@/components/user-access/access-directory-pages";
export const metadata: Metadata = { title: "Roles | PlasticPro" };
export default function Page() { return <RolesScreen />; }
