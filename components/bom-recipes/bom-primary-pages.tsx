"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { bomProducts, bottleMaterials, metricSets, type BomScreen } from "./bom-recipe-data";
import { BarChart, BomSummary, Checklist, InfoGrid, MaterialTable, Notice, Panel, PanelHeader, ProductHero, ProductIdentity, ProductThumb, Status } from "./bom-shared";

function Dashboard({ notify }: { notify: Notify }) {
  return <>
    <BomSummary metrics={metricSets.dashboard} />
    <div className="bom-dashboard-grid">
      <Panel className="bom-cost-trend"><PanelHeader title="BOM cost trend" action="View analysis" onAction={() => notify("Cost analysis opened")} /><div className="product-chart-legend"><i className="blue" />Standard cost<i className="mint" />Material cost</div><BarChart /></Panel>
      <Panel className="bom-approval-snapshot"><PanelHeader title="Approval snapshot" action="Open queue" href="/bom-recipes/approvals" /><div className="bom-snapshot-grid">{[["Draft BOMs", "Need completion", "18"], ["In review", "QA + finance", "9"], ["Approved today", "Published", "6"]].map((row) => <article key={row[0]}><strong>{row[0]}</strong><small>{row[1]}</small><b>{row[2]}</b></article>)}</div><div className="bom-workflow"><span>Draft</span><i>→</i><span>Review</span><i>→</i><span>Approval</span></div></Panel>
    </div>
    <Panel className="bom-high-volume"><PanelHeader title="High-volume product BOMs" action="All BOMs" href="/bom-recipes/boms" /><div className="bom-product-card-grid">{[bomProducts[0], bomProducts[1], bomProducts[2], bomProducts[4]].map((product) => <Link href={`/bom-recipes/boms/${product.code}`} className="bom-product-card" key={product.code}><ProductThumb product={product} /><strong>{product.name}</strong><small>{product.code} · Approved</small><b>{product.cost}</b></Link>)}</div></Panel>
  </>;
}

function BomList({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => bomProducts.filter((product) => `${product.name} ${product.code} ${product.version}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <>
    <BomSummary metrics={metricSets.boms} />
    <Panel className="bom-directory">
      <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search BOM, product or version" /></label><div className="company-view-controls"><select aria-label="Product filter"><option>All products</option><option>Finished goods</option></select><select aria-label="Status filter"><option>All status</option><option>Approved</option><option>Draft</option></select><button type="button" className="export-button" onClick={() => notify("BOM export prepared")}><Icon name="download" size={15} />Export</button></div></div>
      <div className="company-table-scroll"><table className="company-table bom-directory-table"><thead><tr><th>Product / BOM</th><th>Version</th><th>Batch basis</th><th>Components</th><th>Standard cost</th><th>Status</th><th /></tr></thead><tbody>{filtered.map((product) => <tr key={product.code}><td><ProductIdentity product={product} href={`/bom-recipes/boms/${product.code}`} /></td><td data-label="Version">{product.version}</td><td data-label="Batch basis">{product.batch}</td><td data-label="Components">{product.components}</td><td data-label="Standard cost">{product.cost}</td><td data-label="Status"><Status value={product.status} /></td><td data-label="Actions"><button type="button" className="row-more-button" aria-label={`Open ${product.name} actions`} onClick={() => notify(`${product.name} actions opened`)}><Icon name="more" size={16} /></button></td></tr>)}</tbody></table></div>
      <footer className="company-table-footer"><span>Showing 1–{filtered.length} of 326 records</span><nav aria-label="Pagination"><button type="button" disabled>‹</button><button type="button" className="is-current">1</button><button type="button">2</button><button type="button">3</button><button type="button">›</button></nav></footer>
    </Panel>
  </>;
}

function BomIdentity({ edit = false }: { edit?: boolean }) {
  const product = bomProducts[0];
  return <Panel className="bom-form-card"><h2>{edit ? "Revision context" : "BOM identity"}</h2><ProductHero product={product} subtitle={edit ? "BOM-001 · Editing proposed version 3.3" : "PDT-1001 · Finished Goods · Clear 500ml"} />
    <div className="bom-field-grid">{(edit ? [["Revision reason", "Reduce processing-aid usage"], ["Effective date", "15 Oct 2026"], ["Factory scope", "Gazipur Plant"]] : [["BOM code", "Auto-generated: BOM-001"], ["Version", "3.3"], ["Output basis", "1,000 pcs"], ["Factory", "Gazipur Plant"], ["Effective date", "15 Oct 2026"], ["Status", "Draft"]]).map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div>
  </Panel>;
}

function CreateBom({ notify, edit = false }: { notify: Notify; edit?: boolean }) {
  const materials = edit ? bottleMaterials.map((item) => item.code === "RM-ADD-010" ? { ...item, quantity: "0.12", amount: "৳ 49" } : item) : bottleMaterials.slice(0, 3);
  return <form onSubmit={(event) => { event.preventDefault(); notify(edit ? "BOM submitted for review" : "BOM draft saved"); }}>
    <div className="bom-form-layout"><div className="bom-form-main"><BomIdentity edit={edit} /><Panel className="bom-components-panel"><h2>{edit ? "Edit components" : "Material components"}</h2><MaterialTable materials={materials} editable add footer={<><span>{edit ? "4 components · Proposed version 3.3" : "Expected yield: 98.5% · Scrap standard: 1.5%"}</span><b>{edit ? "Proposed total ৳ 4,695" : "Material subtotal ৳ 4,602"}</b></>} notify={notify} /></Panel><Notice>{edit ? "The live v3.2 BOM stays effective until version 3.3 is approved." : "This BOM is a draft until production, QA and costing approvals are complete."}</Notice></div>
      <aside className="bom-form-aside">{edit ? <><Panel className="bom-comparison"><h2>Cost comparison</h2><article><strong>Current approved v3.2</strong><small>Material and packaging per 1,000 pcs</small><b>৳ 4,708</b></article><article><strong>Proposed v3.3</strong><small>Processing aid reduced by 0.03 kg</small><b>৳ 4,695</b></article><Status value="Saving ৳ 13 / batch" /></Panel><Panel className="bom-routing"><h2>Review routing</h2><span>Production</span><span>Quality</span><span>Finance</span></Panel></> : <><Panel className="bom-selected-product"><h2>Selected product</h2><ProductThumb product={bomProducts[0]} /><div><strong>PET Beverage Bottle 500ml</strong><small>PDT-1001 · Bottle line 2</small><b>1,000 pcs</b></div></Panel><Checklist title="Review checklist" items={["Material quantities entered", "Units validated", "Cost review pending", "QA sign-off pending"]} pendingFrom={2} /></>}
      </aside>
    </div><button type="submit" className="sr-only">{edit ? "Submit for review" : "Save draft"}</button>
  </form>;
}

function BomDetails() {
  const product = bomProducts[0];
  return <>
    <div className="bom-detail-grid"><Panel className="bom-detail-card"><PanelHeader title="BOM-001 · PET Beverage Bottle 500ml" action="Version history" href="/bom-recipes/versions" /><ProductHero product={product} subtitle="Version 3.2 · Effective 01 Oct 2026" status="Approved" /><InfoGrid items={[["Output basis", "1,000 pcs"], ["Expected yield", "98.5%"], ["Factory", "Gazipur Plant"], ["Raw material cost", "৳ 3,252"], ["Packaging cost", "৳ 1,456"], ["Conversion cost", "৳ 840"], ["Overhead", "৳ 100"], ["Cost per unit", "৳ 5.65"]]} /></Panel>
      <Panel className="bom-owners"><h2>Approval owners</h2>{["Production Manager", "QA Lead", "Cost Accountant"].map((owner) => <div key={owner}><Icon name="check" size={14} /><span>{owner}</span><b>Approved</b></div>)}<Notice>Published to production orders and costing.</Notice></Panel>
    </div>
    <Panel className="bom-component-breakdown"><PanelHeader title="Component breakdown" action="Export BOM" /><MaterialTable materials={bottleMaterials} editable footer={<><span>4 components · Standard basis 1,000 pcs</span><b>Estimated total ৳ 4,708</b></>} /></Panel>
  </>;
}

function Versions({ notify }: { notify: Notify }) {
  const versions = [["v3.3 · Draft revision", "Processing aid 0.15 → 0.12 kg; cost reduction proposed", "Created 07 Oct 2026 · Pending approval"], ["v3.2 · Current approved", "Packaging configuration and cap rate updated", "Effective 01 Oct 2026"], ["v3.1 · Superseded", "Resin weight adjusted after tooling change", "Effective 12 Jul 2026"], ["v3.0 · Superseded", "Baseline product structure published", "Effective 01 Mar 2026"]];
  return <><BomSummary metrics={metricSets.versions} /><div className="bom-split-grid"><Panel className="bom-version-timeline"><PanelHeader title="Version timeline · BOM-001" action="Compare versions" onAction={() => notify("Version comparison opened")} /><ProductHero product={bomProducts[0]} subtitle="Current v3.2 · Proposed v3.3" />{versions.map((version) => <article key={version[0]}><i /><span><strong>{version[0]}</strong><small>{version[1]}</small><em>{version[2]}</em></span></article>)}</Panel><Panel className="bom-revision-comparison"><PanelHeader title="Revision comparison" action="Full diff" onAction={() => notify("Full version diff opened")} /><InfoGrid items={[["Resin per 1,000", "22.00 kg"], ["Aid in v3.2", "0.15 kg"], ["Aid in v3.3", "0.12 kg"], ["Current cost", "৳ 5.648 / pc"], ["Proposed cost", "৳ 5.635 / pc"], ["Expected saving", "৳ 13 / batch"]]} /><Notice>Only one approved version may be effective at a factory on a given date.</Notice></Panel></div></>;
}

function Approvals({ notify }: { notify: Notify }) {
  const queue = [{ product: bomProducts[0], title: "BOM-001 v3.3 · PET Beverage Bottle 500ml", note: "Processing aid reduction · Submitted by Mahmud Rahman", state: "QA review", time: "07 Oct · 10:42" }, { product: bomProducts[6], title: "BOM-007 v1.0 · PP Molded Chair Classic", note: "New production BOM · Submitted by Factory Planning", state: "Cost review", time: "07 Oct · 09:18" }, { product: bomProducts[4], title: "REC-024 v2.1 · HDPE Storage Crate 60L", note: "Blue masterbatch ratio update · Submitted by QA Lab", state: "Production review", time: "06 Oct · 16:24" }];
  return <><BomSummary metrics={metricSets.approvals} /><Panel className="bom-approval-queue"><PanelHeader title="Approval queue" action="Review all" onAction={() => notify("Approval queue opened")} />{queue.map((item) => <button type="button" onClick={() => notify(`${item.title} opened`)} key={item.title}><ProductThumb product={item.product} /><span><strong>{item.title}</strong><small>{item.note}</small></span><span><Status value={item.state} /><small>{item.time}</small></span></button>)}</Panel><Panel className="bom-workflow-panel"><h2>Approval workflow</h2><div className="bom-workflow is-wide"><span>Draft submitted</span><i>→</i><span>Production review</span><i>→</i><span>QA approval</span><i>→</i><span>Costing sign-off</span></div></Panel><Notice>Critical material substitutions require QA and finance approval before publication.</Notice></>;
}

export function PrimaryPage({ screen, notify }: { screen: Extract<BomScreen, 1 | 2 | 3 | 4 | 5 | 6 | 7>; notify: Notify }) {
  if (screen === 1) return <Dashboard notify={notify} />;
  if (screen === 2) return <BomList notify={notify} />;
  if (screen === 3) return <CreateBom notify={notify} />;
  if (screen === 4) return <BomDetails />;
  if (screen === 5) return <CreateBom edit notify={notify} />;
  if (screen === 6) return <Versions notify={notify} />;
  return <Approvals notify={notify} />;
}
