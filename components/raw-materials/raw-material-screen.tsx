"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import { AppShell, type Notify } from "@/components/layout/app-shell";
import {
  materialSummary,
  materials,
  polymerProfiles,
  tableRows,
  type MaterialMetric,
  type MaterialPhotoKey,
  type MaterialRecord,
} from "./raw-material-data";

export type RawMaterialScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;

type HeaderConfig = {
  breadcrumb: string;
  title: string;
  description: string;
  action?: string;
  href?: string;
  secondary?: boolean;
  icon?: IconName;
};

const headers: Record<RawMaterialScreen, HeaderConfig> = {
  1: { breadcrumb: "Raw material management / Overview", title: "Raw material dashboard", description: "Monitor resin, additives and recycled input stock across factories.", action: "Add raw material", href: "/raw-materials/materials/new" },
  2: { breadcrumb: "Raw material management / Materials", title: "Raw material list", description: "Browse polymers, masterbatch, additives and recycled feedstock.", action: "Add raw material", href: "/raw-materials/materials/new" },
  3: { breadcrumb: "Raw material management / Materials", title: "Add raw material", description: "Register a new production input with sourcing and quality details.", action: "Create material", icon: "check" },
  4: { breadcrumb: "Raw material management / Materials", title: "Raw material details", description: "Inspect inventory, specification and source records for one material.", action: "Edit material", icon: "gear" },
  5: { breadcrumb: "Raw material management / Polymers", title: "Polymer management", description: "Compare virgin polymer families by stock, grade and use case.", action: "Add polymer family" },
  6: { breadcrumb: "Raw material management / PP material", title: "PP material", description: "Polypropylene resins for injection molding, woven products and food-contact packaging.", action: "Add grade" },
  7: { breadcrumb: "Raw material management / PE material", title: "PE material", description: "Polyethylene grades for film extrusion, blow molding and industrial packaging.", action: "Add grade" },
  8: { breadcrumb: "Raw material management / PET material", title: "PET material", description: "Bottle-grade polyester resin for preforms, beverage bottles and export packaging.", action: "Add grade" },
  9: { breadcrumb: "Raw material management / PVC material", title: "PVC material", description: "Suspension PVC resins used for rigid pipes, fittings and industrial profiles.", action: "Add grade" },
  10: { breadcrumb: "Raw material management / ABS material", title: "ABS material", description: "Engineering-grade ABS for durable molded components and household products.", action: "Add grade" },
  11: { breadcrumb: "Raw material management / Masterbatch", title: "Masterbatch", description: "Control pigment concentrates, dosing ratios and color consistency.", action: "Add masterbatch" },
  12: { breadcrumb: "Raw material management / Additives", title: "Additives", description: "Maintain fillers and processing aids with approved dosage windows.", action: "Add additive" },
  13: { breadcrumb: "Raw material management / Recycled", title: "Recycled material", description: "Track recovered flakes and regrind with provenance and quality controls.", action: "Add recycled material" },
  14: { breadcrumb: "Raw material management / Grades", title: "Material grade", description: "Manage technical grade identifiers and approval status.", action: "Add grade" },
  15: { breadcrumb: "Raw material management / Specification", title: "Material specification", description: "Review approved test limits and supporting quality documents.", action: "Edit specification", icon: "gear" },
  16: { breadcrumb: "Raw material management / Batches", title: "Material batch", description: "Trace incoming raw material batches from receipt through QC release.", action: "Create batch" },
  17: { breadcrumb: "Raw material management / Lots", title: "Material lot", description: "Control warehouse locations, reserved stock and expiry at lot level.", action: "Create lot" },
  18: { breadcrumb: "Raw material management / Suppliers", title: "Material supplier mapping", description: "Link raw materials to approved suppliers and contract terms.", action: "Add supplier mapping" },
  19: { breadcrumb: "Raw material management / Prices", title: "Material price history", description: "Compare historical raw material costs and supplier quotations.", action: "Export price history", secondary: true, icon: "download" },
  20: { breadcrumb: "Raw material management / Consumption", title: "Raw material consumption analysis", description: "Analyze material usage, production yield and variance by plant.", action: "Export analysis", secondary: true, icon: "download" },
};

const photoCrops: Record<MaterialPhotoKey, { src: string; viewBox: string }> = {
  pp: { src: "/raw-materials/polymer-sprite.png", viewBox: "400 322 148 149" },
  ldpe: { src: "/raw-materials/polymer-sprite.png", viewBox: "356 620 66 66" },
  hdpe: { src: "/raw-materials/polymer-sprite.png", viewBox: "714 322 148 149" },
  pet: { src: "/raw-materials/polymer-sprite.png", viewBox: "1028 322 148 149" },
  pvc: { src: "/raw-materials/polymer-sprite.png", viewBox: "1342 322 148 149" },
  abs: { src: "/raw-materials/polymer-sprite.png", viewBox: "762 620 66 66" },
  blue: { src: "/raw-materials/masterbatch-sprite.png", viewBox: "400 322 148 149" },
  red: { src: "/raw-materials/masterbatch-sprite.png", viewBox: "714 322 148 149" },
  calcium: { src: "/raw-materials/additive-sprite.png", viewBox: "438 371 148 149" },
  slip: { src: "/raw-materials/additive-sprite.png", viewBox: "794 371 148 149" },
  rpet: { src: "/raw-materials/recycled-sprite.png", viewBox: "400 322 148 149" },
  regrind: { src: "/raw-materials/recycled-sprite.png", viewBox: "714 322 148 149" },
};

function MaterialPhoto({ photo, label, className = "" }: { photo: MaterialPhotoKey; label: string; className?: string }) {
  const crop = photoCrops[photo];
  return (
    <svg className={`raw-material-photo ${className}`} viewBox={crop.viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <image href={crop.src} width="1600" height="1120" />
    </svg>
  );
}

function RawHeader({ screen, notify }: { screen: RawMaterialScreen; notify: Notify }) {
  const config = headers[screen];
  const action = config.action && (config.href ? (
    <Link href={config.href} className={config.secondary ? "secondary-button product-heading-button" : "primary-button product-heading-button"}>
      <Icon name={config.icon ?? "plus"} size={16} />{config.action}
    </Link>
  ) : (
    <button type="button" className={config.secondary ? "secondary-button product-heading-button" : "primary-button product-heading-button"} onClick={() => notify(`${config.action} selected`)}>
      <Icon name={config.icon ?? "plus"} size={16} />{config.action}
    </button>
  ));
  return (
    <div className="page-heading-row product-page-heading-row">
      <div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div>
      <div className="company-heading-actions"><PageFilters onAction={notify} />{action}</div>
    </div>
  );
}

function SummaryCards({ metrics }: { metrics: MaterialMetric[] }) {
  return (
    <section className="company-summary-grid product-summary-grid" aria-label="Raw material summary">
      {metrics.map((item) => <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}><span className="company-summary-icon"><Icon name={item.icon} size={22} /></span><div><p>{item.label}</p><div className="company-summary-value"><strong>{item.value}</strong><span>{item.note}</span></div></div></article>)}
    </section>
  );
}

function Status({ value }: { value: string }) {
  return <span className={`company-status product-status status-${value.toLowerCase().replaceAll(" ", "-")}`}><i />{value}</span>;
}

function MaterialIdentity({ material, href }: { material: MaterialRecord; href?: string }) {
  const content = <><MaterialPhoto photo={material.photo} label={material.name} /><span><strong>{material.name}</strong><small>{material.code}</small></span></>;
  return href ? <Link className="raw-material-identity" href={href}>{content}</Link> : <div className="raw-material-identity">{content}</div>;
}

function Notice({ children }: { children: ReactNode }) {
  return <div className="product-notice raw-notice"><Icon name="shield" size={16} /><span>{children}</span></div>;
}

function Toolbar({ query, onQuery, notify }: { query: string; onQuery: (value: string) => void; notify: Notify }) {
  return <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Search material, code or supplier" /></label><div className="company-view-controls"><label><span className="sr-only">Type</span><select defaultValue="All types"><option>All types</option><option>Polymer</option><option>Masterbatch</option><option>Recycled</option></select></label><label><span className="sr-only">Status</span><select defaultValue="All status"><option>All status</option><option>Active</option><option>Review</option></select></label><button type="button" className="export-button" onClick={() => notify("Export prepared")}><Icon name="download" size={15} />Export</button></div></div>;
}

function Pagination({ count, total }: { count: number; total: string }) {
  return <footer className="company-table-footer"><span>Showing 1–{count} of {total} records</span><nav aria-label="Pagination"><button type="button" disabled>‹</button><button type="button" className="is-current">1</button><button type="button">2</button><button type="button">3</button><button type="button">›</button></nav></footer>;
}

function MaterialDirectory({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => materials.filter((item) => `${item.name} ${item.code} ${item.family} ${item.grade}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <><SummaryCards metrics={materialSummary.materials} /><section className="company-directory-panel raw-directory-panel"><Toolbar query={query} onQuery={setQuery} notify={notify} /><div className="company-table-scroll"><table className="company-table raw-table"><thead><tr>{["Material", "Material code", "Family", "Grade", "Unit price", "Available", "Status", ""].map((label, index) => <th key={`${label}-${index}`}>{label}</th>)}</tr></thead><tbody>{filtered.map((item) => <tr key={item.code}><td><MaterialIdentity material={item} href={`/raw-materials/materials/${item.code}`} /></td><td data-label="Material code">{item.code}</td><td data-label="Family">{item.family}</td><td data-label="Grade">{item.grade}</td><td data-label="Unit price">{item.price}</td><td data-label="Available">{item.stock}</td><td data-label="Status"><Status value={item.status} /></td><td data-label="Actions"><button type="button" className="row-more-button" onClick={() => notify(`${item.name} actions opened`)}><Icon name="more" size={16} /></button></td></tr>)}</tbody></table></div><Pagination count={filtered.length} total="386" /></section></>;
}

function Dashboard({ notify }: { notify: Notify }) {
  const keyMaterials = [materials[0], materials[2], materials[3], materials[6]];
  return <><SummaryCards metrics={materialSummary.dashboard} /><section className="raw-dashboard-grid"><article className="product-panel raw-chart-panel"><header><div><h2>Monthly material receipts</h2><p>Received and consumed stock</p></div><button type="button" onClick={() => notify("Monthly receipt report opened")}>View report →</button></header><div className="product-chart-legend"><i className="blue" />Received<i className="mint" />Consumed</div><div className="product-bar-chart raw-bar-chart">{[42, 50, 44, 60, 54, 68, 76].map((height, index) => <span key={index} style={{ height: `${height}%` }} className={index % 2 ? "mint" : "blue"}><small>{["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"][index]}</small></span>)}</div></article><article className="product-panel raw-composition"><header><div><h2>Material composition</h2><p>By inventory value</p></div><button type="button" onClick={() => notify("Stock composition opened")}>View stock →</button></header><div className="category-mix-body"><div className="product-donut raw-donut"><strong>12</strong></div><ul><li><i className="blue" />Polymer resin <b>38%</b></li><li><i className="mint" />Recycled input <b>25%</b></li><li><i className="orange" />Masterbatch <b>16%</b></li><li><i className="violet" />Additives <b>21%</b></li></ul></div></article></section><section className="product-panel raw-key-materials"><header><h2>Key materials</h2><Link href="/raw-materials/materials">All materials →</Link></header><div className="raw-material-card-grid">{keyMaterials.map((item) => <Link href={`/raw-materials/materials/${item.code}`} className="raw-material-card" key={item.code}><MaterialPhoto photo={item.photo} label={item.name} /><strong>{item.name}</strong><small>{item.code} · {item.grade}</small><footer><b>{item.price}</b><span>{item.stock} available</span></footer></Link>)}</div></section></>;
}

const formField = (label: string, value: string, required = false) => <label key={label}><span className="field-label">{label}{required && <i> *</i>}</span><select defaultValue={value}><option>{value}</option><option>Approved</option><option>Active</option><option>Draft</option></select></label>;

function MaterialForm({ notify }: { notify: Notify }) {
  const sections = [
    ["Material identity", "Create the material master record.", [["Material name", "PP Homopolymer Resin", true], ["Material code", "Auto-generated: RM-PP-013", true], ["Material family", "PP / Polypropylene", true], ["Material grade", "Injection Grade", false], ["Unit of measure", "Kilogram (kg)", false], ["Material status", "Draft", false]]],
    ["Technical & quality", "Key specifications used by QC and production.", [["Melt flow index", "12 g/10 min", false], ["Density", "0.90 g/cm³", false], ["Color", "Natural", false], ["Food-contact grade", "Approved", false], ["Storage condition", "Dry warehouse", false], ["Shelf life", "24 months", false]]],
    ["Sourcing & stock", "Default supplier and replenishment controls.", [["Preferred supplier", "Bengal Polymer Trading", false], ["Origin country", "Bangladesh", false], ["Standard cost", "৳ 132 / kg", false], ["Reorder point", "15,000 kg", false]]],
  ] as const;
  return <div className="raw-form-layout"><form className="company-form-panel raw-material-form" onSubmit={(event) => { event.preventDefault(); notify("Raw material created"); }}>{sections.map(([title, note, fields]) => <section className="company-form-section" key={title}><div className="product-form-heading"><h2>{title}</h2><p>{note}</p></div><div className="company-field-grid">{fields.map(([label, value, required]) => formField(label, value, required))}</div></section>)}<footer className="company-form-footer"><span><Icon name="shield" size={14} />Draft saved locally</span><div><Link href="/raw-materials/materials" className="secondary-button"><Icon name="arrow-right" size={14} />Cancel</Link><button className="primary-button" type="submit"><Icon name="check" size={15} />Create material</button></div></footer></form><aside className="raw-form-aside"><section className="product-panel raw-reference-photo"><h2>Material reference photo</h2><MaterialPhoto photo="pp" label="PP Homopolymer Resin" /><p>Natural PP pellet sample · imagery may be replaced after QC approval.</p></section><section className="product-panel raw-checklist"><h2>Validation checklist</h2><p>Required before material becomes available to production.</p>{["Material family selected", "Supplier qualification complete", "Technical specification attached", "QC sampling plan assigned"].map((item) => <div key={item}><Icon name="check" size={14} />{item}</div>)}</section></aside></div>;
}

type MaterialDetailProfile = {
  familyName: string;
  category: string;
  country: string;
  supplier: string;
  specificationLabel: string;
  specificationValue: string;
  physicalLabel: string;
  physicalValue: string;
  compliance: string;
};

const materialDetailProfiles: Record<string, MaterialDetailProfile> = {
  "RM-PP-001": { familyName: "Polypropylene (PP)", category: "Virgin polymer", country: "Bangladesh", supplier: "Bengal Polymer Trading", specificationLabel: "Melt flow index", specificationValue: "12 g/10 min", physicalLabel: "Density", physicalValue: "0.90 g/cm³", compliance: "Food-contact approved" },
  "RM-PE-002": { familyName: "Low-density polyethylene (LDPE)", category: "Virgin polymer", country: "Qatar", supplier: "Gulf Polymer Trading", specificationLabel: "Melt flow index", specificationValue: "2.0 g/10 min", physicalLabel: "Density", physicalValue: "0.92 g/cm³", compliance: "Food-contact approved" },
  "RM-PE-003": { familyName: "High-density polyethylene (HDPE)", category: "Virgin polymer", country: "Saudi Arabia", supplier: "Eastern Resin Imports", specificationLabel: "Melt flow index", specificationValue: "0.35 g/10 min", physicalLabel: "Density", physicalValue: "0.95 g/cm³", compliance: "Food-contact approved" },
  "RM-PET-004": { familyName: "Polyethylene terephthalate (PET)", category: "Virgin polymer", country: "China", supplier: "Eastern Resin Imports", specificationLabel: "Intrinsic viscosity", specificationValue: "0.80 dL/g", physicalLabel: "Bulk density", physicalValue: "0.85 g/cm³", compliance: "Bottle and food-contact approved" },
  "RM-PVC-005": { familyName: "Polyvinyl chloride (PVC)", category: "Virgin polymer", country: "India", supplier: "Bengal Chemical Trading", specificationLabel: "K-value", specificationValue: "67", physicalLabel: "Bulk density", physicalValue: "0.56 g/cm³", compliance: "Industrial application" },
  "RM-ABS-006": { familyName: "ABS copolymer", category: "Engineering polymer", country: "South Korea", supplier: "Korea Engineering Polymers", specificationLabel: "Melt flow rate", specificationValue: "18 g/10 min", physicalLabel: "Density", physicalValue: "1.04 g/cm³", compliance: "Industrial application" },
  "RM-MB-007": { familyName: "Color masterbatch", category: "Pigment concentrate", country: "Bangladesh", supplier: "Bengal Colors Ltd.", specificationLabel: "Dosing range", specificationValue: "1.5–2.0%", physicalLabel: "Carrier resin", physicalValue: "Polypropylene", compliance: "Approved colorant" },
  "RM-MB-008": { familyName: "Color masterbatch", category: "Pigment concentrate", country: "Bangladesh", supplier: "Bengal Colors Ltd.", specificationLabel: "Dosing range", specificationValue: "1.0–1.8%", physicalLabel: "Carrier resin", physicalValue: "Polypropylene", compliance: "QC review pending" },
};

function MaterialDetails({ notify, materialCode }: { notify: Notify; materialCode?: string }) {
  const material = materials.find((item) => item.code === materialCode) ?? materials[0];
  const profile = materialDetailProfiles[material.code] ?? materialDetailProfiles["RM-PP-001"];
  const stockQuantity = Number(material.stock.replace(/[^0-9]/g, ""));
  const allocation = [
    ["Gazipur Plant", `${Math.round(stockQuantity * 0.51).toLocaleString("en-US")} kg`, "76%"],
    ["Narayanganj Plant", `${Math.round(stockQuantity * 0.32).toLocaleString("en-US")} kg`, "48%"],
    ["Chattogram Depot", `${Math.round(stockQuantity * 0.17).toLocaleString("en-US")} kg`, "25%"],
  ];
  const details = [
    ["Material family", profile.familyName],
    ["Standard cost", material.price],
    ["Stock on hand", material.stock],
    ["Country of origin", profile.country],
    ["Preferred supplier", profile.supplier],
    ["QC status", material.status === "QC Hold" ? "On hold" : "Released"],
    [profile.specificationLabel, profile.specificationValue],
    [profile.physicalLabel, profile.physicalValue],
    ["Compliance", profile.compliance],
  ];
  const activity = [
    ["Goods received", `${material.code} · Latest receipt from ${profile.supplier}`, "05 Oct · 13:18"],
    [material.status === "QC Hold" ? "QC hold posted" : "QC release posted", `${material.name} incoming lot inspection updated`, "06 Oct · 09:42"],
    ["Stock movement", `${material.stock} currently available across operating sites`, "07 Oct · 08:30"],
  ];

  return <><section className="raw-detail-grid"><article className="product-panel raw-detail-photo"><MaterialPhoto photo={material.photo} label={material.name} /><footer><Status value={material.status} /><span>Sample image · {material.code}</span></footer></article><div className="raw-detail-copy"><article className="product-panel raw-detail-summary"><h2>{material.name}</h2><p>{material.code} · {profile.category} · {material.grade}</p><dl>{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></article><article className="product-panel raw-allocation"><header><h2>Stock allocation</h2><button type="button" onClick={() => notify(`${material.name} lots opened`)}>View lots →</button></header>{allocation.map(([name, value, width]) => <div key={name}><span>{name}</span><i><b style={{ width }} /></i><strong>{value}</strong></div>)}</article></div></section><section className="product-panel raw-activity"><header><h2>Recent material activity</h2><button type="button" onClick={() => notify(`${material.name} history opened`)}>Full history →</button></header>{activity.map(([title, note, time]) => <article key={title}><i /><span><strong>{title}</strong><small>{note}</small></span><time>{time}</time></article>)}</section></>;
}

function MaterialCard({ material, href }: { material: MaterialRecord; href?: string }) {
  const content = <><MaterialPhoto photo={material.photo} label={material.name} /><strong>{material.name}</strong><small>{material.code} · {material.grade}</small><footer><b>{material.price}</b><span>{material.stock} available</span></footer></>;
  return href ? <Link className="raw-material-card" href={href}>{content}</Link> : <article className="raw-material-card">{content}</article>;
}

function PolymerManagement({ notify }: { notify: Notify }) {
  const featured = [materials[0], materials[2], materials[3], materials[4]];
  const additional = [[materials[1], "LDPE Film Grade"], [materials[5], "ABS Injection Grade"], [{ ...materials[0], photo: "regrind" as MaterialPhotoKey, name: "Recycled PP Black Regrind", code: "RM-RPP-012", stock: "16,400 kg" }, "Recycled PP Black Regrind"]] as const;
  return <><SummaryCards metrics={materialSummary.polymers} /><section className="raw-material-card-grid raw-polymer-grid">{featured.map((item) => <MaterialCard key={item.code} material={item} href={`/raw-materials/polymers/${item.family.toLowerCase()}`} />)}</section><section className="product-panel raw-family-list"><header><h2>Additional polymer families</h2><button type="button" onClick={() => notify("Polymer family manager opened")}>Manage families →</button></header><div>{additional.map(([item]) => <article key={item.code}><MaterialPhoto photo={item.photo} label={item.name} /><span><strong>{item.name}</strong><small>{item.grade} · {item.stock}</small></span></article>)}</div></section></>;
}

function PolymerProfile({ screen, notify }: { screen: 6 | 7 | 8 | 9 | 10; notify: Notify }) {
  const profile = polymerProfiles[screen];
  const metrics: MaterialMetric[] = [
    { label: "Active grades", value: "3", note: "Approved standards", icon: "app-grid", tone: "blue" },
    { label: "Stock on hand", value: profile.stock, note: "Across warehouses", icon: "check", tone: "mint" },
    { label: "Suppliers", value: profile.suppliers, note: "Qualified partners", icon: "people", tone: "violet" },
    { label: "QC pass rate", value: "99.2%", note: "Last 30 days", icon: "shield", tone: "orange" },
  ];
  return <><SummaryCards metrics={metrics} /><section className="raw-profile-grid"><article className="product-panel raw-profile-card"><header><h2>{profile.family} material profile</h2><button type="button" onClick={() => notify(`${profile.family} specification opened`)}>View specification →</button></header><div className="raw-profile-identity"><MaterialPhoto photo={profile.photo} label={profile.name} /><span><h3>{profile.name}</h3><p>Polymer master · Multiple approved grades</p><Status value="Active material group" /></span></div><dl>{profile.properties.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></article><article className="product-panel raw-approved-grades"><header><h2>Approved grades</h2><button type="button" onClick={() => notify("Grade manager opened")}>Manage grades →</button></header>{profile.grades.map(([name, note, price]) => <div key={name}><MaterialPhoto photo={profile.photo} label={name} /><span><strong>{name}</strong><small>{note} · QC approved</small></span><b>{price}</b></div>)}<Notice>Grade-level specs and approved suppliers are maintained separately.</Notice></article></section><section className="product-panel raw-applications"><h2>Typical applications</h2><div>{profile.applications.map((item, index) => <article key={item}><span><Icon name={index === 1 ? "factory" : index === 2 ? "document" : "app-grid"} size={18} /></span><strong>{item}</strong><small>Material family: {profile.family}</small><b>Qualified use</b></article>)}</div></section></>;
}

function Masterbatch({ notify }: { notify: Notify }) {
  const cards: MaterialRecord[] = [materials[6], materials[7], { ...materials[6], name: "Royal Blue MB-226", code: "MB-226", stock: "3,200 kg" }, { ...materials[7], name: "Signal Red MB-142", code: "MB-142", stock: "2,650 kg" }];
  return <><SummaryCards metrics={materialSummary.masterbatch} /><section className="raw-material-card-grid">{cards.map((item) => <MaterialCard key={item.name} material={item} />)}</section><section className="product-panel raw-dosing"><header><h2>Typical dosing guidance</h2><button type="button" onClick={() => notify("Color formula library opened")}>View color formulas →</button></header><div>{[["Bottle caps", "PP Blue MB-214", "1.5–2.0%"], ["Industrial crates", "HDPE Blue MB-226", "2.0–2.5%"], ["Consumer products", "PP Red MB-118", "1.0–1.8%"]].map(([title, note, value]) => <article key={title}><strong>{title}</strong><small>{note}</small><b>{value}</b></article>)}</div></section></>;
}

function Additives({ notify }: { notify: Notify }) {
  const additives: MaterialRecord[] = [{ name: "Calcium Carbonate Filler", code: "RM-ADD-009", family: "Mineral Filler", grade: "5–20% dosage", price: "৳ 38 / kg", stock: "32,500 kg", status: "Active", photo: "calcium" }, { name: "Slip Agent Additive", code: "RM-ADD-010", family: "Processing Aid", grade: "0.1–0.5% dosage", price: "৳ 410 / kg", stock: "2,160 kg", status: "Active", photo: "slip" }];
  return <><SummaryCards metrics={materialSummary.additives} /><section className="raw-feature-grid"><article className="product-panel"><header><h2>Featured additives</h2><button type="button" onClick={() => notify("All additives opened")}>View all additives →</button></header><div className="raw-material-card-grid">{additives.map((item) => <MaterialCard key={item.code} material={item} />)}</div></article><article className="product-panel raw-controls"><header><h2>Recommended controls</h2><button type="button" onClick={() => notify("Specification library opened")}>Specification library →</button></header>{[["Calcium Carbonate Filler", "5–20% dosage · Dry storage"], ["Slip Agent Additive", "0.1–0.5% dosage · Temperature controlled"], ["UV Stabilizer", "0.3–1.2% dosage · Light protected"], ["Antioxidant 1010", "0.1–0.3% dosage · Sealed packaging"]].map(([title, note]) => <div key={title}><span><Icon name="shield" size={15} /></span><p><strong>{title}</strong><small>{note}</small></p></div>)}</article></section><Notice>Additive usage is controlled by approved BOM and production recipe versions.</Notice></>;
}

function Recycled() {
  const items: MaterialRecord[] = [{ name: "Recycled PET Flakes", code: "RM-RPET-011", family: "PCR feedstock", grade: "Mixed washed", price: "৳ 68 / kg", stock: "24,800 kg", status: "Active", photo: "rpet" }, { name: "Recycled PP Black Regrind", code: "RM-RPP-012", family: "PCR feedstock", grade: "Black regrind", price: "৳ 54 / kg", stock: "16,400 kg", status: "Active", photo: "regrind" }, { name: "rPET Clear Washed Flakes", code: "RM-RPET-015", family: "PCR feedstock", grade: "Clear washed", price: "৳ 74 / kg", stock: "9,200 kg", status: "Active", photo: "rpet" }, { name: "rHDPE Mixed Regrind", code: "RM-RHDPE-018", family: "PCR feedstock", grade: "Mixed regrind", price: "৳ 49 / kg", stock: "7,600 kg", status: "Active", photo: "regrind" }];
  return <><SummaryCards metrics={materialSummary.recycled} /><section className="raw-material-card-grid">{items.map((item) => <MaterialCard key={item.code} material={item} />)}</section><section className="product-panel raw-quality-gate"><h2>Quality gate</h2><div>{[["Source verification", "Supplier and collection stream"], ["Wash & contamination", "Moisture / foreign matter"], ["Blend eligibility", "Approved recycle ratio"]].map(([title, note]) => <article key={title}><span><Icon name="check" size={16} /></span><strong>{title}</strong><small>{note}</small><b>Required</b></article>)}</div></section></>;
}

type GenericRow = { title: string; subtitle: string; photo: MaterialPhotoKey; cells: string[]; status: string };

function DataTable({ metrics, columns, rows, total, notify }: { metrics: MaterialMetric[]; columns: string[]; rows: GenericRow[]; total: string; notify: Notify }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => rows.filter((row) => `${row.title} ${row.subtitle} ${row.cells.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [query, rows]);
  return <><SummaryCards metrics={metrics} /><section className="company-directory-panel raw-directory-panel"><Toolbar query={query} onQuery={setQuery} notify={notify} /><div className="company-table-scroll"><table className="company-table raw-table"><thead><tr>{columns.map((label) => <th key={label}>{label}</th>)}<th>Status</th><th /></tr></thead><tbody>{filtered.map((row) => <tr key={row.subtitle}><td><div className="raw-material-identity"><MaterialPhoto photo={row.photo} label={row.title} /><span><strong>{row.title}</strong><small>{row.subtitle}</small></span></div></td>{row.cells.map((cell, index) => <td data-label={columns[index + 1]} key={`${cell}-${index}`}>{cell}</td>)}<td data-label="Status"><Status value={row.status} /></td><td><button type="button" className="row-more-button" onClick={() => notify(`${row.title} actions opened`)}><Icon name="more" size={16} /></button></td></tr>)}</tbody></table></div><Pagination count={filtered.length} total={total} /></section></>;
}

function Grades({ notify }: { notify: Notify }) {
  const rows: GenericRow[] = tableRows.grades.map((row) => ({ title: row[0], subtitle: row[1], photo: row[7] as MaterialPhotoKey, cells: [row[2], row[3], row[4], row[5]], status: row[6] }));
  return <DataTable metrics={materialSummary.grades} columns={["Grade / Material", "Polymer", "MFI / IV", "Application", "Stock"]} rows={rows} total="92" notify={notify} />;
}

function Specification({ notify }: { notify: Notify }) {
  const parameters = [["Intrinsic viscosity", "0.80 ± 0.02 dL/g"], ["Moisture", "≤ 50 ppm"], ["Acetaldehyde", "≤ 1.0 ppm"], ["Color L*", "≥ 82"], ["Black specks", "≤ 2 per 100 g"], ["Bulk density", "0.85 ± 0.04 g/ml"], ["Melting point", "246–252 °C"], ["Food contact", "Compliant"], ["Sampling plan", "AQL 1.0"]];
  return <><section className="product-panel raw-spec-hero"><MaterialPhoto photo="pet" label="PET Bottle Grade Resin" /><span><h2>PET Bottle Grade Resin</h2><p>RM-PET-004 · Specification PET-BG80 · Version 2.6</p></span><Status value="Approved" /></section><section className="raw-spec-grid"><article className="product-panel raw-parameters"><header><h2>Quality parameters</h2><button type="button" onClick={() => notify("Revision history opened")}>Revision history →</button></header><dl>{parameters.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></article><article className="product-panel raw-documents"><header><h2>Documents & release</h2><button type="button" onClick={() => notify("Specification documents opened")}>Open documents →</button></header>{[["Supplier certificate of analysis", "Attached"], ["Food-contact declaration", "Current"], ["QC incoming test method", "QC-024"], ["Approved by QA Lead", "02 Oct 2026"]].map(([title, value], index) => <div key={title}><Icon name={index === 3 ? "check" : "document"} size={15} /><span>{title}</span><b>{value}</b></div>)}<Notice>Only released lots can be issued to production.</Notice></article></section><section className="product-panel raw-activity"><header><h2>Revision and approval trail</h2><button type="button" onClick={() => notify("Audit history opened")}>Open audit history →</button></header>{[["Version 2.6 approved", "Nusrat Jahan approved updated moisture and acetaldehyde limits", "02 Oct · 11:24"], ["Supplier document verified", "Eastern Resin Imports certificate of analysis linked to PET-BG80", "01 Oct · 15:08"], ["QC test method reviewed", "Sampling frequency confirmed for incoming PET bottle-grade lots", "29 Sep · 09:42"]].map(([title, note, time]) => <article key={title}><i /><span><strong>{title}</strong><small>{note}</small></span><time>{time}</time></article>)}</section></>;
}

function BatchesOrLots({ screen, notify }: { screen: 16 | 17; notify: Notify }) {
  const isBatch = screen === 16;
  const source = isBatch ? tableRows.batches : tableRows.lots;
  const rows: GenericRow[] = source.map((row) => ({ title: row[0], subtitle: row[1], photo: row[7] as MaterialPhotoKey, cells: [row[2], row[3], row[4], row[5]], status: row[6] }));
  return <DataTable metrics={materialSummary[isBatch ? "batches" : "lots"]} columns={isBatch ? ["Batch / Material", "Received", "Supplier", "Quantity", "QC result"] : ["Lot / Material", "Batch", "Location", "Available", "Reserved"]} rows={rows} total={isBatch ? "184" : "624"} notify={notify} />;
}

function SupplierMapping({ notify }: { notify: Notify }) {
  const rows: GenericRow[] = tableRows.suppliers.map((row) => ({ title: row[0], subtitle: row[1], photo: row[7] as MaterialPhotoKey, cells: [row[2], row[3], row[4], row[5]], status: row[6] }));
  return <DataTable metrics={materialSummary.suppliers} columns={["Material", "Supplier", "Origin", "Lead time", "Contract rate"]} rows={rows} total="412" notify={notify} />;
}

function Analytics({ screen, notify }: { screen: 19 | 20; notify: Notify }) {
  const price = screen === 19;
  const list = price ? [[materials[0], "+2.3%"], [materials[3], "+4.1%"], [materials[1], "−1.7%"], [materials[6], "+0.8%"]] as const : [];
  return <><SummaryCards metrics={materialSummary[price ? "prices" : "consumption"]} /><section className="raw-analytics-grid"><article className="product-panel raw-chart-panel"><header><div><h2>{price ? "PP resin · monthly price trend" : "Monthly consumption"}</h2><p>{price ? "Standard cost and supplier quotation" : "Actual issued and BOM standard"}</p></div><button type="button" onClick={() => notify("Full analytics report opened")}>{price ? "All materials" : "Full report"} →</button></header><div className="product-chart-legend"><i className="blue" />{price ? "Standard cost" : "Actual issued"}<i className="mint" />{price ? "Supplier quotation" : "BOM standard"}</div><div className="product-bar-chart raw-bar-chart">{[38, 42, 49, 46, 57, 64, 72].map((height, index) => <span key={index} style={{ height: `${height}%` }} className={index % 2 ? "mint" : "blue"}><small>{["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"][index]}</small></span>)}</div></article>{price ? <article className="product-panel raw-price-changes"><header><h2>Latest price changes</h2><button type="button" onClick={() => notify("Supplier quotations opened")}>View quotations →</button></header>{list.map(([item, change]) => <div key={item.code}><MaterialPhoto photo={item.photo} label={item.name} /><span><strong>{item.name}</strong><small>{item.price} · effective 01 Oct</small></span><b>{change}</b></div>)}</article> : <article className="product-panel raw-usage"><header><h2>Usage by material family</h2><button type="button" onClick={() => notify("Usage mix opened")}>Analyze mix →</button></header>{[["PET resin", "138.2 t", "88%"], ["PP resin", "112.4 t", "72%"], ["PE resin", "94.6 t", "61%"], ["PVC resin", "38.8 t", "29%"], ["Masterbatch", "22.4 t", "18%"], ["Other input", "22.2 t", "14%"]].map(([name, value, width]) => <div key={name}><span>{name}</span><i><b style={{ width }} /></i><strong>{value}</strong></div>)}</article>}</section><section className="product-panel raw-revisions"><h2>{price ? "Approved cost revisions" : "Plant comparison"}</h2><div>{(price ? [["Oct 2026", "+2.3% month on month", "৳ 132 / kg"], ["Sep 2026", "+1.6% month on month", "৳ 129 / kg"], ["Aug 2026", "+3.3% month on month", "৳ 127 / kg"], ["Jul 2026", "−0.8% month on month", "৳ 123 / kg"]] : [["Gazipur Plant", "97.2% yield", "218.4 t"], ["Narayanganj Plant", "96.4% yield", "146.6 t"], ["Chattogram Unit", "96.1% yield", "63.6 t"]]).map(([title, note, value]) => <article key={title}><strong>{title}</strong><small>{note}</small><b>{value}</b></article>)}</div></section></>;
}

function RawMaterialMain({ screen, notify, materialCode }: { screen: RawMaterialScreen; notify: Notify; materialCode?: string }) {
  let body: ReactNode;
  if (screen === 1) body = <Dashboard notify={notify} />;
  else if (screen === 2) body = <MaterialDirectory notify={notify} />;
  else if (screen === 3) body = <MaterialForm notify={notify} />;
  else if (screen === 4) body = <MaterialDetails notify={notify} materialCode={materialCode} />;
  else if (screen === 5) body = <PolymerManagement notify={notify} />;
  else if ([6, 7, 8, 9, 10].includes(screen)) body = <PolymerProfile screen={screen as 6 | 7 | 8 | 9 | 10} notify={notify} />;
  else if (screen === 11) body = <Masterbatch notify={notify} />;
  else if (screen === 12) body = <Additives notify={notify} />;
  else if (screen === 13) body = <Recycled />;
  else if (screen === 14) body = <Grades notify={notify} />;
  else if (screen === 15) body = <Specification notify={notify} />;
  else if (screen === 16 || screen === 17) body = <BatchesOrLots screen={screen} notify={notify} />;
  else if (screen === 18) body = <SupplierMapping notify={notify} />;
  else body = <Analytics screen={screen as 19 | 20} notify={notify} />;
  return <main className="main-content product-master-main raw-material-main" id="main-content"><RawHeader screen={screen} notify={notify} />{body}</main>;
}

export function RawMaterialScreen({ screen, materialCode }: { screen: RawMaterialScreen; materialCode?: string }) {
  return <AppShell section="materials">{(notify) => <RawMaterialMain screen={screen} notify={notify} materialCode={materialCode} />}</AppShell>;
}
