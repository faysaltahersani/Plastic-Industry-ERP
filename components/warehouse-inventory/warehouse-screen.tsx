"use client";

import { AppShell } from "@/components/layout/app-shell";
import type { WarehouseScreen as Screen } from "./warehouse-data";
import { WarehouseHeader } from "./warehouse-shared";
import { BinManagement, InventoryDashboard, StockOverview, WarehouseDetails, WarehouseForm, WarehouseList, WarehouseZones } from "./warehouse-master-pages";
import { StockFamilyPage } from "./warehouse-stock-pages";
import { StockAdjustment, StockIssue, StockReceive, StockTransfer, TransferDetails } from "./warehouse-movement-pages";
import { BatchTracking, LotTracking, PhysicalInventory, SerialTracking, StockCount, StockLedger } from "./warehouse-control-pages";
import { AgingAnalysis, DeadStock, InventoryAnalytics, LowStock, ReorderLevel, StockValuation } from "./warehouse-analysis-pages";

export function WarehouseScreen({ screen, code, edit = false }: { screen: Screen; code?: string; edit?: boolean }) {
  return <AppShell section="warehouse">{(notify) => <main className="main-content procurement-main production-main planning-main machine-main warehouse-main" id="main-content"><WarehouseHeader screen={screen} notify={notify} code={code} edit={edit} />
    {screen === 1 && <InventoryDashboard />}{screen === 2 && <WarehouseList notify={notify} />}{screen === 3 && <WarehouseForm notify={notify} edit={edit} code={code} />}{screen === 4 && <WarehouseDetails code={code} />}{screen === 5 && <WarehouseZones />}{screen === 6 && <BinManagement notify={notify} />}{screen === 7 && <StockOverview notify={notify} />}
    {screen >= 8 && screen <= 13 && <StockFamilyPage screen={screen} />}
    {screen === 14 && <StockReceive />}{screen === 15 && <StockIssue />}{screen === 16 && <StockTransfer />}{screen === 17 && <TransferDetails />}{screen === 18 && <StockAdjustment />}
    {screen === 19 && <StockCount notify={notify} />}{screen === 20 && <PhysicalInventory />}{screen === 21 && <BatchTracking />}{screen === 22 && <LotTracking />}{screen === 23 && <SerialTracking notify={notify} />}{screen === 24 && <StockLedger notify={notify} />}
    {screen === 25 && <StockValuation />}{screen === 26 && <ReorderLevel notify={notify} />}{screen === 27 && <LowStock notify={notify} />}{screen === 28 && <DeadStock notify={notify} />}{screen === 29 && <AgingAnalysis />}{screen === 30 && <InventoryAnalytics />}
  </main>}</AppShell>;
}
