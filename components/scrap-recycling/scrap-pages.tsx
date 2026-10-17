"use client";

import type { Notify } from "@/components/layout/app-shell";
import { ProductThumb } from "@/components/warehouse-inventory/warehouse-shared";
import {
  ScrapActions,
  ScrapBars,
  ScrapBottom,
  ScrapChart,
  ScrapFields,
  ScrapGallery,
  ScrapHero,
  ScrapInfo,
  ScrapNotice,
  ScrapPanel,
  ScrapProduct,
  ScrapStages,
  ScrapStatus,
  ScrapTable,
  ScrapTitle,
  ScrapToolbar,
  type ScrapRow,
} from "./scrap-shared";

const status = (value: string) => <ScrapStatus value={value} />;
const product = (name: string, code: string) => <ScrapProduct name={name} code={code} />;

const scrapGallery: Array<[string, string, string]> = [
  ["PET clear bottle rejects", "SC-PET-CLR", "/scrap-recycling/scrap/SC-2026-0148"],
  ["HDPE natural purge", "SC-HDPE-NAT", "/scrap-recycling/scrap/SC-2026-0145"],
  ["PP blue crate runners", "SC-PP-BL", "/scrap-recycling/scrap/SC-2026-0141"],
  ["LDPE film trim", "SC-LDPE-FILM", "/scrap-recycling/scrap/SC-2026-0140"],
];

const recycledGallery: Array<[string, string, string]> = [
  ["PP black regrind", "RM-RPP-BLK", "/scrap-recycling/materials?grade=RM-RPP-BLK"],
  ["rPET clear pellets", "RM-RPET-CLR", "/scrap-recycling/materials?grade=RM-RPET-CLR"],
  ["HDPE blue regrind", "RM-RHDPE-BL", "/scrap-recycling/materials?grade=RM-RHDPE-BL"],
  ["PP blue crate runners", "SC-PP-BL", "/scrap-recycling/materials?grade=SC-PP-BL"],
];

const commonBottom = (view: string, next: string, second = "Gazipur", third = "Batch linked"): Array<[string, string, string]> => [
  ["View", view, "Scrap workspace"],
  ["Facility", second, "Plant network"],
  ["Traceability", third, "Source records linked"],
  ["Next step", next, "Reviewer action"],
];

export function ScrapDashboard({ notify }: { notify: Notify }) {
  const rows: ScrapRow[] = [
    { href: "/scrap-recycling/scrap/SC-2026-0148", cells: [product("PET clear bottle rejects", "SC-PET-CLR · BM-04 · Gazipur"), "BM-04 · PET bottle", "1,240 kg", "Recycle", status("Sorted")] },
    { href: "/scrap-recycling/scrap/SC-2026-0145", cells: [product("HDPE natural purge", "SC-HDPE-NAT · BM-02 · Gazipur"), "BM-02 · HDPE can", "860 kg", "Recycle", status("Sorted")] },
    { href: "/scrap-recycling/scrap/SC-2026-0141", cells: [product("PP blue crate runners", "SC-PP-BL · IM-11 · Narayanganj"), "IM-11 · crate", "620 kg", "Reuse", status("Released")] },
    { href: "/scrap-recycling/scrap/SC-2026-0138", cells: [product("PET mixed flakes", "SC-PET-MIX · Sorting line"), "PET sorting", "3,100 kg", "Sale", status("Booked")] },
  ];
  return <>
    <div className="quality-primary-grid scrap-primary-grid">
      <ScrapPanel><ScrapTitle title="Recovery flow" action="View analytics" href="/scrap-recycling/analytics/efficiency" /><ScrapHero image="/warehouse/receiving-dock.png" title="From factory scrap to reusable resin" note="Production rejects are weighed, sorted, processed, quality checked and returned to approved non-food applications." /><ScrapStages labels={["Capture scrap", "Sort & weigh", "Recycle / sell", "QC release"]} /><ScrapInfo items={[["Generated", "18,600 kg"], ["To recycling", "13,000 kg"], ["Output", "12,400 kg"], ["Sold", "3,100 kg"], ["Unprocessed", "2,500 kg"], ["Process loss", "600 kg"]]} /></ScrapPanel>
      <ScrapPanel><ScrapTitle title="Scrap source mix" /><ScrapBars items={[["PET bottles", "8.4 t", 100], ["HDPE cans", "5.1 t", 61], ["PP injection", "3.1 t", 37], ["Film trim", "2.0 t", 24]]} /><ScrapActions items={[["PET clear grade", "RB-2026-0052 queued for release", "Today"], ["Mixed PET sale", "GreenCycle pickup planned", "09 Oct"], ["PP blue runners", "Regrind available for crate BOM", "Ready"]]} /></ScrapPanel>
    </div>
    <div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Material stream in review" /><ScrapTable headers={["SCRAP / IMAGE", "SOURCE", "WEIGHT", "ROUTE", "STATUS"]} rows={rows} /></ScrapPanel><ScrapPanel><ScrapTitle title="Seven-day recovery yield" /><ScrapChart labels={["01", "02", "03", "04", "05", "06", "07"]} values={[72, 78, 75, 81, 80, 84, 88]} displayValues={["93.8", "94.4", "94.1", "94.8", "94.7", "95.1", "95.4"]} /><ScrapNotice>Yield = quality-released output ÷ weighed recycling input.</ScrapNotice></ScrapPanel></div>
    <ScrapBottom items={[["Scrap in stock", "2.5 t", "Current-month balance"], ["Batch in process", "RB-0052", "PET clear"], ["Reuse gate", "QC release", "BOM limit applies"], ["Sale dispatch", "09 Oct", "GreenCycle Traders"]]} />
  </>;
}

const scrapLots = [
  ["SC-2026-0148", "PET clear bottle rejects", "SC-PET-CLR · BM-04 · Gazipur", "BM-04 · 06 Oct", "SC-GZ-01", "1,240 kg", "Recycle", "Sorted"],
  ["SC-2026-0145", "HDPE natural purge", "SC-HDPE-NAT · BM-02 · Gazipur", "BM-02 · 06 Oct", "SC-GZ-02", "860 kg", "Recycle", "Sorted"],
  ["SC-2026-0141", "PP blue crate runners", "SC-PP-BL · IM-11 · Narayanganj", "IM-11 · 05 Oct", "SC-NY-03", "620 kg", "Internal reuse", "QC released"],
  ["SC-2026-0140", "LDPE film trim", "SC-LDPE-FILM · EX-03 · Gazipur", "EX-03 · 05 Oct", "SC-GZ-04", "510 kg", "Recycle", "Sorted"],
  ["SC-2026-0138", "PET mixed flakes", "SC-PET-MIX · Sorting line · Gazipur", "Sorting line · 04 Oct", "SC-GZ-05", "3,100 kg", "Scrap sale", "Booked"],
  ["SC-2026-0136", "PP black regrind", "RM-RPP-BLK · Recycling line RC-02", "RC-02 · 04 Oct", "RM-RC-02", "2,360 kg", "Recycled stock", "Released"],
] as const;

export function ScrapRegister({ notify }: { notify: Notify }) {
  const rows: ScrapRow[] = scrapLots.map(([id, name, code, source, bin, weight, route, state]) => ({ href: `/scrap-recycling/scrap/${id}`, cells: [product(name, code), source, bin, weight, route, status(state)] }));
  return <><ScrapPanel><ScrapTitle title="Scrap lot register" action="View lot details" href="/scrap-recycling/scrap/SC-2026-0148" /><ScrapToolbar placeholder="Search scrap ID, source order or material..." notify={notify} /><ScrapTable headers={["SCRAP LOT / PHOTO", "SOURCE", "WAREHOUSE BIN", "NET WEIGHT", "DISPOSITION", "STATUS"]} rows={rows} /></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Disposition by weight" /><ScrapBars items={[["Recycling queue", "13.0 t", 100], ["Sale allocation", "3.1 t", 24], ["Unprocessed", "2.5 t", 19]]} /><ScrapNotice>A lot cannot be sold and consumed by recycling at the same time.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Recent lot activity" /><ScrapActions items={[["SC-2026-0148 · PET clear", "Weighed and segregated in SC-GZ-01", "07 Oct"], ["SC-2026-0145 · HDPE natural", "Transferred from BM-02 line", "06 Oct"], ["SC-2026-0141 · PP blue", "QA-approved regrind route", "05 Oct"], ["SC-2026-0138 · mixed PET", "Sales order linked", "04 Oct"]]} /></ScrapPanel></div><ScrapBottom items={[["Latest lot", "SC-0148", "PET clear rejects"], ["Weight control", "Scale GZ-03", "Calibrated"], ["Dispositions", "3 routes", "Recycle, reuse, sale"], ["Warehouse", "2 active", "Gazipur + Narayanganj"]]} /></>;
}

export function ScrapEntry() {
  return <><div className="quality-primary-grid scrap-primary-grid"><ScrapPanel><ScrapTitle title="Production and material source" /><ScrapFields fields={[["Source order", "PO-PROD-2026-0148"], ["Production batch", "BAT-2026-0148-A"], ["Machine / line", "BM-04 · Gazipur Line 4"], ["Scrap category", "PET clear bottle rejects"], ["Reason", "Start-up and trim rejects"], ["Recorded by", "Shift A · R. Hasan"], ["Generated date", "07 Oct 2026"], ["Scale ticket", "GZ-SC-1007-018"]]} /><ScrapNotice>The source batch links this scrap to its finished-goods genealogy.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Scrap photo and weighment" /><div className="scrap-photo-frame"><ProductThumb name="PET clear bottle rejects" /></div><ScrapInfo items={[["Gross", "1,272 kg"], ["Tare", "32 kg"], ["Net weight", "1,240 kg"], ["Container", "Cage C-18"], ["Proposed bin", "SC-GZ-01"], ["Quality", "Pending sort"]]} /></ScrapPanel></div><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Segregation and route" /><ScrapStages labels={["Production entry", "Weight capture", "Sorting check", "Warehouse receipt"]} /><ScrapFields fields={[["Color class", "Clear"], ["Contamination", "Below 1%"], ["Moisture", "Dry"], ["Disposition", "Internal recycling"]]} /><ScrapNotice>Mixed or contaminated PET is routed to sale or quarantine, not clear regrind.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Required checks before posting" /><ScrapActions items={[["Source order confirmed", "PO-PROD-2026-0148 matches machine", "Done"], ["Scale ticket attached", "Gross, tare and net reconciled", "Done"], ["Category and color checked", "Clear PET separate from mixed-color scrap", "Pending"], ["Warehouse bin reserved", "SC-GZ-01 has available capacity", "Ready"]]} /></ScrapPanel></div><ScrapBottom items={[["Source batch", "BAT-0148-A", "Traceable"], ["Weighment", "1,240 kg", "Scale GZ-03"], ["Segregation", "PET clear", "QC check due"], ["Next step", "Receive bin", "SC-GZ-01"]]} /></>;
}

type LotDetail = { name: string; category: string; weight: string; contamination: string; source: string; bin: string; cause: string; batch: string; image: string; };
const lotDetails: Record<string, LotDetail> = {
  "SC-2026-0148": { name: "PET Water Bottle 500 ml · clear rejects", category: "PET clear", weight: "1,240 kg", contamination: "0.4%", source: "BM-04", bin: "SC-GZ-01", cause: "Start-up / trim", batch: "BAT-2026-0148-A", image: "/products/pet-bottle.png" },
  "SC-2026-0145": { name: "HDPE Chemical Can 5L · natural purge", category: "HDPE natural", weight: "860 kg", contamination: "0.7%", source: "BM-02", bin: "SC-GZ-02", cause: "Color change purge", batch: "BAT-2026-0145-B", image: "/products/chemical-can.png" },
  "SC-2026-0141": { name: "Blue Industrial Crate · runners", category: "PP blue", weight: "620 kg", contamination: "0.3%", source: "IM-11", bin: "SC-NY-03", cause: "Runner trim", batch: "BAT-2026-0141-C", image: "/products/storage-crate.png" },
  "SC-2026-0140": { name: "LDPE Stretch Film · edge trim", category: "LDPE clear", weight: "510 kg", contamination: "0.6%", source: "EX-03", bin: "SC-GZ-04", cause: "Edge trim", batch: "BAT-2026-0140-A", image: "/products/stretch-film.png" },
  "SC-2026-0138": { name: "Mixed-color PET scrap flakes", category: "PET mixed", weight: "3,100 kg", contamination: "2.4%", source: "Sorting line", bin: "SC-GZ-05", cause: "Mixed collection", batch: "SORT-2026-0138", image: "/raw-materials/recycled-sprite.png" },
  "SC-2026-0136": { name: "PP black recycled regrind", category: "PP black", weight: "2,360 kg", contamination: "0.5%", source: "RC-02", bin: "RM-RC-02", cause: "Recycling output", batch: "RB-2026-0051", image: "/raw-materials/recycled-sprite.png" },
};

export function ScrapLotDetail({ recordId = "SC-2026-0148" }: { recordId?: string }) {
  const lot = lotDetails[recordId] ?? lotDetails["SC-2026-0148"]!;
  return <><ScrapPanel><ScrapTitle title={`${lot.category} scrap · lot ${recordId}`} action="View source order" /><ScrapHero image={lot.image} title={lot.name} note={`${lot.source} · Gazipur Plant · ${lot.batch} · generated 07 Oct 2026`} /><ScrapInfo items={[["Scrap category", lot.category], ["Source batch", lot.batch], ["Cause", lot.cause], ["Recorded by", "R. Hasan"], ["Bin", lot.bin], ["Scale ticket", `GZ-${recordId.slice(-4)}`]]} /></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Lot movement and decisions" /><ScrapActions items={[["07 Oct 09:42 · Scrap captured", "Gross and tare reconciled", lot.weight], ["07 Oct 10:06 · Sorting complete", `${lot.category}; contamination ${lot.contamination}`, "Passed"], ["07 Oct 10:20 · Warehouse receipt", `${lot.bin} reserved`, "Received"], ["08 Oct · Batch allocation", "Recycling batch planned", "Pending"]]} /><ScrapNotice>Lot identity remains traceable after shredding through its recycling batch.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Material identity" /><div className="scrap-photo-frame compact"><ProductThumb name={lot.name} src={lot.image} /></div><ScrapInfo items={[["Polymer", lot.category.split(" ")[0] ?? "PET"], ["Color", lot.category.split(" ")[1] ?? "Clear"], ["Food contact", "Not approved"], ["Route", "Industrial regrind"], ["Sale blocked", "Allocated internally"], ["Sample", `SC-QC-${recordId.slice(-4)}`]]} /></ScrapPanel></div><ScrapBottom items={[["Source machine", lot.source, "Production linked"], ["Warehouse bin", lot.bin, lot.weight], ["Net weight", lot.weight, `Contamination ${lot.contamination}`], ["Linked batch", "RB-0052", "Planned"]]} /></>;
}

export function ScrapCategory() {
  const rows: ScrapRow[] = [
    { cells: ["PET clear", "PET", "≤ 1.0%", "Separate caps / labels", "Industrial rPET"] },
    { cells: ["HDPE natural", "HDPE", "≤ 1.5%", "No colored purge", "Regrind"] },
    { cells: ["PP blue", "PP", "≤ 2.0%", "Keep runners dry", "Crate reuse"] },
    { cells: ["LDPE clear", "LDPE", "≤ 1.5%", "No printed film", "Film blend"] },
    { cells: ["Mixed-color PET", "PET", "≤ 3.0%", "Separate by grade", "Sale only"] },
  ];
  return <><ScrapPanel><ScrapTitle title="Scrap streams and product references" /><ScrapGallery items={scrapGallery} /><ScrapNotice>Each category maps to a polymer family, color group and approved downstream use.</ScrapNotice></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Category rules" /><ScrapTable headers={["CATEGORY", "POLYMER", "MAX CONTAMINATION", "SORT RULE", "APPROVED ROUTE"]} rows={rows} /></ScrapPanel><ScrapPanel><ScrapTitle title="Classification controls" /><ScrapActions items={[["Color segregation", "Clear PET protected from blue and green", "Required"], ["Chemical residue", "Unknown containers quarantined", "Required"], ["Food-contact restriction", "Regrind assigned to approved non-food use", "Active"]]} /><ScrapNotice>Reuse limits are enforced by the approved product BOM.</ScrapNotice></ScrapPanel></div><ScrapBottom items={[["Polymer groups", "5", "PET, PE, PP, film"], ["Color grades", "4", "Clear, natural, blue, mixed"], ["Quarantine rule", "Mandatory", "Unknown origin"], ["Approval owner", "QA + EHS", "Category revisions"]]} /></>;
}

export function ScrapWarehouse() {
  const rows: ScrapRow[] = [
    { cells: ["SC-GZ-01", product("PET clear bottle rejects", "SC-PET-CLR · BM-04 · Gazipur"), "SC-2026-0148", "1,240 kg", "2,000 kg", status("Available")] },
    { cells: ["SC-GZ-02", product("HDPE natural purge", "SC-HDPE-NAT · BM-02 · Gazipur"), "SC-2026-0145", "860 kg", "1,500 kg", status("Available")] },
    { cells: ["SC-GZ-05", product("PET mixed flakes", "SC-PET-MIX · Sorting line · Gazipur"), "SC-2026-0138", "3,100 kg", "3,500 kg", status("Near limit")] },
  ];
  return <><div className="quality-primary-grid scrap-primary-grid"><ScrapPanel><ScrapTitle title="Segregated storage" /><ScrapHero image="/warehouse/raw-storage.png" title="Gazipur scrap warehouse" note="Dedicated polymer and color zones with weighed receipt, hold status and dispatch controls." /><ScrapInfo items={[["Warehouse", "SC-GZ"], ["Zones", "5"], ["Active bins", "18"], ["Capacity", "22 t"], ["Occupied", "5.9 t"], ["Quarantine", "SC-GZ-Q"]]} /></ScrapPanel><ScrapPanel><ScrapTitle title="Bin occupancy" /><ScrapBars items={[["SC-GZ-01 · PET", "1.24 t", 74], ["SC-GZ-02 · HDPE", "0.86 t", 62], ["SC-GZ-04 · film", "0.51 t", 55], ["SC-GZ-05 · mixed", "3.10 t", 88]]} /><ScrapNotice>Different polymer and color grades never share the same bin.</ScrapNotice></ScrapPanel></div><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Warehouse bin register" /><ScrapTable headers={["BIN", "MATERIAL", "LOT", "WEIGHT", "CAPACITY", "STATUS"]} rows={rows} /></ScrapPanel><ScrapPanel><ScrapTitle title="Upcoming movement" /><ScrapActions items={[["SC-GZ-05 · mixed PET", "Buyer collection 09 Oct", "Booked"], ["SC-GZ-01 · clear PET", "RC-01 recycling allocation", "08 Oct"], ["SC-NY-03 · PP blue", "Regrind return to production", "Ready"]]} /></ScrapPanel></div><ScrapBottom items={[["Location", "Gazipur", "SC-GZ"], ["Occupied", "5.9 t", "27% of capacity"], ["Reserved", "3.1 t", "Scrap sale"], ["Near limit", "2 bins", "Action due"]]} /></>;
}

export function ScrapTransfer() {
  return <><div className="quality-primary-grid scrap-primary-grid"><ScrapPanel><ScrapTitle title="Transfer request" /><ScrapFields fields={[["Transfer number", "ST-2026-0064"], ["Scrap lot", "SC-2026-0148"], ["From warehouse", "SC-GZ / Bin 01"], ["To location", "RC-01 feed staging"], ["Material grade", "PET clear"], ["Planned net", "1,240 kg"], ["Transport unit", "Cage C-18"], ["Requested by", "Recycling supervisor"]]} /><ScrapNotice>Receiving weight variance beyond 1% requires supervisor approval.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Material and route" /><div className="scrap-photo-frame"><ProductThumb name="PET mixed flakes" /></div><ScrapStages labels={["Reserve lot", "Pick & weigh", "Transit", "Receive"]} /><ScrapInfo items={[["Source scale", "GZ-SC-03"], ["Destination scale", "RC-01-S02"], ["Vehicle", "Internal forklift"], ["Departure", "08 Oct · 08:00"]]} /></ScrapPanel></div><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Weight reconciliation" /><ScrapTable headers={["CHECKPOINT", "GROSS", "TARE", "NET", "STATUS"]} rows={[{ cells: ["Source issue", "1,272 kg", "32 kg", "1,240 kg", status("Ready")] }, { cells: ["Destination receipt", "—", "—", "Pending", status("Awaiting")] }]} /><ScrapNotice>The destination bin receives the same lot ID after accepted weighment.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Release checks" /><ScrapActions items={[["Category segregation", "PET clear only", "Passed"], ["QA status", "Sorting sample approved", "Passed"], ["Bin reservation", "RC-01 feed staging", "Reserved"], ["Transfer authorization", "Warehouse lead review", "Pending"]]} /></ScrapPanel></div><ScrapBottom items={[["Source", "SC-GZ-01", "Gazipur"], ["Destination", "RC-01", "Recycling feed"], ["Weight tolerance", "± 1%", "Supervisor gate"], ["Expected receipt", "08 Oct", "Morning shift"]]} /></>;
}

const sales = [
  ["SS-2026-0029", "GreenCycle Traders", "PET mixed flakes", "SC-PET-MIX · Sorting line · Gazipur", "3,100 kg", "৳ 45/kg", "৳ 139,500", "09 Oct", "Booked"],
  ["SS-2026-0027", "Metro Recycle", "LDPE film trim", "SC-LDPE-FILM · EX-03 · Gazipur", "880 kg", "৳ 34/kg", "৳ 29,920", "06 Oct", "Dispatched"],
  ["SS-2026-0024", "Dhaka Polymers", "PP blue crate runners", "SC-PP-BL · IM-11 · Narayanganj", "1,200 kg", "৳ 52/kg", "৳ 62,400", "03 Oct", "Closed"],
  ["SS-2026-0021", "Bengal Circular", "HDPE natural purge", "SC-HDPE-NAT · BM-02 · Gazipur", "640 kg", "৳ 48/kg", "৳ 30,720", "30 Sep", "Closed"],
] as const;

export function ScrapSales({ notify }: { notify: Notify }) {
  const rows: ScrapRow[] = sales.map(([id, buyer, name, code, weight, rate, total, pickup, state]) => ({ href: `/scrap-recycling/sales/${id}`, cells: [`${id} · ${buyer}`, product(name, code), weight, rate, total, pickup, status(state)] }));
  return <><ScrapPanel><ScrapTitle title="Scrap sale orders" action="Open sale" href="/scrap-recycling/sales/SS-2026-0029" /><ScrapToolbar placeholder="Search sale number, buyer or scrap lot..." notify={notify} filters={["All buyers", "Open orders"]} /><ScrapTable headers={["SALE / BUYER", "MATERIAL / PHOTO", "WEIGHT", "UNIT RATE", "TOTAL", "PICKUP", "STATUS"]} rows={rows} /></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Sale eligibility" /><ScrapStages labels={["QA classify", "Approve buyer", "Issue gate pass", "Invoice"]} /><ScrapActions items={[["Mixed PET lot SC-2026-0138", "Approved for external sale", "Ready"], ["Buyer KYC and trade licence", "GreenCycle Traders active", "Verified"], ["Dispatch scale", "Gross/tare at gate required", "Pending"]]} /><ScrapNotice>A sale-allocated lot is blocked from recycling production.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Buyer and grade mix" /><ScrapBars items={[["Mixed-color PET", "3.10 t", 100], ["LDPE printed film", "0.88 t", 28], ["PP mixed runners", "1.20 t", 39]]} /><ScrapInfo items={[["Active buyers", "8"], ["Open dispatches", "3"], ["Unbilled sales", "2"]]} /></ScrapPanel></div><ScrapBottom items={[["Open order", "SS-0029", "GreenCycle"], ["Dispatch", "09 Oct", "Gate pass due"], ["Reserved lot", "SC-0138", "3,100 kg"], ["Invoice", "After weighment", "৳ 139,500"]]} /></>;
}

type SaleDetail = { buyer: string; material: string; lot: string; weight: string; rate: string; amount: string; pickup: string; image: string; bin: string; };
const saleDetails: Record<string, SaleDetail> = {
  "SS-2026-0029": { buyer: "GreenCycle Traders", material: "Mixed-color PET scrap flakes", lot: "SC-2026-0138", weight: "3,100 kg", rate: "৳ 45/kg", amount: "৳ 139,500", pickup: "09 Oct", image: "/raw-materials/recycled-sprite.png", bin: "SC-GZ-05" },
  "SS-2026-0027": { buyer: "Metro Recycle", material: "LDPE film trim", lot: "SC-2026-0140", weight: "880 kg", rate: "৳ 34/kg", amount: "৳ 29,920", pickup: "06 Oct", image: "/products/stretch-film.png", bin: "SC-GZ-04" },
  "SS-2026-0024": { buyer: "Dhaka Polymers", material: "PP blue crate runners", lot: "SC-2026-0141", weight: "1,200 kg", rate: "৳ 52/kg", amount: "৳ 62,400", pickup: "03 Oct", image: "/products/storage-crate.png", bin: "SC-NY-03" },
  "SS-2026-0021": { buyer: "Bengal Circular", material: "HDPE natural purge", lot: "SC-2026-0145", weight: "640 kg", rate: "৳ 48/kg", amount: "৳ 30,720", pickup: "30 Sep", image: "/products/chemical-can.png", bin: "SC-GZ-02" },
};

export function ScrapSaleDetail({ recordId = "SS-2026-0029" }: { recordId?: string }) {
  const sale = saleDetails[recordId] ?? saleDetails["SS-2026-0029"]!;
  return <><ScrapPanel><ScrapTitle title={`Buyer order · ${recordId}`} action="View buyer" /><ScrapHero image={sale.image} title={sale.material} note={`${sale.buyer} · lot ${sale.lot} · ${sale.bin} · pickup ${sale.pickup} 2026`} /><ScrapInfo items={[["Buyer contact", "S. Rahman"], ["Payment", "Bank transfer"], ["Order date", "07 Oct 2026"], ["Pickup gate", "Gazipur Gate 2"], ["Warehouse bin", sale.bin], ["Status", "Booked"]]} /></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Sale lines and settlement" /><ScrapTable headers={["MATERIAL / LOT", "QUANTITY", "RATE", "AMOUNT", "STATUS"]} rows={[{ cells: [product(sale.material, `${sale.lot} · ${sale.bin}`), sale.weight, sale.rate, sale.amount, status("Reserved")] }]} /><ScrapInfo items={[["Subtotal", sale.amount], ["Tax treatment", "Per invoice"], ["Payment status", "Awaiting dispatch"]]} /><ScrapNotice>Final invoice quantity uses dispatch scale net weight.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Dispatch and compliance" /><ScrapStages labels={["Buyer order", "Lot reservation", "Gate pass", "Invoice"]} /><ScrapActions items={[["Lot classification", "Sale route approved", "Done"], ["Trade licence", "Buyer document current", "Verified"], ["Truck and gate pass", "Vehicle details requested", "Pending"], ["Outbound weighment", "At Gate 2 on pickup", "Pending"]]} /></ScrapPanel></div><ScrapBottom items={[["Reserved bin", sale.bin, sale.material], ["Pickup", sale.pickup, "Gazipur Gate 2"], ["Value", sale.amount, "Before tax"], ["Invoice basis", "Dispatch net", "Scale verified"]]} /></>;
}

export function RecycledMaterial() {
  const rows: ScrapRow[] = [
    { cells: [product("rPET clear pellets", "RM-RPET-CLR · Batch RB-2026-0052"), "Clear pellets", "IV 0.76", "Natural", "Industrial trays", status("Released")] },
    { cells: [product("PP black regrind", "RM-RPP-BLK · Recycling line RC-02"), "Pellets", "MFI 8.2", "Black", "Industrial fittings", status("Released")] },
    { cells: [product("HDPE blue regrind", "RM-RHDPE-BL · Recycling line RC-01"), "Regrind", "MFI 0.7", "Blue", "HDPE crates", status("QC hold")] },
    { cells: [product("PP blue crate runners", "SC-PP-BL · IM-11 · Narayanganj"), "Flake", "MFI 12.4", "Blue", "PP crates", status("Released")] },
  ];
  return <><ScrapPanel><ScrapTitle title="Recycled resin catalog" /><ScrapGallery items={recycledGallery} /><ScrapNotice>Regrind identity includes polymer, color, source batch, processing route and QC grade.</ScrapNotice></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Material specifications" /><ScrapTable headers={["GRADE / PHOTO", "FORM", "MFI / IV", "COLOR", "APPROVED USE", "STATUS"]} rows={rows} /></ScrapPanel><ScrapPanel><ScrapTitle title="Quality and reuse limits" /><ScrapActions items={[["rPET clear pellets", "Moisture and IV approved for non-food trays", "Released"], ["PP blue regrind", "Crate BOM allows up to 15% blend", "Approved"], ["HDPE blue regrind", "Color dispersion retest required", "On hold"]]} /><ScrapNotice>A recycled grade cannot be selected in a BOM without a released QC specification.</ScrapNotice></ScrapPanel></div><ScrapBottom items={[["Current release", "RM-RPET-CLR", "4,760 kg"], ["Grade owner", "Material QA", "Specification control"], ["Food contact", "Restricted", "Use approvals apply"], ["BOM link", "9 products", "Limit by grade"]]} /></>;
}

export function RecyclingBatch({ notify }: { notify: Notify }) {
  const rows: ScrapRow[] = [
    { cells: ["RB-2026-0052 · PET clear", product("rPET clear pellets", "RM-RPET-CLR · Batch RB-2026-0052"), "RC-01", "5,000 kg", "4,760 kg", "95.2%", status("QC release")] },
    { cells: ["RB-2026-0051 · PP black", product("PP black regrind", "RM-RPP-BLK · Recycling line RC-02"), "RC-02", "2,500 kg", "2,360 kg", "94.4%", status("Closed")] },
    { cells: ["RB-2026-0050 · HDPE blue", product("HDPE blue regrind", "RM-RHDPE-BL · Recycling line RC-01"), "RC-01", "1,400 kg", "1,280 kg", "91.4%", status("QC hold")] },
    { cells: ["RB-2026-0049 · LDPE film", product("LDPE film trim", "SC-LDPE-FILM · EX-03 · Gazipur"), "RC-03", "1,950 kg", "1,870 kg", "95.9%", status("Closed")] },
  ];
  return <><ScrapPanel><ScrapTitle title="Recycling batch register" action="Open batch" notify={notify} /><ScrapToolbar placeholder="Search batch, line or scrap source..." notify={notify} /><ScrapTable headers={["BATCH", "OUTPUT MATERIAL / PHOTO", "LINE", "INPUT", "OUTPUT", "YIELD", "STATUS"]} rows={rows} /></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="RB-2026-0052 · input genealogy" /><ScrapTable headers={["SCRAP LOT", "SOURCE", "FEED WEIGHT", "QC SORT"]} rows={[{ cells: ["SC-2026-0148", "BM-04 bottle line", "1,240 kg", status("Passed")] }, { cells: ["SC-2026-0143", "BM-04 bottle line", "1,360 kg", status("Passed")] }, { cells: ["SC-2026-0139", "PET preform line", "1,180 kg", status("Passed")] }, { cells: ["SC-2026-0134", "PET trim sorting", "1,220 kg", status("Passed")] }]} /><ScrapNotice>Input total: 5,000 kg. Every source lot remains linked to recycled output.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Batch mass balance" /><ScrapInfo items={[["Input", "5,000 kg"], ["Released output", "4,760 kg"], ["Process loss", "240 kg"], ["Yield", "95.2%"], ["Output grade", "RM-RPET-CLR"], ["QC certificate", "RC-QC-0052"]]} /><ScrapStages labels={["Feed issue", "Shred & wash", "Extrude", "QC release"]} /></ScrapPanel></div><ScrapBottom items={[["Source lots", "4", "5,000 kg total"], ["Output", "4,760 kg", "rPET clear"], ["Loss", "240 kg", "4.8%"], ["Release", "RC-QC-0052", "Material QA"]]} /></>;
}

export function RecyclingProduction() {
  return <><div className="quality-primary-grid scrap-primary-grid"><ScrapPanel><ScrapTitle title="Live recycling line" /><ScrapHero image="/machines/film-extruder.png" title="RC-01 · PET wash and pelletizing" note="Gazipur recycling unit · Batch RB-2026-0052 · Shift A, 06:00–14:00" /><ScrapStages labels={["Sort", "Shred", "Wash & dry", "Extrude pellets"]} /><ScrapInfo items={[["Line speed", "630 kg/h"], ["Run hours", "8 h"], ["Water loop", "Filtered"], ["Filter mesh", "120 μm"], ["Operator", "M. Islam"], ["Power", "146 kWh/t"]]} /></ScrapPanel><ScrapPanel><ScrapTitle title="Process measurements" /><ScrapBars items={[["Feed consumed", "5,000 kg", 100], ["Washed flakes", "4,860 kg", 97], ["Pellets packed", "4,760 kg", 95], ["Process loss", "240 kg", 5]]} /><ScrapActions items={[["Moisture after drying", "0.18% · within internal limit", "Pass"], ["Melt filter change", "Filter 120 μm fitted at 10:20", "Done"], ["Final sample", "RC-QC-0052 sent to lab", "Pending"]]} /></ScrapPanel></div><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Shift production record" /><ScrapTable headers={["TIME", "STAGE", "INPUT", "OUTPUT", "LOSS", "OWNER"]} rows={[{ cells: ["06:00–08:00", "Sort + shred", "1,250 kg", "1,210 kg", "40 kg", "Team A"] }, { cells: ["08:00–10:00", "Wash + dry", "1,250 kg", "1,215 kg", "35 kg", "Team A"] }, { cells: ["10:00–12:00", "Extrude", "1,250 kg", "1,190 kg", "60 kg", "Team A"] }, { cells: ["12:00–14:00", "Pelletize + pack", "1,250 kg", "1,145 kg", "105 kg", "Team A"] }]} /></ScrapPanel><ScrapPanel><ScrapTitle title="Release handoff" /><ScrapActions items={[["Pellet bags sealed", "190 bags × 25 kg + 10 kg balance", "Complete"], ["QC sample collected", "IV, moisture and contamination", "In test"], ["Stock receipt", "RM-RPET-CLR bin reserved", "Pending"]]} /><ScrapNotice>Pack count and mass balance are reconciled before recycled stock receipt.</ScrapNotice></ScrapPanel></div><ScrapBottom items={[["Batch", "RB-0052", "PET clear"], ["Output pack", "4,760 kg", "190 bags + balance"], ["QC sample", "RC-QC-0052", "Lab test"], ["Next step", "Stock receipt", "After QC release"]]} /></>;
}

export function RecycledStock({ notify }: { notify: Notify }) {
  const rows: ScrapRow[] = [
    { cells: [product("rPET clear pellets", "RM-RPET-CLR · Batch RB-2026-0052"), "RB-2026-0052", "RM-RC-01", "4,760 kg", status("Released"), "0 d", "Industrial trays"] },
    { cells: [product("PP black regrind", "RM-RPP-BLK · Recycling line RC-02"), "RB-2026-0051", "RM-RC-02", "2,360 kg", status("Released"), "3 d", "Industrial fittings"] },
    { cells: [product("PP blue crate runners", "SC-PP-BL · IM-11 · Narayanganj"), "RB-2026-0048", "RM-NY-03", "1,280 kg", status("Released"), "9 d", "PP crates"] },
    { cells: [product("HDPE blue regrind", "RM-RHDPE-BL"), "RB-2026-0050", "QC-HOLD-04", "1,280 kg", status("On hold"), "2 d", "Blocked"] },
  ];
  return <><ScrapPanel><ScrapTitle title="Recycled material stock ledger" action="Open stock ledger" notify={notify} /><ScrapToolbar placeholder="Search recycled grade, batch or bin..." notify={notify} filters={["All warehouses", "QC status"]} /><ScrapTable headers={["GRADE / PHOTO", "BATCH", "BIN", "AVAILABLE", "QC", "AGE", "APPROVED USE"]} rows={rows} /></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Available stock by polymer" /><ScrapBars items={[["rPET clear", "4.76 t", 100], ["rPP black", "2.36 t", 50], ["rPP blue", "1.28 t", 27]]} /><ScrapNotice>QC-held material is excluded from available-to-promise stock.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Warehouse actions" /><ScrapActions items={[["RM-RC-01 · rPET", "Lot RB-0052 received after QC release", "Today"], ["QC-HOLD-04 · HDPE", "Color dispersion retest pending", "Open"], ["RM-NY-03 · PP blue", "Reserve for crate order", "08 Oct"]]} /><ScrapInfo items={[["Stock accuracy", "99.1%"], ["Batch trace", "100%"], ["Oldest lot", "21 days"]]} /></ScrapPanel></div><ScrapBottom items={[["Released", "8.4 t", "BOM eligible"], ["QC hold", "1.3 t", "Not allocatable"], ["Oldest lot", "21 days", "Rotate FIFO"], ["Traceability", "Batch-level", "Source scrap linked"]]} /></>;
}

export function ScrapReuse() {
  const rows: ScrapRow[] = [
    { cells: ["Blue industrial crate", product("PP blue crate runners", "SC-PP-BL · IM-11 · Narayanganj"), "15%", "12%", status("Allowed")] },
    { cells: ["Black industrial fitting", product("PP black regrind", "RM-RPP-BLK"), "20%", "18%", status("Allowed")] },
    { cells: ["Non-food PET tray", product("rPET clear pellets", "RM-RPET-CLR · Batch RB-2026-0052"), "25%", "20%", status("Allowed")] },
    { cells: ["Food-grade PET bottle", product("rPET clear pellets", "RM-RPET-CLR · Batch RB-2026-0052"), "0%", "0%", status("Blocked")] },
  ];
  return <><div className="quality-primary-grid scrap-primary-grid"><ScrapPanel><ScrapTitle title="Approved internal reuse" /><ScrapHero image="/products/storage-crate.png" title="Blue Industrial Crate · PP regrind blend" note="Product FG-PP-CRATE · BOM-005 Rev 3 · Narayanganj IM-11" /><ScrapInfo items={[["Recycled grade", "PP blue regrind"], ["Material batch", "RB-2026-0048"], ["Max blend", "15%"], ["Planned blend", "12%"], ["Virgin PP", "88%"], ["Quality gate", "Impact test pass"]]} /><ScrapNotice>Food-contact products are not included in this internal reuse approval.</ScrapNotice></ScrapPanel><ScrapPanel><ScrapTitle title="Grade and product references" /><ScrapGallery items={recycledGallery} /><ScrapStages labels={["QC release", "BOM rule", "MRP reserve", "Production issue"]} /></ScrapPanel></div><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="BOM blend allocations" /><ScrapTable headers={["PRODUCT", "RECYCLED GRADE", "MAX", "PLANNED", "STATUS"]} rows={rows} /></ScrapPanel><ScrapPanel><ScrapTitle title="Reuse control" /><ScrapActions items={[["PP regrind lot RB-0048", "1,280 kg reserved for crate run", "Ready"], ["Impact strength trial", "Last approved specimen within limit", "Passed"], ["HDPE blue regrind", "QC hold prevents BOM allocation", "Blocked"]]} /><ScrapNotice>Production issue records actual recycled share for each output batch.</ScrapNotice></ScrapPanel></div><ScrapBottom items={[["Crate BOM", "BOM-005", "Rev 3"], ["Planned blend", "12%", "Below 15% max"], ["Reserved lot", "RB-0048", "1,280 kg"], ["QC gate", "Impact test", "Passed"]]} /></>;
}

export function ScrapCosting() {
  const costRows: ScrapRow[] = [
    { cells: ["Scrap input value", "5,000 kg × ৳ 42/kg", "৳ 210,000"] },
    { cells: ["Labor", "Recycling shift", "৳ 18,000"] },
    { cells: ["Electricity", "Pelletizing line", "৳ 22,000"] },
    { cells: ["Wash and filtration", "Process consumables", "৳ 12,000"] },
    { cells: ["Packing", "Bags and labels", "৳ 5,000"] },
    { cells: ["TOTAL", "5,000 kg input", "৳ 267,000"] },
  ];
  return <><div className="quality-primary-grid scrap-primary-grid"><ScrapPanel><ScrapTitle title="RB-2026-0052 · cost build" /><ScrapTable headers={["COST ELEMENT", "BASIS", "AMOUNT"]} rows={costRows} /><ScrapInfo items={[["Recovered", "4,760 kg"], ["Process loss", "240 kg"], ["Cost / kg", "৳ 56.09"]]} /></ScrapPanel><ScrapPanel><ScrapTitle title="Recovered material" /><div className="scrap-photo-frame wide"><ProductThumb name="rPET clear pellets" /></div><ScrapInfo items={[["Grade", "RM-RPET-CLR"], ["Batch", "RB-2026-0052"], ["QC status", "Released"], ["Application", "Non-food trays"], ["Valuation", "Weighted cost"], ["Posting", "Inventory receipt"]]} /><ScrapNotice>Unit cost = total batch cost ÷ QC-released recycled output.</ScrapNotice></ScrapPanel></div><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Cost comparison" /><ScrapBars items={[["Virgin PET reference", "৳ 145/kg", 100], ["Recycled rPET cost", "৳ 56.09/kg", 39]]} /><ScrapInfo items={[["Cost difference", "৳ 88.91/kg"], ["Input salvage value", "৳ 42/kg"], ["Conversion cost", "৳ 11.40/input kg"]]} /></ScrapPanel><ScrapPanel><ScrapTitle title="Accounting handoff" /><ScrapActions items={[["Scrap input consumed", "Value relieved from scrap stock", "Posted"], ["Conversion expense", "Labor, power, wash and packing", "Allocated"], ["Recycled stock receipt", "4,760 kg at ৳ 56.09/kg", "Ready"], ["Batch close", "Finance review of loss 240 kg", "Pending"]]} /></ScrapPanel></div><ScrapBottom items={[["Cost object", "RB-0052", "PET clear"], ["Material value", "৳ 210k", "Scrap input"], ["Conversion", "৳ 57k", "Process costs"], ["Unit cost", "৳ 56.09", "Per released kg"]]} /></>;
}

export function ScrapAnalytics({ efficiency = false }: { efficiency?: boolean }) {
  if (efficiency) return <>
    <div className="quality-primary-grid scrap-primary-grid">
      <ScrapPanel>
        <ScrapTitle title="Recycling output trend" />
        <p className="scrap-panel-note">Recovered pellets and regrind as share of weighed feed</p>
        <ScrapChart labels={["01", "02", "03", "04", "05", "06", "07"]} values={[74, 78, 76, 82, 81, 88, 92]} displayValues={["93.8", "94.4", "94.1", "94.8", "94.7", "95.1", "95.4"]} />
        <ScrapInfo items={[["Input", "13.0 t"], ["Output", "12.4 t"], ["Loss", "0.6 t"]]} />
      </ScrapPanel>
      <ScrapPanel>
        <ScrapTitle title="Recycling line performance" />
        <div className="scrap-photo-frame wide scrap-efficiency-photo"><img src="/scrap-recycling/recycling-line.png" alt="Blue PET recycling line processing clear and blue plastic flakes" /></div>
        <ScrapBars items={[["RC-01 · PET", "95.2%", 95], ["RC-02 · PP", "94.4%", 94], ["RC-03 · LDPE", "95.9%", 96]]} />
        <ScrapNotice>Efficiency excludes QC-held output until its release decision.</ScrapNotice>
      </ScrapPanel>
    </div>
    <div className="quality-secondary-grid">
      <ScrapPanel>
        <ScrapTitle title="Efficiency by stage" />
        <ScrapTable headers={["STAGE", "INPUT", "OUTPUT", "LOSS", "CONTROL"]} rows={[{ cells: ["Sort and shred", "13.0 t", "12.75 t", "0.25 t", "Contamination"] }, { cells: ["Wash and dry", "12.75 t", "12.55 t", "0.20 t", "Moisture"] }, { cells: ["Extrude and filter", "12.55 t", "12.40 t", "0.15 t", "Melt screen"] }]} />
        <ScrapNotice>Mass-balance total: 13.0 t input − 0.6 t loss = 12.4 t output.</ScrapNotice>
      </ScrapPanel>
      <ScrapPanel>
        <ScrapTitle title="Improvement queue" />
        <ScrapActions items={[["PET sorting accuracy", "Clear stream contamination reduced", "Improving"], ["Wash filter change", "Scheduled at 500 operating hours", "Due soon"], ["PP grinder blades", "Inspection completed 06 Oct", "Stable"]]} />
      </ScrapPanel>
    </div>
    <ScrapBottom items={[["Total input", "13.0 t", "October"], ["Released output", "12.4 t", "After QA"], ["Recovery", "95.4%", "Target ≥ 94%"], ["Process loss", "0.6 t", "Tracked by stage"]]} />
  </>;

  const rows: ScrapRow[] = [
    { cells: ["BM-04", product("PET clear bottle rejects", "SC-PET-CLR · BM-04 · Gazipur"), "4.2 t", "2.8%", "Start-up / trim"] },
    { cells: ["BM-02", product("HDPE natural purge", "SC-HDPE-NAT · BM-02 · Gazipur"), "2.4 t", "2.3%", "Purge"] },
    { cells: ["IM-11", product("PP blue crate runners", "SC-PP-BL · IM-11 · Narayanganj"), "1.6 t", "2.1%", "Runner"] },
    { cells: ["EX-03", product("LDPE film trim", "SC-LDPE-FILM · EX-03 · Gazipur"), "1.1 t", "1.9%", "Edge trim"] },
  ];
  return <><div className="quality-primary-grid scrap-primary-grid"><ScrapPanel><ScrapTitle title="Scrap by production stream" /><p className="scrap-panel-note">October generated weight by source family</p><ScrapChart labels={["PET", "HDPE", "PP", "Film"]} values={[88, 64, 46, 34]} displayValues={["8.4 t", "5.1 t", "3.1 t", "2.0 t"]} /><ScrapInfo items={[["Production output", "820 t"], ["Scrap generated", "18.6 t"], ["Scrap rate", "2.27%"]]} /></ScrapPanel><ScrapPanel><ScrapTitle title="Reason contribution" /><ScrapBars items={[["Start-up purge", "34%", 100], ["Mold / trim", "28%", 82], ["Visual reject", "21%", 62], ["Color change", "12%", 35], ["Other", "5%", 15]]} /><ScrapNotice>Reason coding comes from the original production scrap entry.</ScrapNotice></ScrapPanel></div><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Highest-loss lines" /><ScrapTable headers={["LINE", "PRODUCT", "SCRAP", "RATE", "PRIMARY CAUSE"]} rows={rows} /></ScrapPanel><ScrapPanel><ScrapTitle title="Corrective actions" /><ScrapActions items={[["BM-04 · bottle neck trim", "Setup recipe review before next order", "Open"], ["IM-11 · runner weight", "Hot runner trial planned", "10 Oct"], ["EX-03 · film edge trim", "Guide alignment improved", "Done"]]} /><ScrapNotice>Loss is shown against production output, not recycling process input.</ScrapNotice></ScrapPanel></div><ScrapBottom items={[["Baseline output", "820 t", "Four streams"], ["Scrap rate", "2.27%", "October"], ["Top source", "BM-04", "PET bottles"], ["Action owner", "Production", "Setup review"]]} /></>;
}

export function RecyclingReports({ notify }: { notify: Notify }) {
  const rows: ScrapRow[] = [
    { cells: ["Scrap generation by line", "Source, reason and weight", "Daily", "Production", "07 Oct 08:00", status("Ready")] },
    { cells: ["Scrap warehouse ledger", "Bin, lot and movements", "Daily", "Warehouse", "07 Oct 08:05", status("Ready")] },
    { cells: ["Recycling batch mass balance", "Input, output and process loss", "Per batch", "Recycling", "07 Oct 10:30", status("Ready")] },
    { cells: ["Scrap sale and realization", "Buyer, scale and invoice", "Weekly", "Sales", "06 Oct 17:00", status("Ready")] },
    { cells: ["Recycled stock and reuse", "QC grade, BOM and allocation", "Daily", "Planning", "07 Oct 08:15", status("Ready")] },
    { cells: ["Recovery and loss analysis", "Yield, cost and root cause", "Monthly", "Operations", "01 Oct 09:00", status("Refresh")] },
  ];
  return <><ScrapPanel><ScrapTitle title="Report library" action="Open report" notify={notify} /><ScrapToolbar placeholder="Search report or KPI..." notify={notify} filters={["Period: October 2026"]} /><ScrapTable headers={["REPORT", "PURPOSE", "FREQUENCY", "OWNER", "LAST RUN", "STATUS"]} rows={rows} /></ScrapPanel><div className="quality-secondary-grid"><ScrapPanel><ScrapTitle title="Management indicators" /><ScrapBars items={[["Scrap rate", "2.27%", 73], ["Recovery yield", "95.4%", 95], ["Reuse allocation", "64%", 64], ["Lot traceability", "100%", 100]]} /><ScrapInfo items={[["Scrap generated", "18.6 t"], ["Recycled output", "12.4 t"], ["Sold", "3.1 t"]]} /></ScrapPanel><ScrapPanel><ScrapTitle title="Scheduled delivery" /><ScrapActions items={[["Daily plant summary", "Production + warehouse managers", "08:15"], ["Weekly recovery scorecard", "Operations and finance", "Monday"], ["Monthly EHS report", "Material diversion and disposal", "Month-end"]]} /><ScrapNotice>Each exported number links back to posted source records and QC decisions.</ScrapNotice></ScrapPanel></div><ScrapBottom items={[["Data period", "Oct 2026", "Current month"], ["Data quality", "Checked", "Source-linked"], ["Scheduled", "4 reports", "Auto export"], ["Exception", "2 open", "QC and bin"]]} /></>;
}
