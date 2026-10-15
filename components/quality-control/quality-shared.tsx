"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { ProductThumb } from "@/components/warehouse-inventory/warehouse-shared";
import { qualityHeaders, qualityMetrics, type QualityMetric, type QualityScreen } from "./quality-data";

export function QualityHeader({ screen, notify }: { screen: QualityScreen; notify: Notify }) {
  const config = qualityHeaders[screen];
  return <div className="page-heading-row product-page-heading-row procurement-heading-row production-heading-row quality-heading-row">
    <div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div>
    <div className="company-heading-actions"><div className="page-filters"><button className="filter-button" type="button" onClick={() => notify("Quality date: 07 Oct 2026")}><Icon name="calendar" size={15} />07 Oct 2026</button><select className="filter-button" aria-label="Plant" defaultValue="All Plants" onChange={(event) => notify(`Plant filter: ${event.target.value}`)}><option>All Plants</option><option>Gazipur</option><option>Narayanganj</option><option>Chattogram</option></select></div><button className="primary-button procurement-heading-button" type="button" onClick={() => notify(`${config.action} opened`)}><Icon name={config.icon ?? "plus"} size={15} />{config.action}</button></div>
  </div>;
}

export function QualitySummary({ screen, items }: { screen: QualityScreen; items?: QualityMetric[] }) {
  return <section className="quality-summary-grid">{(items ?? qualityMetrics[screen]).map((item) => <article className={`quality-summary quality-${item.tone}`} key={item.label}><span aria-hidden="true">✦</span><p>{item.label}</p><strong>{item.value}</strong><small>{item.note}</small></article>)}</section>;
}

export function QPanel({ children, className = "" }: { children: ReactNode; className?: string }) { return <section className={`quality-panel ${className}`}>{children}</section>; }
export function QTitle({ title, action, href, notify }: { title: string; action?: string; href?: string; notify?: Notify }) { return <header className="quality-panel-title"><h2>{title}</h2>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={() => notify?.(`${action} opened`)}>{action} →</button>)}</header>; }

export function QStatus({ value }: { value: string }) { const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return <span className={`quality-status status-${slug}`}>{value}</span>; }
export function QNotice({ children }: { children: ReactNode }) { return <div className="quality-notice">✦ {children}</div>; }

export function QualityProduct({ name, code, large = false }: { name: string; code?: string; large?: boolean }) { return <div className={`quality-product ${large ? "is-large" : ""}`}><ProductThumb name={name} /><span><strong>{name}</strong>{code && <small>{code}</small>}</span></div>; }

export function QualityGallery({ items, href = "/quality-control/history" }: { items: Array<[string, string]>; href?: string }) { return <div className="quality-gallery">{items.map(([name, code], index) => <Link href={`${href}?item=${encodeURIComponent(code)}`} key={`${code}-${index}`}><ProductThumb name={name} /><strong>{name}</strong><small>{code}</small></Link>)}</div>; }

export function QualityBars({ items }: { items: Array<[string, string, number]> }) { return <div className="quality-bars">{items.map(([label, value, width], index) => <article key={`${label}-${index}`}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></article>)}</div>; }

export function QualityActions({ items }: { items: Array<[string, string, string]> }) { return <div className="quality-actions">{items.map(([title, note, state], index) => <article key={`${title}-${index}`}><i /><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></article>)}</div>; }

export function QualityStages({ labels, active = 3 }: { labels: string[]; active?: number }) { return <div className="quality-stages">{labels.map((label, index) => <span className={index < active ? "is-done" : index === active ? "is-active" : ""} key={label}><b>0{index + 1}</b>{label}</span>)}</div>; }

export function QualityInfo({ items }: { items: Array<[string, string]> }) { return <dl className="quality-info">{items.map(([label, value], index) => <div key={`${label}-${index}`}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>; }

export function QualityHero({ image = "/warehouse/raw-storage.png", title, note, product }: { image?: string; title: string; note: string; product?: string }) { return <div className="quality-hero"><img src={image} alt="Quality operations" /><div><small>QUALITY CONTROL / PLASTICPRO</small><h3>{title}</h3><p>{note}</p><span><QStatus value="Traceable" /><QStatus value="QC controlled" /></span></div>{product && <ProductThumb name={product} className="quality-hero-product" />}</div>; }

export function QualityFieldGrid({ fields }: { fields: Array<[string, string]> }) { return <div className="quality-field-grid">{fields.map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div>; }

export interface QualityRow { cells: ReactNode[]; href?: string; }
export function QualityTable({ headers, rows, className = "" }: { headers: string[]; rows: QualityRow[]; className?: string }) {
  return <div className="quality-table-scroll"><table className={`quality-table ${className}`}><thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={row.href ?? rowIndex}>{row.cells.map((cell, cellIndex) => <td key={cellIndex}>{row.href && cellIndex === 0 ? <Link className="quality-row-link" href={row.href}>{cell}</Link> : cell}</td>)}</tr>)}</tbody></table></div>;
}

export function QualityToolbar({ placeholder, notify }: { placeholder: string; notify: Notify }) { const [query, setQuery] = useState(""); return <div className="quality-toolbar"><label><Icon name="search" size={14} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} /></label><div><select aria-label="Plant" defaultValue="All plants"><option>All plants</option><option>Gazipur</option></select><select aria-label="Status" defaultValue="All status"><option>All status</option><option>Active</option><option>Pending</option></select><button type="button" onClick={() => notify("Quality data exported")}><Icon name="download" size={14} />Export</button></div></div>; }

export function QualityBottom({ selected, action }: { selected: string; action: string }) { return <div className="quality-bottom"><article><span><Icon name="clock" size={17} /></span><div><small>Selected</small><strong>{selected}</strong><em>QC workspace</em></div></article><article><span><Icon name="factory" size={17} /></span><div><small>Facility</small><strong>Gazipur</strong><em>Three-plant network</em></div></article><article><span><Icon name="check" size={17} /></span><div><small>Traceability</small><strong>Complete</strong><em>Batch / lot linked</em></div></article><article><span><Icon name="app-grid" size={17} /></span><div><small>Next step</small><strong>{action}</strong><em>Reviewer action</em></div></article></div>; }

export function QualityChart({ labels, values }: { labels: string[]; values: Array<string | number> }) { return <div className="quality-chart">{labels.map((label, index) => { const n = Number.parseFloat(String(values[index])); const height = Number.isFinite(n) ? Math.max(20, Math.min(100, (n > 90 ? n - 88 : n) * (n > 90 ? 7 : 1))) : 60; return <div key={`${label}-${index}`}><i style={{ height: `${height}%` }}><b>{values[index]}</b></i><span>{label}</span></div>; })}</div>; }
