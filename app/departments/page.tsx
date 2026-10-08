import type { Metadata } from "next";
import { DepartmentsScreen } from "@/components/departments/departments-screen";

export const metadata: Metadata = {
  title: "Departments | PlasticPro",
  description: "Manage PlasticPro functional teams and reporting ownership",
};

export default function DepartmentsPage() {
  return <DepartmentsScreen />;
}
