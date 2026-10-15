"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { moldHeaders, type MoldMetric, type MoldRecord, type MoldScreen } from "./mold-data";

export function MoldHeader({ screen, notify, recordCode }: { screen: MoldScreen; notify: Notify; recordCode?: string }) {
  const config = moldHeaders[screen];
  const [plant, setPlant] = useState("Gazipur Plant");
  const href = screen === 4 ? `/molds/${recordCode ?? "PET-500-04"}/edit` : config.href;
  return <div className="page-heading-row product-page-heading-row procurement-heading-row production-heading-row"><div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div><div className="company-heading-actions"><div className="page-filters"><select className="filter-button" aria-label="Plant" value={plant} onChange={(event) => { setPlant(event.target.value); notify(`Plant filter: ${event.target.value}`); }}><option>Gazipur Plant</option><option>Narayanganj Plant</option><option>All plants</option></select><button className="filter-button" type="button" onClick={() => notify("Dashboard date: 07 Oct 2026")}><Icon name="calendar" size={16} />07 Oct 2026<Icon name="chevron-down" size={13} /></button></div>{config.action && (href ? <Link className={config.secondary ? "secondary-button procurement-heading-button" : "primary-button procurement-heading-button"} href={href}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</Link> : <button className={config.secondary ? "secondary-button procurement-heading-button" : "primary-button procurement-heading-button"} type="button" onClick={() => notify(`${config.action} completed`)}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</button>)}</div></div>;
}

export function MoldSummary({ metrics }: { metrics: MoldMetric[] }) {
  return <section className="company-summary-grid procurement-summary-grid production-summary-grid" aria-label="Mold summary">{metrics.map((item) => <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}><span className="company-summary-icon"><Icon name={item.icon} size={22} /></span><div><p>{item.label}</p><div className="company-summary-value"><strong>{item.value}</strong><span>{item.note}</span></div></div></article>)}</section>;
}

export function MoldPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`product-panel procurement-panel production-panel machine-panel mold-panel ${className}`}>{children}</section>;
}

export function PanelTitle({ title, note, action, href, notify }: { title: string; note?: string; action?: string; href?: string; notify?: Notify }) {
  return <header className="production-panel-header"><span><h2>{title}</h2>{note && <p>{note}</p>}</span>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={() => notify?.(`${action} opened`)}>{action} →</button>)}</header>;
}

export function MoldPhoto({ mold, className = "" }: { mold: MoldRecord; className?: string }) {
  return <img className={`machine-photo mold-photo ${className}`} src={mold.image} alt={`${mold.code} ${mold.name}`} />;
}

export function MoldIdentity({ mold, href = `/molds/${mold.code}` }: { mold: MoldRecord; href?: string | null }) {
  const content = <><MoldPhoto mold={mold} /><span><strong>{mold.code} · {mold.name}</strong><small>{mold.type} · {mold.cavities} cavities</small></span></>;
  return href ? <Link className="machine-identity mold-identity" href={href}>{content}</Link> : <div className="machine-identity mold-identity">{content}</div>;
}

export function MoldStatus({ value }: { value: string }) {
  return <span className={`company-status procurement-status production-status status-${value.toLowerCase().replaceAll(" ", "-")}`}><i />{value}</span>;
}

export function InfoTiles({ items, className = "" }: { items: Array<[string, string]>; className?: string }) {
  return <dl className={`production-info-grid ${className}`}>{items.map(([label, value]) => <div key={`${label}-${value}`}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function MoldToolbar({ query, onQuery, notify }: { query: string; onQuery: (value: string) => void; notify: Notify }) {
  const [type, setType] = useState("All types");
  const [status, setStatus] = useState("All status");
  return <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Search mold, product or machine" /></label><div className="company-view-controls"><select aria-label="Mold type" value={type} onChange={(event) => { setType(event.target.value); notify(`Mold type: ${event.target.value}`); }}><option>All types</option><option>Stretch blow</option><option>Injection</option></select><select aria-label="Status" value={status} onChange={(event) => { setStatus(event.target.value); notify(`Status: ${event.target.value}`); }}><option>All status</option><option>In production</option><option>Available</option><option>Maintenance due</option></select><button type="button" className="export-button" onClick={() => notify("Mold register exported")}><Icon name="download" size={15} />Export</button></div></div>;
}

export function TableFooter({ shown, total, noun, notify }: { shown: number; total: number; noun: string; notify: Notify }) {
  const [page, setPage] = useState(1);
  const select = (next: number) => { setPage(next); notify(`${noun} page ${next} selected`); };
  return <footer className="company-table-footer"><span>Showing {shown ? 1 : 0}–{shown} of {total} {noun}</span><nav aria-label="Pagination"><button type="button" disabled={page === 1} onClick={() => select(Math.max(1, page - 1))}>‹</button>{[1, 2, 3].map((value) => <button type="button" key={value} className={page === value ? "is-current" : ""} onClick={() => select(value)}>{value}</button>)}<button type="button" disabled={page === 3} onClick={() => select(Math.min(3, page + 1))}>›</button></nav></footer>;
}

export function Bars({ labels, values, mint = false }: { labels: string[]; values: number[]; mint?: boolean }) {
  return <div className={`production-bars machine-bars ${mint ? "is-alternating" : ""}`}>{labels.map((label, index) => <div key={`${label}-${index}`}><i style={{ height: `${values[index]}%` }} /><span>{label}</span></div>)}</div>;
}

export function HorizontalBars({ items }: { items: Array<[string, string, number]> }) {
  return <div className="production-horizontal-bars machine-horizontal-bars">{items.map(([label, value, width], index) => <article key={`${label}-${index}`}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></article>)}</div>;
}

export function Timeline({ items }: { items: Array<[string, string, string]> }) {
  return <div className="production-timeline machine-timeline">{items.map(([title, note, state], index) => <article key={`${title}-${index}`}><i /><span><strong>{title}</strong><small>{note}</small><b>{state}</b></span></article>)}</div>;
}
