"use client";

import { AppShell } from "@/components/layout/app-shell";
import type { ProductionScreen as ProductionScreenNumber } from "./production-data";
import { ProductionHeader } from "./production-shared";
import { CreateProductionOrder, MaterialIssue, MaterialIssueDetails, MaterialRequirement, MaterialReturn, ProductionApproval, ProductionCalendar, ProductionDashboard, ProductionOrderDetails, ProductionOrderList, ProductionSchedule } from "./production-orders-pages";
import { BatchDetails, ByProductProduction, FinishedGoodsProduction, ProductionAdjustment, ProductionBatchList, ProductionEntry, ProductionProgress, ProductionQc, ProductionRejection, ReworkEntry, ScrapEntry, WipDashboard, WipDetails } from "./production-floor-pages";
import { DailyProductionReport, LaborCost, MachineCost, OverheadAllocation, ProductionAnalytics, ProductionClosing, ProductionCost, ProductionEfficiency, ProductionHistory, ProductionVariance, ShiftProductionReport } from "./production-cost-pages";

interface ProductionScreenProps {
  screen: ProductionScreenNumber;
  orderCode?: string;
  batchCode?: string;
  wipCode?: string;
}

export function ProductionScreen(props: ProductionScreenProps) {
  return <AppShell section="production">{(notify) => <main className="main-content procurement-main production-main" id="main-content"><ProductionHeader screen={props.screen} notify={notify} />
    {props.screen === 1 && <ProductionDashboard />}
    {props.screen === 2 && <ProductionOrderList notify={notify} />}
    {props.screen === 3 && <CreateProductionOrder />}
    {props.screen === 4 && <ProductionOrderDetails code={props.orderCode} />}
    {props.screen === 5 && <ProductionApproval />}
    {props.screen === 6 && <ProductionSchedule />}
    {props.screen === 7 && <ProductionCalendar notify={notify} />}
    {props.screen === 8 && <MaterialRequirement />}
    {props.screen === 9 && <MaterialIssue />}
    {props.screen === 10 && <MaterialIssueDetails />}
    {props.screen === 11 && <MaterialReturn />}
    {props.screen === 12 && <ProductionBatchList notify={notify} />}
    {props.screen === 13 && <BatchDetails code={props.batchCode} />}
    {props.screen === 14 && <ProductionEntry />}
    {props.screen === 15 && <ProductionProgress />}
    {props.screen === 16 && <WipDashboard notify={notify} />}
    {props.screen === 17 && <WipDetails code={props.wipCode} />}
    {props.screen === 18 && <FinishedGoodsProduction />}
    {props.screen === 19 && <ByProductProduction />}
    {props.screen === 20 && <ScrapEntry />}
    {props.screen === 21 && <ReworkEntry />}
    {props.screen === 22 && <ProductionQc />}
    {props.screen === 23 && <ProductionRejection notify={notify} />}
    {props.screen === 24 && <ProductionAdjustment />}
    {props.screen === 25 && <ProductionCost />}
    {props.screen === 26 && <LaborCost />}
    {props.screen === 27 && <MachineCost />}
    {props.screen === 28 && <OverheadAllocation />}
    {props.screen === 29 && <ProductionEfficiency />}
    {props.screen === 30 && <ProductionVariance />}
    {props.screen === 31 && <ProductionHistory notify={notify} />}
    {props.screen === 32 && <ProductionClosing />}
    {props.screen === 33 && <DailyProductionReport />}
    {props.screen === 34 && <ShiftProductionReport />}
    {props.screen === 35 && <ProductionAnalytics />}
  </main>}</AppShell>;
}
