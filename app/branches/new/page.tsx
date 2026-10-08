import type { Metadata } from "next";
import { BranchCreateScreen } from "@/components/branches/branch-create-screen";

export const metadata: Metadata = {
  title: "Add Branch | PlasticPro",
  description: "Create a new PlasticPro operating branch",
};

export default function NewBranchPage() {
  return <BranchCreateScreen />;
}
