"use client";

import { useMemo, useState } from "react";
import type { Notify } from "@/components/layout/app-shell";
import { Bars, FieldGrid, HorizontalBars, InfoGrid, MaterialCell, Notice, PanelHeader, ProductHero, ProductionStatus, RecordList, StageFlow, StatTiles } from "@/components/production-management/production-shared";
import { getPlanningProduct, planningMetrics, planningProducts } from "./planning-data";
import { PlanningPanel, PlanningSummary, PlanningTableFooter, PlanningToolbar, ProductPlanCards, ProductPlanCell, productRows } from "./planning-shared";

function PairedBars({ labels = ["W40", "W41", "W42", "W43", "W44", "W45", "W46", "W47"] }: { labels?: string[] }) {
  const heights = [52, 58, 63, 61, 72, 77, 84, 91];
  return <div className="planning-paired-bars">{labels.map((label, index) => <span key={label}><i style={{ height: `${heights[index]}%` }} /><i className="is-mint" style={{ height: `${Math.max(18, heights[index] - (index % 3) * 3)}%` }} /><small>{label}</small></span>)}</div>;
}

export function PlanningDashboard() {
  return <><PlanningSummary metrics={planningMetrics.overview} /><div className="production-dashboard-grid planning-dashboard-primary"><PlanningPanel className="planning-demand-chart"><PanelHeader title="Demand versus plan" action="Detailed forecast" href="/planning/forecast" /><div className="planning-chart-legend"><i />Forecast <i className="is-mint" />Production plan</div><Bars labels={["W41", "W42", "W43", "W44", "W45", "W46", "W47"]} values={[52, 61, 69, 75, 78, 86, 92]} /></PlanningPanel><PlanningPanel><PanelHeader title="MRP action queue" /><RecordList items={[["PET resin shortage", "5,050 kg · need by 19 Oct", "Critical", "/planning/shortages"], ["Blue masterbatch", "40 kg · need by 19 Oct", "Critical", "/planning/recommendations/purchase"], ["Carton stock gap", "2,200 pcs · need by 30 Oct", "Plan", "/planning/materials"], ["IM-08 capacity", "60 of 60 hours assigned", "Full", "/planning/capacity/machines"]]} /></PlanningPanel></div><PlanningPanel><PanelHeader title="Upcoming product plan" action="View production recommendations" href="/planning/recommendations/production" /><ProductPlanCards /></PlanningPanel></>;
}

export function DemandForecast() {
  return <><PlanningSummary metrics={planningMetrics.forecast} /><div className="production-dashboard-grid planning-dashboard-primary"><PlanningPanel><PanelHeader title="Forecast trend" action="Forecast method" /><div className="planning-chart-legend"><i />Historical demand <i className="is-mint" />Forecast</div><PairedBars /></PlanningPanel><PlanningPanel><PanelHeader title="Forecast composition" /><div className="planning-number-flow"><span><b>199k</b><small>Confirmed</small></span><i>→</i><span><b>45k</b><small>Expected</small></span><i>→</i><span><b>244k</b><small>Total</small></span></div><InfoGrid items={[["Method", "Weighted history"], ["Seasonality", "+6%"], ["Confidence", "89%"]]} /></PlanningPanel></div><PlanningPanel><PanelHeader title="Product demand" action="Open demand details" href="/planning/demand" /><ProductPlanCards /></PlanningPanel></>;
}

const salesRows = [
  [0, "SO-2026-0884", "FreshSpring Beverages", "05 Nov 2026", "125,000 pcs", "Gazipur", "High"],
  [1, "SO-2026-0885", "MetroChem Industries", "02 Nov 2026", "18,000 pcs", "Gazipur", "Normal"],
  [2, "SO-2026-0886", "DineFresh Foods", "04 Nov 2026", "48,000 pcs", "Narayanganj", "High"],
  [3, "SO-2026-0887", "Delta Logistics", "05 Nov 2026", "8,000 pcs", "Narayanganj", "Normal"],
] as const;

export function SalesDemand({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => salesRows.filter((row) => `${planningProducts[row[0]].name} ${row.slice(1).join(" ")}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <><PlanningSummary metrics={planningMetrics.demand} /><section className="company-directory-panel procurement-directory planning-directory"><PlanningToolbar query={query} onQuery={setQuery} placeholder="Search customer or order" notify={notify} /><div className="company-table-scroll"><table className="company-table production-table planning-table"><thead><tr><th>Customer order / product</th><th>Customer</th><th>Due date</th><th>Quantity</th><th>Plant</th><th>Priority</th><th /></tr></thead><tbody>{rows.map((row) => <tr key={row[1]}><td><ProductPlanCell index={row[0]} subtitle={row[1]} href={`/planning/requirements/${planningProducts[row[0]].code}`} /></td><td>{row[2]}</td><td>{row[3]}</td><td>{row[4]}</td><td>{row[5]}</td><td><ProductionStatus value={row[6]} /></td><td><button type="button" className="row-more-button" onClick={() => notify(`${row[1]} opened`)} aria-label={`Open ${row[1]}`}>···</button></td></tr>)}</tbody></table></div><PlanningTableFooter shown={rows.length} total={32} noun="records" notify={notify} /></section><PlanningPanel><PanelHeader title="Demand conversion" /><div className="planning-number-flow is-wide"><span><b>199k</b><small>Sales orders</small></span><i>→</i><span><b>45k</b><small>Forecast buffer</small></span><i>→</i><span><b>244k</b><small>Planning demand</small></span></div></PlanningPanel></>;
}

const requirementMap: Record<string, { forecast: string; stock: string; safety: string; net: string; plan: string; plant: string }> = {
  "FG-PET-500": { forecast: "150,000", stock: "20,000", safety: "10,000", net: "140,000", plan: "150,000", plant: "Gazipur" },
  "FG-HDPE-5L": { forecast: "24,000", stock: "6,000", safety: "4,000", net: "22,000", plan: "24,000", plant: "Gazipur" },
  "FG-PP-750": { forecast: "60,000", stock: "8,000", safety: "4,000", net: "56,000", plan: "60,000", plant: "Narayanganj" },
  "FG-PP-CRATE": { forecast: "10,000", stock: "2,000", safety: "1,000", net: "9,000", plan: "10,000", plant: "Narayanganj" },
};

export function ProductionRequirement({ productCode }: { productCode?: string }) {
  const product = getPlanningProduct(productCode);
  const values = requirementMap[product.code];
  const nettingTitle = product.code === "FG-PET-500" ? "PET 500 ml netting" : `${product.name} netting`;
  return <><PlanningSummary metrics={planningMetrics.requirement} /><div className="production-dashboard-grid planning-requirement-grid"><PlanningPanel><PanelHeader title={nettingTitle} /><ProductHero product={product} subtitle={`${values.plan} pcs planned`} /><div className="planning-number-flow"><span><b>{values.forecast}</b><small>Forecast</small></span><i>→</i><span className="is-mint"><b>{values.stock}</b><small>FG stock</small></span><i>→</i><span className="is-orange"><b>{values.net}</b><small>Net requirement</small></span></div><InfoGrid items={[["Safety stock", `${values.safety} pcs`], ["Minimum lot", product.quantity], ["Recommended run", product.quantity], ["Due date", "05 Nov 2026"], ["Plant", values.plant], ["Line", product.line]]} /></PlanningPanel><PlanningPanel><PanelHeader title="Requirement by product" /><div className="company-table-scroll"><table className="company-table production-compact-table planning-compact-table"><thead><tr><th>Product</th><th>Forecast</th><th>Net need</th><th>Plan</th></tr></thead><tbody>{planningProducts.map((item, index) => { const itemValues = requirementMap[item.code]; return <tr key={item.code}><td><ProductPlanCell index={index} href={`/planning/requirements/${item.code}`} /></td><td>{itemValues.forecast}</td><td>{itemValues.net}</td><td>{itemValues.plan}</td></tr>; })}</tbody></table></div></PlanningPanel></div><Notice>Planned quantities are rounded to the approved production lot size after safety stock is retained.</Notice></>;
}

const materialGaps = [
  ["PET Bottle Grade Resin", "RM-PET-004", "7,500 kg", "2,450 kg", "5,050 kg"],
  ["Blue Masterbatch MB-214", "RM-MB-007", "75 kg", "35 kg", "40 kg"],
  ["Corrugated Carton", "PK-CTN-050", "3,000 pcs", "800 pcs", "2,200 pcs"],
] as const;

function MaterialGapTable({ compact = false }: { compact?: boolean }) {
  return <div className="company-table-scroll"><table className={`company-table production-compact-table planning-compact-table ${compact ? "is-compact" : ""}`}><thead><tr><th>Material</th><th>Gross need</th><th>Free stock</th><th>Shortage</th></tr></thead><tbody>{materialGaps.map((row, index) => <tr key={row[1]}><td>{row[1].startsWith("RM-") ? <MaterialCell name={row[0]} code={row[1]} /> : <strong>{row[0]}</strong>}</td><td>{row[2]}</td><td>{row[3]}</td><td><span className={`planning-gap-badge ${index === 0 ? "is-critical" : "is-warning"}`}><i />{row[4]}</span></td></tr>)}</tbody></table></div>;
}

export function MrpDashboard() {
  return <><PlanningSummary metrics={planningMetrics.mrp} /><div className="production-dashboard-grid planning-dashboard-primary"><PlanningPanel><PanelHeader title="Critical material gaps" /><MaterialGapTable compact /><Notice warning>Incoming PET import is due 22 Oct, after the 20 Oct production start.</Notice></PlanningPanel><PlanningPanel><PanelHeader title="MRP flow" /><StageFlow items={["Demand", "BOM explode", "Stock netting", "Supply proposals"]} active={3} /><InfoGrid items={[["Planning period", "Oct–Nov 2026"], ["Horizon", "4 weeks"], ["Run status", "Review"], ["Exceptions", "3 critical"], ["Plants", "2"], ["Planner", "Tanvir Ahmed"]]} /></PlanningPanel></div><PlanningPanel><PanelHeader title="Recent MRP runs" /><RecordList items={[["MRP-2026-10-014", "07 Oct 2026 · 09:20", "Review", "/planning/mrp/run"], ["MRP-2026-10-013", "06 Oct 2026 · 08:30", "Approved", "/planning/reports"], ["MRP-2026-10-012", "05 Oct 2026 · 08:15", "Approved", "/planning/reports"]]} /></PlanningPanel></>;
}

export function MrpRun() {
  return <div className="production-form-layout planning-run-layout"><div><PlanningPanel><PanelHeader title="Run configuration" /><FieldGrid className="is-three" fields={[["Run ID", "MRP-2026-10-014"], ["Planning horizon", "20 Oct – 05 Nov 2026"], ["Factory scope", "Gazipur + Narayanganj"], ["Demand source", "Sales + forecast"], ["Stock basis", "Unreserved available"], ["BOM effective", "07 Oct 2026"]]} /></PlanningPanel><PlanningPanel><PanelHeader title="Planning policies" /><FieldGrid className="is-three" fields={[["Safety stock", "Enabled"], ["Lot sizing", "Product minimum lot"], ["Lead time offset", "Enabled"], ["Purchase cut-off", "19 Oct 2026"], ["Import receipts", "Firm only"], ["Capacity check", "Machine + workforce"]]} /></PlanningPanel><PlanningPanel><PanelHeader title="Calculation stages" /><StageFlow items={["Load demand", "Explode BOM", "Net stock", "Check capacity", "Generate proposals"]} active={4} /><Notice>The imported 25,000 kg PET cargo has ETA 22 Oct and is excluded from stock available on 20 Oct.</Notice></PlanningPanel></div><aside><PlanningPanel><PanelHeader title="Run preview" /><InfoGrid items={[["Products", "4"], ["Production qty", "244,000"], ["BOM components", "17"], ["Shortage lines", "3"], ["Machine hours", "265 h"], ["Workforce hours", "980 h"]]} /></PlanningPanel><PlanningPanel><PanelHeader title="Result summary" /><RecordList items={[["Purchase proposals", "PET, MB and cartons", "3 lines", "/planning/recommendations/purchase"], ["Production proposals", "Four finished goods", "4 lines", "/planning/recommendations/production"], ["Capacity exception", "IM-08 fully booked", "1 line", "/planning/capacity"]]} /></PlanningPanel></aside></div>;
}

export function MaterialRequirement() {
  return <><PlanningSummary metrics={planningMetrics.materials} /><div className="production-dashboard-grid planning-dashboard-primary"><PlanningPanel><PanelHeader title="PET bottle BOM explosion" /><ProductHero product={planningProducts[0]} subtitle="150,000 pcs planned" /><MaterialGapTable compact /></PlanningPanel><PlanningPanel><PanelHeader title="Netting calculation" /><div className="planning-number-flow"><span><b>7,500 kg</b><small>Gross PET need</small></span><i>→</i><span className="is-mint"><b>2,450 kg</b><small>Free stock</small></span><i>→</i><span className="is-orange"><b>5,050 kg</b><small>Shortage</small></span></div><InfoGrid items={[["Current PET stock", "8,450 kg"], ["Already reserved", "6,000 kg"], ["Unreserved", "2,450 kg"], ["Firm receipt before 20 Oct", "0 kg"], ["Import ETA", "22 Oct 2026"], ["Buy recommendation", "6,000 kg"]]} /></PlanningPanel></div><PlanningPanel><PanelHeader title="Other material gaps" /><RecordList items={[["Blue masterbatch MB-214", "75 kg need · 35 kg free", "40 kg short", "/planning/recommendations/purchase"], ["Corrugated cartons", "3,000 need · 800 free", "2,200 short", "/planning/recommendations/purchase"], ["HDPE and PP resin", "Sufficient for planned runs", "No gap"]]} /></PlanningPanel></>;
}

export function MaterialShortage({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const rows = materialGaps.filter((row) => row[0].toLowerCase().includes(query.toLowerCase()));
  return <><PlanningSummary metrics={planningMetrics.shortages} /><section className="company-directory-panel procurement-directory planning-directory"><PlanningToolbar query={query} onQuery={setQuery} placeholder="Search shortage item" notify={notify} /><div className="company-table-scroll"><table className="company-table production-table planning-table"><thead><tr><th>Material</th><th>Gross need</th><th>Free stock</th><th>Shortage</th><th>Needed by</th><th>Severity</th><th /></tr></thead><tbody>{rows.map((row, index) => <tr key={row[1]}><td>{row[1].startsWith("RM-") ? <MaterialCell name={row[0]} code={row[1]} /> : <strong>{row[0]}</strong>}</td><td>{row[2]}</td><td>{row[3]}</td><td>{row[4]}</td><td>{index < 2 ? "19 Oct 2026" : "30 Oct 2026"}</td><td><ProductionStatus value={["Critical", "High", "Medium"][index]} /></td><td><button type="button" className="row-more-button" onClick={() => notify(`${row[0]} action opened`)}>···</button></td></tr>)}</tbody></table></div><PlanningTableFooter shown={rows.length} total={3} noun="records" notify={notify} /></section><PlanningPanel><PanelHeader title="Shortage resolution path" /><StageFlow items={["MRP exception", "Buyer request", "Supplier confirm", "Goods receive", "Line release"]} active={1} /><Notice warning>The PET import ETA is 22 Oct. A local bridge purchase is recommended for the 20 Oct production start.</Notice></PlanningPanel></>;
}

const purchaseRows = [
  ["PET Bottle Grade Resin", "RM-PET-004", "PR-MRP-2026-0061", "5,050 kg", "6,000 kg", "Local approved supplier", "19 Oct 2026", "Urgent"],
  ["Blue Masterbatch MB-214", "RM-MB-007", "PR-MRP-2026-0062", "40 kg", "50 kg", "ColorChem BD", "19 Oct 2026", "High"],
  ["Corrugated Carton", "PK-CTN-050", "PR-MRP-2026-0063", "2,200 pcs", "2,500 pcs", "PackRight Industries", "30 Oct 2026", "Planned"],
] as const;

export function PurchaseRecommendation({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const rows = purchaseRows.filter((row) => `${row[0]} ${row[2]}`.toLowerCase().includes(query.toLowerCase()));
  return <><PlanningSummary metrics={planningMetrics.purchase} /><section className="company-directory-panel procurement-directory planning-directory"><PlanningToolbar query={query} onQuery={setQuery} placeholder="Search purchase proposal" notify={notify} /><div className="company-table-scroll"><table className="company-table production-table planning-table"><thead><tr><th>Material / proposal</th><th>Shortage</th><th>Order qty</th><th>Source</th><th>Required by</th><th>Status</th><th /></tr></thead><tbody>{rows.map((row) => <tr key={row[2]}><td>{row[1].startsWith("RM-") ? <MaterialCell name={row[0]} code={row[1]} subtitle={row[2]} /> : <strong>{row[0]}<small>{row[2]}</small></strong>}</td><td>{row[3]}</td><td>{row[4]}</td><td>{row[5]}</td><td>{row[6]}</td><td><ProductionStatus value={row[7]} /></td><td><button type="button" className="row-more-button" onClick={() => notify(`${row[2]} opened`)}>···</button></td></tr>)}</tbody></table></div><PlanningTableFooter shown={rows.length} total={3} noun="records" notify={notify} /></section><PlanningPanel><PanelHeader title="Buyer guidance" /><div className="planning-number-flow is-wide"><span><b>5,050 kg</b><small>PET short</small></span><i>→</i><span className="is-mint"><b>6,000 kg</b><small>Recommended buy</small></span><i>→</i><span><b>950 kg</b><small>Buffer after buy</small></span></div><Notice>Recommendation rounds the PET gap to the supplier minimum order lot of 1,000 kg.</Notice></PlanningPanel></>;
}

export function ProductionRecommendation({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const rows = productRows.filter((row) => row.name.toLowerCase().includes(query.toLowerCase()));
  return <><PlanningSummary metrics={planningMetrics.production} /><section className="company-directory-panel procurement-directory planning-directory"><PlanningToolbar query={query} onQuery={setQuery} placeholder="Search product recommendation" notify={notify} /><div className="company-table-scroll"><table className="company-table production-table planning-table"><thead><tr><th>Product / recommendation</th><th>Plan qty</th><th>Line</th><th>Hours</th><th>Due date</th><th>Status</th><th /></tr></thead><tbody>{rows.map((row) => <tr key={row.order}><td><ProductPlanCell index={row.index} subtitle={row.order} href={`/planning/requirements/${row.code}`} /></td><td>{row.quantity}</td><td>{row.line}</td><td>{row.hours}</td><td>{row.due}</td><td><ProductionStatus value={row.status} /></td><td><button type="button" className="row-more-button" onClick={() => notify(`${row.order} opened`)}>···</button></td></tr>)}</tbody></table></div><PlanningTableFooter shown={rows.length} total={4} noun="records" notify={notify} /></section><PlanningPanel><PanelHeader title="Release sequence" /><StageFlow items={["Demand approved", "MRP proposals", "Materials secured", "Capacity confirmed", "Work orders"]} active={2} /></PlanningPanel></>;
}
