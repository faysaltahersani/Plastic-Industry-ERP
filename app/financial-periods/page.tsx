import type { Metadata } from "next";
import { FinancialPeriodsScreen } from "@/components/financial-periods/financial-periods-screen";

export const metadata: Metadata = {
  title: "Financial Periods | PlasticPro",
  description: "Open, close and monitor monthly posting windows",
};

export default function FinancialPeriodsPage() {
  return <FinancialPeriodsScreen />;
}
