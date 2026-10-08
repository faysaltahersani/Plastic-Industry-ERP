import type { Metadata } from "next";
import { FiscalYearsScreen } from "@/components/fiscal-years/fiscal-years-screen";

export const metadata: Metadata = {
  title: "Fiscal Years | PlasticPro",
  description: "Set company accounting years and control financial close",
};

export default function FiscalYearsPage() {
  return <FiscalYearsScreen />;
}
