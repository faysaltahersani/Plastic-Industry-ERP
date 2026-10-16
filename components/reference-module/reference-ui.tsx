"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import type { ReferenceMetric, ReferencePageConfig, ReferenceRecord, ReferenceRow } from "./reference-types";

export function ReferenceHeader({ config, notify }: { config: ReferencePageConfig; notify: Notify }) {
  return <div className="page-heading-row product-page-heading-row procurement-heading-row production-heading-row quality-heading-row scrap-heading-row reference-heading-row">
    <div className="page-heading"><p className="breadcrumb">{config.module.toUpperCase()} / {config.section.toUpperCase()}</p><h1>{config.title}</h1><p>{config.description}</p></div>
    <div className="company-heading-actions"><div className="page-filters"><button className="filter-button" type="button" onClick={() => notify("Working date: 08 Oct 2026")}><Icon name="clock" size={15} />08 Oct 2026</button><select className="filter-button" aria-label="Account scope" defaultValue={config.scope ?? "All Accounts"} onChange={(event) => notify(`Scope: ${event.target.value}`)}><option>{config.scope ?? "All Accounts"}</option><option>Delta Packaging</option><option>Metro Foods</option></select></div>{config.actionHref ? <Link href={config.actionHref} className="primary-button procurement-heading-button"><Icon name="plus" size={15} />{config.action}</Link> : <button className="primary-button procurement-heading-button" type="button" onClick={() => notify(`${config.action} opened`)}><Icon name="plus" size={15} />{config.action}</button>}</div>
  </div>;
}

export function ReferenceSummary({ metrics }: { metrics: ReferenceMetric[] }) {
  return <section className="quality-summary-grid reference-summary-grid">{metrics.map((item) => <article className={`quality-summary quality-${item.tone}`} key={item.label}><span aria-hidden="true">✦</span><p>{item.label}</p><strong>{item.value}</strong><small>{item.note}</small></article>)}</section>;
}

export function ReferencePanel({ children, className = "" }: { children: ReactNode; className?: string }) { return <section className={`quality-panel reference-panel ${className}`}>{children}</section>; }
export function ReferenceTitle({ title, action, href, notify }: { title: string; action?: string; href?: string; notify?: Notify }) { return <header className="quality-panel-title"><h2>{title}</h2>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={() => notify?.(`${action} opened`)}>{action} →</button>)}</header>; }
export function ReferenceNotice({ children }: { children: ReactNode }) { return <div className="quality-notice">✦ {children}</div>; }

function isRecord(value: unknown): value is ReferenceRecord { return Boolean(value && typeof value === "object" && "title" in value); }

export function ReferenceTable({ columns, rows }: { columns: string[]; rows: ReferenceRow[] }) {
  const renderCell = (cell: ReferenceRow["cells"][number]) => isRecord(cell) ? <span className="reference-record"><b>{cell.badge ?? cell.title.slice(0, 2).toUpperCase()}</b><span><strong>{cell.title}</strong>{cell.note && <small>{cell.note}</small>}</span></span> : cell;
  return <div className="quality-table-scroll"><table className="quality-table reference-table"><thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={row.href ?? `row-${rowIndex}`}>{row.cells.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{row.href && cellIndex === 0 ? <Link className="quality-row-link" href={row.href}>{renderCell(cell)}</Link> : renderCell(cell)}</td>)}</tr>)}</tbody></table></div>;
}

export function ReferenceToolbar({ placeholder, notify, filters = ["All types", "All status"] }: { placeholder: string; notify: Notify; filters?: string[] }) {
  const [query, setQuery] = useState("");
  return <div className="quality-toolbar"><label><Icon name="search" size={14} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} /></label><div>{filters.map((filter) => <select aria-label={filter} defaultValue={filter} key={filter}><option>{filter}</option><option>Active</option><option>Review</option></select>)}<button type="button" onClick={() => notify("Data exported")}><Icon name="download" size={14} />Export</button></div></div>;
}

export function ReferenceBars({ items }: { items: Array<[string, string, number]> }) { return <div className="quality-bars">{items.map(([label, value, width], index) => <article key={`${label}-${index}`}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></article>)}</div>; }
export function ReferenceActions({ items }: { items: Array<[string, string, string]> }) { return <div className="quality-actions">{items.map(([title, note, state], index) => <article key={`${title}-${index}`}><i /><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></article>)}</div>; }
export function ReferenceStages({ labels, active = 3 }: { labels: string[]; active?: number }) { return <div className="quality-stages">{labels.map((label, index) => <span className={index < active ? "is-done" : index === active ? "is-active" : ""} key={`${label}-${index}`}><b>0{index + 1}</b>{label}</span>)}</div>; }
export function ReferenceInfo({ items }: { items: Array<[string, string]> }) { return <dl className="quality-info">{items.map(([label, value], index) => <div key={`${label}-${index}`}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>; }
export function ReferenceFields({ fields }: { fields: Array<[string, string]> }) { return <div className="quality-field-grid reference-field-grid">{fields.map(([label, value], index) => <label key={`${label}-${index}`}><span>{label}</span><input defaultValue={value} /></label>)}</div>; }
export function ReferenceChart({ labels, values, display }: { labels: string[]; values: number[]; display?: Array<string | number> }) { return <div className="quality-chart">{labels.map((label, index) => <div key={`${label}-${index}`}><i style={{ height: `${values[index]}%` }}><b>{display?.[index] ?? values[index]}</b></i><span>{label}</span></div>)}</div>; }
export function ReferenceBottom({ items }: { items: Array<[string, string, string]> }) { const icons = ["clock", "factory", "check", "app-grid"] as const; return <div className="quality-bottom">{items.map(([label, value, note], index) => <article key={`${label}-${index}`}><span><Icon name={icons[index] ?? "check"} size={17} /></span><div><small>{label}</small><strong>{value}</strong><em>{note}</em></div></article>)}</div>; }
