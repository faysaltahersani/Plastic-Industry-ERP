import type { Metadata } from "next";
import { AddUserScreen } from "@/components/user-access/access-form-pages";
export const metadata: Metadata = { title: "Add User | PlasticPro" };
export default function Page() { return <AddUserScreen />; }
