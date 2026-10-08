import type { Metadata } from "next";
import { EditUserScreen } from "@/components/user-access/access-form-pages";
export const metadata: Metadata = { title: "Edit User | PlasticPro" };
export default function Page() { return <EditUserScreen />; }
