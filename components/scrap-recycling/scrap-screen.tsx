"use client";

import { AppShell } from "@/components/layout/app-shell";
import type { ScrapMetric, ScrapScreen as Screen } from "./scrap-data";
import { ScrapHeader, ScrapSummary } from "./scrap-shared";
import {
  RecycledMaterial,
  RecycledStock,
  RecyclingBatch,
  RecyclingProduction,
  RecyclingReports,
  ScrapAnalytics,
  ScrapCategory,
  ScrapCosting,
  ScrapDashboard,
  ScrapEntry,
  ScrapLotDetail,
  ScrapRegister,
  ScrapReuse,
  ScrapSaleDetail,
  ScrapSales,
  ScrapTransfer,
  ScrapWarehouse,
} from "./scrap-pages";

const lotSummaries: Record<string, [string, string, string, string]> = {
  "SC-2026-0148": ["PET clear", "1,240 kg", "0.4%", "Sorted"],
  "SC-2026-0145": ["HDPE natural", "860 kg", "0.7%", "Sorted"],
  "SC-2026-0141": ["PP blue", "620 kg", "0.3%", "QC released"],
  "SC-2026-0140": ["LDPE clear", "510 kg", "0.6%", "Sorted"],
  "SC-2026-0138": ["PET mixed", "3,100 kg", "2.4%", "Booked"],
  "SC-2026-0136": ["PP black", "2,360 kg", "0.5%", "Released"],
};

const saleSummaries: Record<string, [string, string, string, string]> = {
  "SS-2026-0029": ["GreenCycle Traders", "3,100 kg", "৳ 45/kg", "৳ 139,500"],
  "SS-2026-0027": ["Metro Recycle", "880 kg", "৳ 34/kg", "৳ 29,920"],
  "SS-2026-0024": ["Dhaka Polymers", "1,200 kg", "৳ 52/kg", "৳ 62,400"],
  "SS-2026-0021": ["Bengal Circular", "640 kg", "৳ 48/kg", "৳ 30,720"],
};

function detailSummary(screen: Screen, recordId?: string): ScrapMetric[] | undefined {
  if (screen === 4) {
    const [category, weight, contamination, state] = lotSummaries[recordId ?? "SC-2026-0148"] ?? lotSummaries["SC-2026-0148"]!;
    return [
      { label: "Lot", value: recordId ?? "SC-2026-0148", note: category, tone: "blue" },
      { label: "Net weight", value: weight, note: "Weighed lot", tone: "mint" },
      { label: "Contamination", value: contamination, note: "Recorded sort result", tone: "violet" },
      { label: "Current status", value: state, note: "Latest lot decision", tone: "orange" },
    ];
  }
  if (screen === 9) {
    const [buyer, weight, rate, amount] = saleSummaries[recordId ?? "SS-2026-0029"] ?? saleSummaries["SS-2026-0029"]!;
    return [
      { label: "Sale", value: recordId ?? "SS-2026-0029", note: buyer, tone: "blue" },
      { label: "Reserved scrap", value: weight, note: "Allocated lot", tone: "mint" },
      { label: "Agreed rate", value: rate, note: "Ex-warehouse", tone: "violet" },
      { label: "Sale value", value: amount, note: "Before tax", tone: "orange" },
    ];
  }
  return undefined;
}

export function ScrapRecyclingScreen({ screen, recordId }: { screen: Screen; recordId?: string }) {
  return <AppShell section="scrap">{(notify) => <main className={`main-content procurement-main production-main warehouse-main quality-main scrap-main scrap-screen-${screen}`} id="main-content">
    <ScrapHeader screen={screen} notify={notify} />
    <ScrapSummary screen={screen} items={detailSummary(screen, recordId)} />
    {screen === 1 && <ScrapDashboard notify={notify} />}
    {screen === 2 && <ScrapRegister notify={notify} />}
    {screen === 3 && <ScrapEntry />}
    {screen === 4 && <ScrapLotDetail recordId={recordId} />}
    {screen === 5 && <ScrapCategory />}
    {screen === 6 && <ScrapWarehouse />}
    {screen === 7 && <ScrapTransfer />}
    {screen === 8 && <ScrapSales notify={notify} />}
    {screen === 9 && <ScrapSaleDetail recordId={recordId} />}
    {screen === 10 && <RecycledMaterial />}
    {screen === 11 && <RecyclingBatch notify={notify} />}
    {screen === 12 && <RecyclingProduction />}
    {screen === 13 && <RecycledStock notify={notify} />}
    {screen === 14 && <ScrapReuse />}
    {screen === 15 && <ScrapCosting />}
    {screen === 16 && <ScrapAnalytics />}
    {screen === 17 && <ScrapAnalytics efficiency />}
    {screen === 18 && <RecyclingReports notify={notify} />}
  </main>}</AppShell>;
}
