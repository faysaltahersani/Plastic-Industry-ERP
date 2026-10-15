"use client";

import { AppShell } from "@/components/layout/app-shell";
import type { QualityScreen as Screen } from "./quality-data";
import { QualityHeader, QualitySummary } from "./quality-shared";
import { AnalyticsPage, DefectPage, QualityDashboard, QualityDetailPage, QualityProductionPage, QualityRegisterPage, SupplierQualityPage } from "./quality-pages";

const registerScreens = new Set<Screen>([2, 3, 6, 15, 16, 17, 20, 22]);
const detailScreens = new Set<Screen>([4, 5, 7, 8, 9, 10, 12, 14, 18, 21, 23, 25, 26, 27, 28]);

export function QualityScreen({ screen }: { screen: Screen }) {
  return <AppShell section="quality">{(notify) => <main className="main-content procurement-main production-main warehouse-main quality-main" id="main-content"><QualityHeader screen={screen} notify={notify} /><QualitySummary screen={screen} />
    {screen === 1 && <QualityDashboard notify={notify} />}
    {registerScreens.has(screen) && <QualityRegisterPage screen={screen} notify={notify} />}
    {detailScreens.has(screen) && <QualityDetailPage screen={screen} />}
    {(screen === 11 || screen === 13) && <QualityProductionPage screen={screen} />}
    {screen === 19 && <DefectPage />}
    {screen === 24 && <SupplierQualityPage />}
    {(screen === 29 || screen === 30) && <AnalyticsPage screen={screen} />}
  </main>}</AppShell>;
}
