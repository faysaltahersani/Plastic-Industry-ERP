"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { ProductThumb } from "@/components/warehouse-inventory/warehouse-shared";
import type { ReferenceHeroVisual, ReferenceMediaVisual, ReferenceMetric, ReferencePageConfig, ReferenceProductVisual, ReferenceProfileVisual, ReferenceRecord, ReferenceRow } from "./reference-types";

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

export function ReferenceTable({ columns, rows, className = "", emptyMessage = "No records available." }: { columns: string[]; rows: ReferenceRow[]; className?: string; emptyMessage?: string }) {
  const renderCell = (cell: ReferenceRow["cells"][number]) => isRecord(cell) ? <span className={`reference-record${cell.image ? " is-product" : ""}`}>{cell.image ? <ProductThumb name={cell.title} /> : <b>{cell.badge ?? cell.title.slice(0, 2).toUpperCase()}</b>}<span><strong>{cell.title}</strong>{cell.note && <small>{cell.note}</small>}</span></span> : cell;
  return <div className="quality-table-scroll"><table className={`quality-table reference-table ${className}`}><thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{rows.length ? rows.map((row, rowIndex) => <tr key={row.href ?? `row-${rowIndex}`}>{row.cells.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{row.href ? <Link className={cellIndex === 0 ? "quality-row-link reference-cell-link" : "reference-cell-link"} href={row.href} aria-label={cellIndex === 0 ? `Open ${typeof cell === "string" ? cell : "record"}` : undefined}>{renderCell(cell)}</Link> : renderCell(cell)}</td>)}</tr>) : <tr><td className="reference-empty-row" colSpan={columns.length}>{emptyMessage}</td></tr>}</tbody></table></div>;
}

export function ReferenceToolbar({ placeholder, notify, filters = ["All types", "All status"], query, onQueryChange, columns, rows, fileName }: { placeholder: string; notify: Notify; filters?: string[]; query: string; onQueryChange: (value: string) => void; columns: string[]; rows: ReferenceRow[]; fileName: string }) {
  const exportCsv = () => {
    const cellText = (cell: ReferenceRow["cells"][number]) => isRecord(cell) ? [cell.title, cell.note].filter(Boolean).join(" · ") : typeof cell === "string" || typeof cell === "number" ? String(cell) : "";
    const escapeCsv = (value: string) => `"${value.replaceAll('"', '""')}"`;
    const csv = [columns, ...rows.map((row) => row.cells.map(cellText))].map((line) => line.map((value) => escapeCsv(String(value))).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${fileName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
    notify(`${rows.length} record${rows.length === 1 ? "" : "s"} exported`);
  };
  return <div className="quality-toolbar"><label><Icon name="search" size={14} /><input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder={placeholder} /></label><div>{filters.map((filter) => <select aria-label={filter} defaultValue={filter} key={filter} onChange={(event) => notify(`${filter}: ${event.target.value}`)}><option>{filter}</option><option>Active</option><option>Review</option></select>)}<button type="button" onClick={exportCsv}><Icon name="download" size={14} />Export</button></div></div>;
}

export function ReferenceBars({ items }: { items: Array<[string, string, number]> }) { return <div className="quality-bars">{items.map(([label, value, width], index) => <article key={`${label}-${index}`}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></article>)}</div>; }
export function ReferenceActions({ items }: { items: Array<[string, string, string]> }) { return <div className="quality-actions">{items.map(([title, note, state], index) => <article key={`${title}-${index}`}><i /><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></article>)}</div>; }
export function ReferenceStages({ labels, active = 3 }: { labels: string[]; active?: number }) { return <div className="quality-stages">{labels.map((label, index) => <span className={index < active ? "is-done" : index === active ? "is-active" : ""} key={`${label}-${index}`}><b>0{index + 1}</b>{label}</span>)}</div>; }
export function ReferenceInfo({ items }: { items: Array<[string, string]> }) { return <dl className="quality-info">{items.map(([label, value], index) => <div key={`${label}-${index}`}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>; }
export function ReferenceFields({ fields }: { fields: Array<[string, string]> }) { return <div className="quality-field-grid reference-field-grid">{fields.map(([label, value], index) => <label key={`${label}-${index}`}><span>{label}</span><input defaultValue={value} /></label>)}</div>; }
export function ReferenceHero({ visual }: { visual: ReferenceHeroVisual }) { return <section className="reference-hero"><img src={visual.src} alt={visual.alt} /><div><small>{visual.eyebrow ?? "EXPORT MANAGEMENT / PLASTICPRO"}</small><strong>{visual.title}</strong>{visual.note && <p>{visual.note}</p>}{visual.tags?.length ? <span>{visual.tags.map((tag) => <b key={tag}>{tag}</b>)}</span> : null}</div></section>; }
export function ReferenceMedia({ visual }: { visual: ReferenceMediaVisual }) { return <figure className="reference-media"><img src={visual.src} alt={visual.alt} />{visual.caption && <figcaption>{visual.caption}</figcaption>}</figure>; }
export function ReferenceProductFeature({ product }: { product: ReferenceProductVisual }) { return <section className="reference-product-feature"><h3>{product.heading ?? "Product"}</h3><div className="reference-product-feature-photo"><ProductThumb name={product.name} src={product.src} /></div><div className="reference-product-feature-copy"><strong>{product.name}</strong>{product.note && <small>{product.note}</small>}</div>{product.fields && <ReferenceInfo items={product.fields} />}</section>; }
export function ReferenceProductList({ items }: { items: ReferenceProductVisual[] }) { return <div className="reference-product-list">{items.map((item) => <article key={`${item.name}-${item.note ?? ""}`}><ProductThumb name={item.name} src={item.src} /><span><strong>{item.name}</strong>{item.note && <small>{item.note}</small>}</span>{item.value && <b>{item.value}</b>}</article>)}</div>; }
export function ReferenceProductGallery({ items }: { items: ReferenceProductVisual[] }) { return <div className="reference-product-gallery">{items.map((item) => <article key={`${item.name}-${item.note ?? ""}`}><div><ProductThumb name={item.name} src={item.src} /></div><strong>{item.name}</strong>{item.note && <small>{item.note}</small>}{item.value && <b>{item.value}</b>}</article>)}</div>; }
export function ReferenceProfile({ profile }: { profile: ReferenceProfileVisual }) { return <div className="reference-profile"><b>{profile.initials}</b><span><small>VERIFIED RECORD</small><strong>{profile.name}</strong>{profile.note && <em>{profile.note}</em>}<i>{profile.tags?.map((tag) => <u key={tag}>{tag}</u>)}</i></span></div>; }
export function ReferenceChart({ labels, values, display }: { labels: string[]; values: number[]; display?: Array<string | number> }) { return <div className="quality-chart">{labels.map((label, index) => <div key={`${label}-${index}`}><i style={{ height: `${values[index]}%` }}><b>{display?.[index] ?? values[index]}</b></i><span>{label}</span></div>)}</div>; }
export function ReferenceBottom({ items }: { items: Array<[string, string, string]> }) { const icons = ["clock", "factory", "check", "app-grid"] as const; return <div className="quality-bottom">{items.map(([label, value, note], index) => <article key={`${label}-${index}`}><span><Icon name={icons[index] ?? "check"} size={17} /></span><div><small>{label}</small><strong>{value}</strong><em>{note}</em></div></article>)}</div>; }
