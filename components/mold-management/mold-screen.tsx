"use client";

import { AppShell } from "@/components/layout/app-shell";
import type { MoldScreen as MoldScreenNumber } from "./mold-data";
import { MoldHeader } from "./mold-shared";
import { CavityManagement, MoldAllocation, MoldAnalytics, MoldCost, MoldDashboard, MoldDetails, MoldForm, MoldHistory, MoldLifecycle, MoldList, MoldMaintenance, MoldPerformance, MoldRepair, MoldTypes, MoldUsage } from "./mold-pages";

export function MoldScreen({ screen, recordCode, edit = false }: { screen: MoldScreenNumber; recordCode?: string; edit?: boolean }) {
  return <AppShell section="molds">{(notify) => <main className="main-content procurement-main production-main planning-main machine-main mold-main" id="main-content"><MoldHeader screen={screen} notify={notify} recordCode={recordCode} />
    {screen === 1 && <MoldDashboard notify={notify} />}
    {screen === 2 && <MoldList notify={notify} />}
    {screen === 3 && <MoldForm edit={edit} code={recordCode} notify={notify} />}
    {screen === 4 && <MoldDetails code={recordCode} />}
    {screen === 5 && <MoldTypes />}
    {screen === 6 && <CavityManagement notify={notify} />}
    {screen === 7 && <MoldAllocation />}
    {screen === 8 && <MoldUsage />}
    {screen === 9 && <MoldLifecycle />}
    {screen === 10 && <MoldMaintenance />}
    {screen === 11 && <MoldRepair />}
    {screen === 12 && <MoldCost />}
    {screen === 13 && <MoldHistory />}
    {screen === 14 && <MoldPerformance />}
    {screen === 15 && <MoldAnalytics />}
  </main>}</AppShell>;
}
