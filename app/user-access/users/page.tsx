import type { Metadata } from "next";
import { UsersScreen } from "@/components/user-access/access-directory-pages";
export const metadata: Metadata = { title: "Users | PlasticPro" };
export default function Page() { return <UsersScreen />; }
