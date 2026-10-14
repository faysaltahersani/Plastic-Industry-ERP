"use client";

import { AppShell } from "@/components/layout/app-shell";
import type { MachineScreen as MachineScreenNumber } from "./machine-data";
import { MachineHeader } from "./machine-shared";
import { MachineCategories, MachineDashboard, MachineDetails, MachineForm, MachineList } from "./machine-master-pages";
import { BreakdownDetails, BreakdownList, MachineAllocation, MachineCapacity, MachineDowntime, MachineRuntime, MachineUtilization } from "./machine-operations-pages";
import { MachineAnalytics, MachineCost, MachineHistory, MachineMaintenance, MachineOee, MachinePerformance, MaintenanceSchedule } from "./machine-insight-pages";

export function MachineScreen({ screen, recordCode, breakdownCode }: { screen: MachineScreenNumber; recordCode?: string; breakdownCode?: string }) {
  return <AppShell section="machines">{(notify) => <main className="main-content procurement-main production-main planning-main machine-main" id="main-content"><MachineHeader screen={screen} notify={notify} recordCode={recordCode} />
    {screen === 1 && <MachineDashboard notify={notify} />}
    {screen === 2 && <MachineList notify={notify} />}
    {screen === 3 && <MachineForm />}
    {screen === 4 && <MachineDetails code={recordCode} />}
    {screen === 5 && <MachineForm edit code={recordCode} />}
    {screen === 6 && <MachineCategories />}
    {screen === 7 && <MachineCapacity notify={notify} />}
    {screen === 8 && <MachineAllocation notify={notify} />}
    {screen === 9 && <MachineRuntime />}
    {screen === 10 && <MachineUtilization />}
    {screen === 11 && <MachineDowntime />}
    {screen === 12 && <BreakdownList notify={notify} />}
    {screen === 13 && <BreakdownDetails code={breakdownCode} />}
    {screen === 14 && <MachineMaintenance />}
    {screen === 15 && <MaintenanceSchedule notify={notify} />}
    {screen === 16 && <MachineCost />}
    {screen === 17 && <MachineOee />}
    {screen === 18 && <MachinePerformance />}
    {screen === 19 && <MachineHistory />}
    {screen === 20 && <MachineAnalytics />}
  </main>}</AppShell>;
}
