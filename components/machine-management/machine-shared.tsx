"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { machineHeaders, type MachineMetric, type MachineRecord, type MachineScreen } from "./machine-data";

export function MachineHeader({ screen, notify, recordCode }: { screen: MachineScreen; notify: Notify; recordCode?: string }) {
  const config = machineHeaders[screen];
  const href = screen === 4 ? `/machines/${recordCode ?? "BM-04"}/edit` : config.href;
  const buttonClass = config.secondary ? "secondary-button procurement-heading-button" : "primary-button procurement-heading-button";
  const action = config.action && (href
    ? <Link className={buttonClass} href={href}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</Link>
    : <button className={buttonClass} type="button" onClick={() => notify(`${config.action} completed`)}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</button>);
  return <div className="page-heading-row product-page-heading-row procurement-heading-row production-heading-row"><div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div><div className="company-heading-actions"><PageFilters onAction={notify} />{action}</div></div>;
}

export function MachineSummary({ metrics }: { metrics: MachineMetric[] }) {
  return <section className="company-summary-grid procurement-summary-grid production-summary-grid" aria-label="Machine summary">{metrics.map((item) => <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}><span className="company-summary-icon"><Icon name={item.icon} size={22} /></span><div><p>{item.label}</p><div className="company-summary-value"><strong>{item.value}</strong><span>{item.note}</span></div></div></article>)}</section>;
}

export function MachinePanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`product-panel procurement-panel production-panel machine-panel ${className}`}>{children}</section>;
}

export function PanelTitle({ title, note, action, href, notify }: { title: string; note?: string; action?: string; href?: string; notify?: Notify }) {
  return <header className="production-panel-header"><span><h2>{title}</h2>{note && <p>{note}</p>}</span>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={() => notify?.(`${action} opened`)}>{action} →</button>)}</header>;
}

export function MachinePhoto({ machine, className = "" }: { machine: MachineRecord; className?: string }) {
  return <img className={`machine-photo ${className}`} src={machine.image} alt={`${machine.code} ${machine.name}`} />;
}

export function MachineIdentity({ machine, href = `/machines/${machine.code}` }: { machine: MachineRecord; href?: string | null }) {
  const content = <><MachinePhoto machine={machine} /><span><strong>{machine.code} · {machine.name}</strong><small>{machine.plant} · {machine.line}</small></span></>;
  return href ? <Link className="machine-identity" href={href}>{content}</Link> : <div className="machine-identity">{content}</div>;
}

export function MachineStatus({ value }: { value: string }) {
  return <span className={`company-status procurement-status production-status status-${value.toLowerCase().replaceAll(" ", "-")}`}><i />{value}</span>;
}

export function InfoTiles({ items, className = "" }: { items: Array<[string, string]>; className?: string }) {
  return <dl className={`production-info-grid ${className}`}>{items.map(([label, value]) => <div key={`${label}-${value}`}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function MachineToolbar({ query, onQuery, notify, placeholder = "Search machine, asset or category" }: { query: string; onQuery: (value: string) => void; notify: Notify; placeholder?: string }) {
  const [plant, setPlant] = useState("All plants");
  const [status, setStatus] = useState("All status");
  return <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder={placeholder} /></label><div className="company-view-controls"><select aria-label="Plant" value={plant} onChange={(event) => { setPlant(event.target.value); notify(`Plant filter: ${event.target.value}`); }}><option>All plants</option><option>Gazipur Plant</option><option>Narayanganj Plant</option></select><select aria-label="Status" value={status} onChange={(event) => { setStatus(event.target.value); notify(`Status filter: ${event.target.value}`); }}><option>All status</option><option>Running</option><option>Maintenance</option><option>Idle</option></select><button type="button" className="export-button" onClick={() => notify("Machine data exported")}><Icon name="download" size={15} />Export</button></div></div>;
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
  return <div className="production-horizontal-bars machine-horizontal-bars">{items.map(([label, value, width]) => <article key={label}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></article>)}</div>;
}

export function Timeline({ items }: { items: Array<[string, string, string]> }) {
  return <div className="production-timeline machine-timeline">{items.map(([title, note, state]) => <article key={`${title}-${state}`}><i /><span><strong>{title}</strong><small>{note}</small><b>{state}</b></span></article>)}</div>;
}
