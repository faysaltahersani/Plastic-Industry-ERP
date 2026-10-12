"use client";

import { AppShell } from "@/components/layout/app-shell";
import type { PlanningScreen as PlanningScreenNumber } from "./planning-data";
import { PlanningHeader } from "./planning-shared";
import { DemandForecast, MaterialRequirement, MaterialShortage, MrpDashboard, MrpRun, PlanningDashboard, ProductionRecommendation, ProductionRequirement, PurchaseRecommendation, SalesDemand } from "./planning-demand-pages";
import { CapacityPlanning, MachineAllocation, MachineCapacity, PlanningApproval, PlanningCalendar, ProductionPriority, ProductionSchedule, ShiftPlanning, WorkforceCapacity } from "./planning-capacity-pages";
import { CapacityUtilization, ForecastAccuracy, MaterialPlanning, MrpReports, PlanningScenario, PlanningVariance } from "./planning-report-pages";

export function PlanningScreen({ screen, productCode }: { screen: PlanningScreenNumber; productCode?: string }) {
  return <AppShell section="planning">{(notify) => <main className="main-content procurement-main production-main planning-main" id="main-content"><PlanningHeader screen={screen} notify={notify} />
    {screen === 1 && <PlanningDashboard />}
    {screen === 2 && <DemandForecast />}
    {screen === 3 && <SalesDemand notify={notify} />}
    {screen === 4 && <ProductionRequirement productCode={productCode} />}
    {screen === 5 && <MrpDashboard />}
    {screen === 6 && <MrpRun />}
    {screen === 7 && <MaterialRequirement />}
    {screen === 8 && <MaterialShortage notify={notify} />}
    {screen === 9 && <PurchaseRecommendation notify={notify} />}
    {screen === 10 && <ProductionRecommendation notify={notify} />}
    {screen === 11 && <CapacityPlanning />}
    {screen === 12 && <MachineCapacity notify={notify} />}
    {screen === 13 && <WorkforceCapacity />}
    {screen === 14 && <PlanningCalendar notify={notify} />}
    {screen === 15 && <ProductionSchedule />}
    {screen === 16 && <ShiftPlanning />}
    {screen === 17 && <MachineAllocation notify={notify} />}
    {screen === 18 && <ProductionPriority notify={notify} />}
    {screen === 19 && <PlanningApproval />}
    {screen === 20 && <PlanningScenario notify={notify} />}
    {screen === 21 && <ForecastAccuracy />}
    {screen === 22 && <MaterialPlanning />}
    {screen === 23 && <CapacityUtilization />}
    {screen === 24 && <PlanningVariance />}
    {screen === 25 && <MrpReports />}
  </main>}</AppShell>;
}
