"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { MaterialThumb } from "@/components/bom-recipes/bom-shared";
import { productionHeaders, type ProductionMetric, type ProductionProduct, type ProductionScreen } from "./production-data";

export function ProductionHeader({ screen, notify }: { screen: ProductionScreen; notify: Notify }) {
  const config = productionHeaders[screen];
  const className = config.secondary ? "secondary-button procurement-heading-button" : "primary-button procurement-heading-button";
  const action = config.action && (config.href
    ? <Link className={className} href={config.href}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</Link>
    : <button className={className} type="button" onClick={() => notify(`${config.action} completed`)}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</button>);
  return <div className="page-heading-row product-page-heading-row procurement-heading-row production-heading-row"><div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div><div className="company-heading-actions"><PageFilters onAction={notify} />{action}</div></div>;
}

export function ProductionSummary({ metrics }: { metrics: ProductionMetric[] }) {
  return <section className="company-summary-grid procurement-summary-grid production-summary-grid" aria-label="Production summary">{metrics.map((item) => <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}><span className="company-summary-icon"><Icon name={item.icon} size={22} /></span><div><p>{item.label}</p><div className="company-summary-value"><strong>{item.value}</strong><span>{item.note}</span></div></div></article>)}</section>;
}

export function ProductionPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`product-panel procurement-panel production-panel ${className}`}>{children}</section>;
}

export function PanelHeader({ title, note, action, href, onAction }: { title: string; note?: string; action?: string; href?: string; onAction?: () => void }) {
  return <header className="production-panel-header"><span><h2>{title}</h2>{note && <p>{note}</p>}</span>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={onAction}>{action} →</button>)}</header>;
}

export function ProductThumb({ product, className = "" }: { product: ProductionProduct; className?: string }) {
  return <img className={`production-product-photo ${className}`} src={product.image} alt={product.name} />;
}

export function ProductCell({ product, subtitle, href }: { product: ProductionProduct; subtitle?: string; href?: string }) {
  const content = <><ProductThumb product={product} /><span><strong>{product.name}</strong><small>{subtitle ?? product.code}</small></span></>;
  return href ? <Link href={href} className="production-product-cell">{content}</Link> : <div className="production-product-cell">{content}</div>;
}

export function ProductHero({ product, subtitle, status }: { product: ProductionProduct; subtitle?: string; status?: string }) {
  return <div className="production-product-hero"><ProductThumb product={product} /><span><strong>{product.name}</strong><small>{product.code} · {product.bom}</small><b>{subtitle ?? "120,000 pcs planned"}</b></span>{status && <ProductionStatus value={status} />}</div>;
}

export function ProductionStatus({ value }: { value: string }) {
  return <span className={`company-status procurement-status production-status status-${value.toLowerCase().replaceAll(" ", "-").replaceAll("/", "-")}`}><i />{value}</span>;
}

export function InfoGrid({ items, className = "" }: { items: Array<[string, string]>; className?: string }) {
  return <dl className={`production-info-grid ${className}`}>{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function FieldGrid({ fields, className = "" }: { fields: Array<[string, string]>; className?: string }) {
  return <div className={`company-field-grid procurement-field-grid production-field-grid ${className}`}>{fields.map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div>;
}

export function StageFlow({ items, active = items.length - 1 }: { items: string[]; active?: number }) {
  return <div className="production-stage-flow">{items.map((item, index) => <span className={index < active ? "is-done" : index === active ? "is-active" : ""} key={item}>{item}</span>)}</div>;
}

export function StatTiles({ items, tone = "plain" }: { items: Array<[string, string]>; tone?: "plain" | "mint" | "orange" }) {
  return <div className={`production-stat-tiles is-${tone}`}>{items.map(([label, value]) => <article key={label}><small>{label}</small><strong>{value}</strong></article>)}</div>;
}

export function RecordList({ items }: { items: Array<[string, string, string, string?]> }) {
  return <div className="production-record-list">{items.map(([title, note, state, href]) => { const content = <><span className="production-record-icon"><Icon name="document" size={16} /></span><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></>; return href ? <Link href={href} key={`${title}-${note}`}>{content}</Link> : <article key={`${title}-${note}`}>{content}</article>; })}</div>;
}

export function Timeline({ items }: { items: Array<[string, string, string]> }) {
  return <div className="production-timeline">{items.map(([title, note, state]) => <article key={title}><i /><span><strong>{title}</strong><small>{note}</small><b>{state}</b></span></article>)}</div>;
}

export function Notice({ children, warning = false }: { children: ReactNode; warning?: boolean }) {
  return <div className={`production-notice ${warning ? "is-warning" : ""}`}>{children}</div>;
}

export function Bars({ labels, values }: { labels: string[]; values: number[] }) {
  return <div className="production-bars">{labels.map((label, index) => <div key={`${label}-${index}`}><i style={{ height: `${values[index]}%` }} /><span>{label}</span></div>)}</div>;
}

export function HorizontalBars({ items }: { items: Array<[string, string, number]> }) {
  return <div className="production-horizontal-bars">{items.map(([label, value, width]) => <article key={label}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></article>)}</div>;
}

export function ProgressBar({ value = 70, label = "84,000 of 120,000 pieces produced" }: { value?: number; label?: string }) {
  return <div className="production-progress"><i><b style={{ width: `${value}%` }} /></i><span><small>{label}</small><strong>{value}%</strong></span></div>;
}

export function MachineCard({ status = "Running" }: { status?: string }) {
  return <div className="production-machine-card"><span><Icon name="gear" size={19} /></span><div><strong>Blow Molding Line BM-04</strong><small>4-cavity PET line · Gazipur Plant · Mold PET-500-04</small></div><ProductionStatus value={status} /></div>;
}

export function ProductionToolbar({ query, onQuery, placeholder, notify }: { query: string; onQuery: (value: string) => void; placeholder: string; notify: Notify }) {
  const [plant, setPlant] = useState("All plants");
  const [status, setStatus] = useState("All status");
  return <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder={placeholder} /></label><div className="company-view-controls"><select aria-label="Plant" value={plant} onChange={(event) => { setPlant(event.target.value); notify(`Plant filter: ${event.target.value}`); }}><option>All plants</option><option>Gazipur</option><option>Narayanganj</option><option>Chattogram</option></select><select aria-label="Status" value={status} onChange={(event) => { setStatus(event.target.value); notify(`Status filter: ${event.target.value}`); }}><option>All status</option><option>Running</option><option>Pending</option><option>Closed</option></select><button type="button" className="export-button" onClick={() => notify("Production data exported")}><Icon name="download" size={15} />Export</button></div></div>;
}

export function ProductionTableFooter({ shown, total, noun, notify }: { shown: number; total: number; noun: string; notify: Notify }) {
  const [page, setPage] = useState(1);
  const selectPage = (next: number) => { setPage(next); notify(`${noun} page ${next} selected`); };
  return <footer className="company-table-footer"><span>Showing {shown ? 1 : 0}–{shown} of {total} {noun}</span><nav aria-label="Pagination"><button type="button" disabled={page === 1} onClick={() => selectPage(Math.max(1, page - 1))}>‹</button>{[1, 2, 3].map((item) => <button type="button" key={item} className={page === item ? "is-current" : ""} onClick={() => selectPage(item)}>{item}</button>)}<button type="button" disabled={page === 3} onClick={() => selectPage(Math.min(3, page + 1))}>›</button></nav></footer>;
}

export function MaterialCell({ name, code, subtitle }: { name: string; code: string; subtitle?: string }) {
  return <div className="production-material-cell"><MaterialThumb code={code} name={name} /><span><strong>{name}</strong><small>{subtitle ?? code}</small></span></div>;
}
