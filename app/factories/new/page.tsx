import type { Metadata } from "next";
import { FactoryCreateScreen } from "@/components/factories/factory-create-screen";

export const metadata: Metadata = {
  title: "Add Factory | PlasticPro",
  description: "Register a new PlasticPro production site",
};

export default function NewFactoryPage() {
  return <FactoryCreateScreen />;
}
