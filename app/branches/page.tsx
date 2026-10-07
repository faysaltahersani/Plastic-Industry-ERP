import type { Metadata } from "next";
import { BranchesScreen } from "@/components/branches/branches-screen";

export const metadata: Metadata = {
  title: "Branches | PlasticPro",
  description: "Manage PlasticPro corporate, factory, sales and regional offices",
};

export default function BranchesPage() {
  return <BranchesScreen />;
}
