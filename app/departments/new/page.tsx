import type { Metadata } from "next";
import { DepartmentCreateScreen } from "@/components/departments/department-create-screen";

export const metadata: Metadata = {
  title: "Add Department | PlasticPro",
  description: "Create a PlasticPro functional team and reporting line",
};

export default function NewDepartmentPage() {
  return <DepartmentCreateScreen />;
}
