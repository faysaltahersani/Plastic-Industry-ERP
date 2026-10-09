"use client";

import type { Notify } from "@/components/layout/app-shell";
import { bomProducts, metricSets, type BomScreen } from "./bom-recipe-data";
import { BarChart, BomSummary, CompactList, InfoGrid, Notice, Panel, PanelHeader, ProductHero } from "./bom-shared";

function ByProducts({ notify }: { notify: Notify }) {
  const streams = [{ title: "Clear PET bottle trim", note: "Blow-molding offcuts · washed", value: "1.2% yield", code: "RM-REC-001" }, { title: "PP molding runner", note: "Injection runner · ground regrind", value: "1.8% yield", code: "RM-REC-002" }, { title: "Black PE purge", note: "Line changeover · segregated", value: "0.6% yield", code: "RM-REC-002" }];
  const activity = [["PET trim lot recovered", "LOT-REC-261006-04 · 420 kg · Gazipur Plant", "06 Oct · 15:24"], ["PP runners ground", "LOT-REC-261005-02 · 310 kg · Narayanganj Plant", "05 Oct · 12:08"], ["Disposal certificate filed", "Controlled waste · 45 kg · approved contractor", "04 Oct · 17:42"]];
  return <><BomSummary metrics={metricSets.byproducts} /><div className="bom-split-grid"><Panel className="bom-recovery-streams"><PanelHeader title="Recovery streams" action="View recovery" onAction={() => notify("Recovery report opened")} /><CompactList rows={streams} /></Panel><Panel className="bom-disposition-rules"><PanelHeader title="Disposition rules" action="Open policy" onAction={() => notify("Disposition policy opened")} /><article><strong>Reuse</strong><small>Approved blend in non-food-grade output</small><b>68%</b></article><article><strong>External sale</strong><small>Tracked lot with authorized recycler</small><b>24%</b></article><Notice>Food-contact output uses approved virgin resin unless QA grants an exception.</Notice></Panel></div><Panel className="bom-activity-panel"><PanelHeader title="Latest recovered lots" action="Lot history" />{activity.map(([title, note, time]) => <article key={title}><i /><span><strong>{title}</strong><small>{note}</small></span><time>{time}</time></article>)}</Panel></>;
}

function Wastage({ notify }: { notify: Notify }) {
  return <><BomSummary metrics={metricSets.scrap} /><div className="bom-dashboard-grid"><Panel className="bom-cost-trend"><PanelHeader title="Scrap trend" action="View report" onAction={() => notify("Scrap report opened")} /><div className="product-chart-legend"><i className="blue" />Actual scrap<i className="mint" />Target threshold</div><BarChart values={[58, 52, 50, 57, 45, 43, 39]} /></Panel><Panel className="bom-process-standards"><PanelHeader title="Standards by process" action="Process settings" onAction={() => notify("Process settings opened")} />{[["Injection molding", "2.0%", 62], ["Blow molding", "2.5%", 78], ["Film extrusion", "3.0%", 92], ["Woven line", "2.8%", 86], ["PET preforms", "1.8%", 55]].map(([label, value, width]) => <div key={String(label)}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></div>)}</Panel></div><Panel className="bom-variance-actions"><h2>Variance actions</h2><InfoGrid items={[["Line IM-04", "3.1% actual"], ["Film Line FL-02", "3.4% actual"], ["Blow Line BM-01", "2.7% actual"]]} /></Panel></>;
}

function Costing({ notify }: { notify: Notify }) {
  return <><BomSummary metrics={metricSets.costing} /><div className="bom-split-grid"><Panel className="bom-cost-composition"><PanelHeader title="Cost composition" action="Open cost sheet" onAction={() => notify("Cost sheet opened")} /><div className="bom-cost-bar"><i /><i /><i /><i /></div>{[["Raw material", "৳ 3.25"], ["Conversion labor + machine", "৳ 0.84"], ["Packaging", "৳ 1.46"], ["Overhead", "৳ 0.10"], ["Standard cost per unit", "৳ 5.65"]].map(([label, value]) => <p key={label}><span>{label}</span><b>{value}</b></p>)}</Panel><Panel className="bom-output-economics"><PanelHeader title="Output economics" action="Product details" /><ProductHero product={bomProducts[0]} subtitle="BOM-001 v3.2 · 1,000 pcs basis" /><InfoGrid items={[["Input cost", "৳ 5,648"], ["Expected yield", "98.5%"], ["Sale price", "৳ 8.50 / pc"], ["Gross margin", "33.6%"], ["Effective date", "01 Oct 2026"], ["Approval", "Finance signed"]]} /></Panel></div><Panel className="bom-cost-revision"><PanelHeader title="Cost revision trend" action="History" href="/bom-recipes/history" /><div className="product-chart-legend"><i className="blue" />Unit standard cost</div><BarChart values={[40, 45, 44, 50, 54, 61, 67]} /></Panel></>;
}

function History() {
  const events = [["BOM-001 v3.3 submitted for approval", "Mahmud Rahman reduced processing aid from 0.15 to 0.12 kg", "07 Oct · 10:42"], ["Recipe REC-024 v2.1 approved", "Nusrat Jahan confirmed HDPE crate blue ratio and quality limits", "07 Oct · 09:56"], ["BOM-007 v1.0 cost review requested", "Arif Chowdhury opened chair cost calculation", "07 Oct · 09:18"], ["Packaging BOM PKG-001 updated", "Farhana Islam revised carton and pallet configuration", "06 Oct · 16:24"], ["By-product stream activated", "Factory Planning added PP runner recovery to line IM-04", "06 Oct · 14:08"], ["Scrap standard changed", "QA Lead adjusted blow molding target to 2.5%", "05 Oct · 11:32"], ["Version 3.2 published", "PET bottle BOM effective for Gazipur production", "01 Oct · 08:00"]];
  return <><BomSummary metrics={metricSets.history} /><Panel className="bom-activity-panel bom-history-panel"><PanelHeader title="Recent activity" action="Full audit log" href="/audit-log" />{events.map(([title, note, time]) => <article key={title}><i /><span><strong>{title}</strong><small>{note}</small></span><time>{time}</time></article>)}</Panel><Notice>Every edit records the actor, prior value, new value, approval result and effective date.</Notice></>;
}

export function OperationsPage({ screen, notify }: { screen: Extract<BomScreen, 15 | 16 | 17 | 18>; notify: Notify }) {
  if (screen === 15) return <ByProducts notify={notify} />;
  if (screen === 16) return <Wastage notify={notify} />;
  if (screen === 17) return <Costing notify={notify} />;
  return <History />;
}
