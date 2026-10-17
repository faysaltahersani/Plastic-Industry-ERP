"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { ProductThumb } from "@/components/warehouse-inventory/warehouse-shared";
import { scrapHeaders, scrapMetrics, type ScrapMetric, type ScrapScreen } from "./scrap-data";

function exportRecyclingEfficiency(notify: Notify) {
  const rows = [
    ["Metric", "Value", "Context"],
    ["Recovery yield", "95.4%", "13.0 t input"],
    ["Recovered", "12.4 t", "QC-released"],
    ["Process loss", "0.6 t", "Shred, wash and filter"],
    ["Line availability", "91%", "Current week"],
    ["RC-01 PET", "95.2%", "Recycling line"],
    ["RC-02 PP", "94.4%", "Recycling line"],
    ["RC-03 LDPE", "95.9%", "Recycling line"],
  ];
  const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "recycling-efficiency-2026-10-08.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  notify("Recycling efficiency report exported");
}

export function ScrapHeader({ screen, notify }: { screen: ScrapScreen; notify: Notify }) {
  const config = scrapHeaders[screen];
  const action = <><Icon name={config.icon ?? "plus"} size={15} />{config.action}</>;
  return <div className="page-heading-row product-page-heading-row procurement-heading-row production-heading-row quality-heading-row scrap-heading-row">
    <div className="page-heading"><p className="breadcrumb">SCRAP &amp; RECYCLING / {config.section}</p><h1>{config.title}</h1><p>{config.description}</p></div>
    <div className="company-heading-actions"><div className="page-filters"><button className="filter-button" type="button" onClick={() => notify("Recycling date: 08 Oct 2026")}><Icon name="clock" size={15} />08 Oct 2026</button><select className="filter-button" aria-label="Plant" defaultValue="All Plants" onChange={(event) => notify(`Plant filter: ${event.target.value}`)}><option>All Plants</option><option>Gazipur</option><option>Narayanganj</option><option>Chattogram</option></select></div>{config.href ? <Link href={config.href} className="primary-button procurement-heading-button">{action}</Link> : <button className="primary-button procurement-heading-button" type="button" onClick={() => screen === 17 ? exportRecyclingEfficiency(notify) : notify(`${config.action} opened`)}>{action}</button>}</div>
  </div>;
}

export function ScrapSummary({ screen, items }: { screen: ScrapScreen; items?: ScrapMetric[] }) {
  return <section className="quality-summary-grid scrap-summary-grid">{(items ?? scrapMetrics[screen]).map((item) => <article className={`quality-summary quality-${item.tone}`} key={item.label}><span aria-hidden="true">✦</span><p>{item.label}</p><strong>{item.value}</strong><small>{item.note}</small></article>)}</section>;
}

export function ScrapPanel({ children, className = "" }: { children: ReactNode; className?: string }) { return <section className={`quality-panel scrap-panel ${className}`}>{children}</section>; }
export function ScrapTitle({ title, action, href, notify }: { title: string; action?: string; href?: string; notify?: Notify }) { return <header className="quality-panel-title"><h2>{title}</h2>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={() => notify?.(`${action} opened`)}>{action} →</button>)}</header>; }
export function ScrapNotice({ children }: { children: ReactNode }) { return <div className="quality-notice">✦ {children}</div>; }

export function ScrapStatus({ value }: { value: string }) {
  const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return <span className={`quality-status scrap-status status-${slug}`}>{value}</span>;
}

export function ScrapProduct({ name, code }: { name: string; code?: string }) {
  return <div className="quality-product"><ProductThumb name={name} /><span><strong>{name}</strong>{code && <small>{code}</small>}</span></div>;
}

export interface ScrapRow { cells: ReactNode[]; href?: string; }
export function ScrapTable({ headers, rows, className = "" }: { headers: string[]; rows: ScrapRow[]; className?: string }) {
  return <div className="quality-table-scroll"><table className={`quality-table scrap-table ${className}`}><thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={row.href ?? `row-${rowIndex}`}>{row.cells.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{row.href && cellIndex === 0 ? <Link className="quality-row-link" href={row.href}>{cell}</Link> : cell}</td>)}</tr>)}</tbody></table></div>;
}

export function ScrapToolbar({ placeholder, notify, filters = ["All plants", "All status"] }: { placeholder: string; notify: Notify; filters?: string[] }) {
  const [query, setQuery] = useState("");
  return <div className="quality-toolbar"><label><Icon name="search" size={14} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} /></label><div>{filters.map((filter) => <select aria-label={filter} defaultValue={filter} key={filter}><option>{filter}</option><option>Gazipur</option><option>Ready</option></select>)}<button type="button" onClick={() => notify("Scrap & recycling data exported")}><Icon name="download" size={14} />Export</button></div></div>;
}

export function ScrapBars({ items }: { items: Array<[string, string, number]> }) { return <div className="quality-bars">{items.map(([label, value, width], index) => <article key={`${label}-${index}`}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></article>)}</div>; }
export function ScrapActions({ items }: { items: Array<[string, string, string]> }) { return <div className="quality-actions">{items.map(([title, note, state], index) => <article key={`${title}-${index}`}><i /><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></article>)}</div>; }
export function ScrapStages({ labels, active = 3 }: { labels: string[]; active?: number }) { return <div className="quality-stages">{labels.map((label, index) => <span className={index < active ? "is-done" : index === active ? "is-active" : ""} key={`${label}-${index}`}><b>0{index + 1}</b>{label}</span>)}</div>; }
export function ScrapInfo({ items }: { items: Array<[string, string]> }) { return <dl className="quality-info">{items.map(([label, value], index) => <div key={`${label}-${index}`}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>; }

export function ScrapHero({ image, title, note }: { image: string; title: string; note: string }) {
  return <div className="quality-hero scrap-hero"><img src={image} alt={title} /><div><small>SCRAP &amp; RECYCLING / PLASTICPRO</small><h3>{title}</h3><p>{note}</p><span><ScrapStatus value="Traceable" /><ScrapStatus value="Material segregated" /></span></div></div>;
}

export function ScrapGallery({ items }: { items: Array<[string, string, string]> }) {
  return <div className="quality-gallery scrap-gallery">{items.map(([name, code, href], index) => <Link href={href} key={`${code}-${index}`}><ProductThumb name={name} /><strong>{name}</strong><small>{code}</small></Link>)}</div>;
}

export function ScrapChart({ labels, values, displayValues }: { labels: string[]; values: number[]; displayValues?: Array<string | number> }) {
  return <div className="quality-chart">{labels.map((label, index) => <div key={`${label}-${index}`}><i style={{ height: `${values[index]}%` }}><b>{displayValues?.[index] ?? values[index]}</b></i><span>{label}</span></div>)}</div>;
}

export function ScrapFields({ fields }: { fields: Array<[string, string]> }) { return <div className="quality-field-grid scrap-field-grid">{fields.map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div>; }

export function ScrapBottom({ items }: { items: Array<[string, string, string]> }) {
  const icons = ["clock", "factory", "check", "app-grid"] as const;
  return <div className="quality-bottom">{items.map(([label, value, note], index) => <article key={`${label}-${index}`}><span><Icon name={icons[index] ?? "check"} size={17} /></span><div><small>{label}</small><strong>{value}</strong><em>{note}</em></div></article>)}</div>;
}
