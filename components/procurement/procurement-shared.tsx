"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { MaterialThumb } from "@/components/bom-recipes/bom-shared";
import { procurementHeaders, type Material, type ProcurementMetric, type ProcurementScreen, type Supplier } from "./procurement-data";

export function ProcurementHeader({ screen, notify, requisitionCode, rfqCode }: { screen: ProcurementScreen; notify: Notify; requisitionCode?: string; rfqCode?: string }) {
  const config = procurementHeaders[screen];
  const dynamicHref = screen === 9
    ? `/procurement/rfqs/new?requisition=${encodeURIComponent(requisitionCode ?? "PR-2026-0094")}`
    : (screen === 12 || screen === 13)
      ? `/procurement/rfqs/${rfqCode ?? "RFQ-2026-0058"}/comparison`
      : config.href;
  const buttonClass = config.secondary ? "secondary-button procurement-heading-button" : "primary-button procurement-heading-button";
  const action = config.action && (dynamicHref ? <Link className={buttonClass} href={dynamicHref}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</Link> : <button className={buttonClass} type="button" onClick={() => notify(`${config.action} selected`)}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</button>);
  return <div className="page-heading-row product-page-heading-row procurement-heading-row"><div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div><div className="company-heading-actions"><PageFilters onAction={notify} />{action}</div></div>;
}

export function ProcurementSummary({ metrics }: { metrics: ProcurementMetric[] }) {
  return <section className="company-summary-grid procurement-summary-grid" aria-label="Procurement summary">{metrics.map((item) => <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}><span className="company-summary-icon"><Icon name={item.icon} size={22} /></span><div><p>{item.label}</p><div className="company-summary-value"><strong>{item.value}</strong><span>{item.note}</span></div></div></article>)}</section>;
}

export function ProcurementPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`product-panel procurement-panel ${className}`}>{children}</section>;
}

export function ProcurementPanelHeader({ title, action, href, onAction }: { title: string; action?: string; href?: string; onAction?: () => void }) {
  return <header className="procurement-panel-header"><h2>{title}</h2>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={onAction}>{action} →</button>)}</header>;
}

export function ProcurementStatus({ value }: { value: string }) {
  return <span className={`company-status procurement-status status-${value.toLowerCase().replaceAll(" ", "-").replaceAll("/", "-")}`}><i />{value}</span>;
}

export function SupplierAvatar({ supplier }: { supplier: Pick<Supplier, "initials" | "tone"> }) {
  return <span className={`procurement-avatar procurement-avatar-${supplier.tone}`}>{supplier.initials}</span>;
}

export function SupplierIdentity({ supplier, href }: { supplier: Supplier; href?: string }) {
  const content = <><SupplierAvatar supplier={supplier} /><span><strong>{supplier.name}</strong><small>{supplier.code} · {supplier.region}</small></span></>;
  return href ? <Link href={href} className="procurement-identity">{content}</Link> : <div className="procurement-identity">{content}</div>;
}

export function MaterialIdentity({ material, href, subtitle }: { material: Material; href?: string; subtitle?: string }) {
  const content = <><MaterialThumb code={material.code} name={material.name} className="procurement-material-thumb" /><span><strong>{material.name}</strong><small>{subtitle ?? material.code}</small></span></>;
  return href ? <Link href={href} className="procurement-material-identity">{content}</Link> : <div className="procurement-material-identity">{content}</div>;
}

export function ProcurementInfoGrid({ items, className = "" }: { items: Array<[string, string]>; className?: string }) {
  return <dl className={`procurement-info-grid ${className}`}>{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function ProcurementNotice({ children }: { children: ReactNode }) {
  return <div className="product-notice procurement-notice"><Icon name="shield" size={16} /><span>{children}</span></div>;
}

export function ProcurementToolbar({ query, onQuery, placeholder, notify }: { query: string; onQuery: (value: string) => void; placeholder: string; notify: Notify }) {
  return <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder={placeholder} /></label><div className="company-view-controls"><select aria-label="Company"><option>All companies</option><option>Delta Polymer</option></select><select aria-label="Status"><option>All status</option><option>Active</option><option>Review</option></select><button type="button" className="export-button" onClick={() => notify("Export prepared")}><Icon name="download" size={15} />Export</button></div></div>;
}

export function ProcurementTableFooter({ shown, total = shown }: { shown: number; total?: number }) {
  return <footer className="company-table-footer"><span>Showing 1–{shown} of {total} records</span><nav aria-label="Pagination"><button type="button" disabled>‹</button><button type="button" className="is-current">1</button>{total > shown && <><button type="button">2</button><button type="button">3</button><button type="button">›</button></>}</nav></footer>;
}

export function ProcurementFieldGrid({ fields }: { fields: Array<[string, string]> }) {
  return <div className="company-field-grid procurement-field-grid">{fields.map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div>;
}

export function WorkflowList({ items }: { items: Array<[string, string, string]> }) {
  return <div className="procurement-workflow-list">{items.map(([title, note, state], index) => <article key={`${title}-${index}`}><span className="procurement-step">{index + 1}</span><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></article>)}</div>;
}

export function DocumentList({ items }: { items: Array<[string, string, string]> }) {
  return <div className="procurement-document-list">{items.map(([title, note, state]) => <article key={title}><span className="procurement-doc-icon"><Icon name="document" size={17} /></span><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></article>)}</div>;
}

export function MaterialPreview({ material, note, value }: { material: Material; note?: string; value?: string }) {
  return <ProcurementPanel className="procurement-material-preview"><h2>Material preview</h2><div className="procurement-preview-image"><MaterialThumb code={material.code} name={material.name} className="procurement-material-large" /></div><div><strong>{material.name}</strong><small>{material.code} · {note ?? material.quantity}</small><b>{value ?? material.amount}</b></div></ProcurementPanel>;
}

export function ActionButton({ icon = "arrow-right", children, onClick }: { icon?: IconName; children: ReactNode; onClick: () => void }) {
  return <button type="button" className="primary-button" onClick={onClick}><Icon name={icon} size={15} />{children}</button>;
}
