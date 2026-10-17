"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { metrics, warehouseHeaders, type Metric, type WarehouseScreen } from "./warehouse-data";

export function WarehouseHeader({ screen, notify, code, edit = false }: { screen: WarehouseScreen; notify: Notify; code?: string; edit?: boolean }) {
  const config = warehouseHeaders[screen];
  const href = screen === 4 ? `/warehouse/${code ?? "WH-GZ-01"}/edit` : config.href;
  const title = edit ? "Edit warehouse" : config.title;
  const description = edit ? `Update ${code ?? "warehouse"} details, capacity, controls and movement rules.` : config.description;
  const action = edit ? "Save changes" : config.action;
  return <div className="page-heading-row product-page-heading-row procurement-heading-row production-heading-row"><div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{title}</h1><p>{description}</p></div><div className="company-heading-actions"><div className="page-filters"><button className="filter-button" type="button" onClick={() => notify("Dashboard date: 07 Oct 2026")}><Icon name="calendar" size={16} />07 Oct 2026</button><select className="filter-button" aria-label="Warehouse" defaultValue="All Warehouses" onChange={(event) => notify(`Warehouse filter: ${event.target.value}`)}><option>All Warehouses</option><option>Gazipur Central</option><option>Gazipur Finished Goods</option></select></div>{href ? <Link href={href} className="primary-button procurement-heading-button"><Icon name={config.icon ?? "plus"} size={16} />{action}</Link> : <button className={config.secondary ? "secondary-button procurement-heading-button" : "primary-button procurement-heading-button"} type="button" onClick={() => notify(`${action} completed`)}><Icon name={edit ? "check" : config.icon ?? "plus"} size={16} />{action}</button>}</div></div>;
}

export function Summary({ screen, items }: { screen: WarehouseScreen; items?: Metric[] }) { return <section className="company-summary-grid procurement-summary-grid production-summary-grid warehouse-summary">{(items ?? metrics[screen]).map((item) => <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}><span className="company-summary-icon"><Icon name={item.icon} size={21} /></span><div><p>{item.label}</p><div className="company-summary-value"><strong>{item.value}</strong><span>{item.note}</span></div></div></article>)}</section>; }
export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) { return <section className={`product-panel production-panel machine-panel warehouse-panel ${className}`}>{children}</section>; }
export function PanelTitle({ title, note, action, href, notify }: { title: string; note?: string; action?: string; href?: string; notify?: Notify }) { return <header className="production-panel-header"><span><h2>{title}</h2>{note && <p>{note}</p>}</span>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={() => notify?.(`${action} opened`)}>{action} →</button>)}</header>; }
export function Status({ value }: { value: string }) { const slug = value.toLowerCase().replaceAll("%", "-percent").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return <span className={`company-status production-status warehouse-status status-${slug}`}><i />{value}</span>; }
export function Info({ items }: { items: Array<[string, string]> }) { return <dl className="production-info-grid">{items.map(([label, value]) => <div key={`${label}-${value}`}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>; }
export function ImageHero({ src, title, note }: { src: string; title?: string; note?: string }) { return <div className="warehouse-image-hero"><img src={src} alt={title ?? "Warehouse operations"} />{title && <div><small>Warehouse operations</small><h3>{title}</h3>{note && <p>{note}</p>}<span><Status value="Active" /><Status value="QC controlled" /></span></div>}</div>; }
export function Item({ row }: { row: string[] }) { return <div className="warehouse-item"><ProductThumb name={row[0]} src={row[7]} /><span><strong>{row[0]}</strong><small>{row[1]}</small></span></div>; }
function materialCrop(name: string) {
  const value = name.toLowerCase();
  if (value.includes("pp homopolymer")) return { src: "/raw-materials/polymer-sprite.png", viewBox: "400 322 148 149" };
  if (value.includes("pet bottle grade")) return { src: "/raw-materials/polymer-sprite.png", viewBox: "1028 322 148 149" };
  if (value.includes("hdpe blow")) return { src: "/raw-materials/polymer-sprite.png", viewBox: "714 322 148 149" };
  if (value.includes("blue masterbatch")) return { src: "/raw-materials/masterbatch-sprite.png", viewBox: "400 322 148 149" };
  if (value.includes("red masterbatch")) return { src: "/raw-materials/masterbatch-sprite.png", viewBox: "714 322 148 149" };
  if (value.includes("rpet clear") || value.includes("clear pellets")) return { src: "/raw-materials/recycled-sprite.png", viewBox: "1028 322 148 149" };
  if (value.includes("hdpe blue") || value.includes("hdpe mixed")) return { src: "/raw-materials/recycled-sprite.png", viewBox: "1342 322 148 149" };
  if (value.includes("pp black")) return { src: "/raw-materials/recycled-sprite.png", viewBox: "714 322 148 149" };
  if (value.includes("flakes")) return { src: "/raw-materials/recycled-sprite.png", viewBox: "400 322 148 149" };
  if (value.includes("regrind")) return { src: "/raw-materials/recycled-sprite.png", viewBox: "714 322 148 149" };
  if (value.includes("color purge")) return { src: "/raw-materials/masterbatch-sprite.png", viewBox: "714 322 148 149" };
  return undefined;
}
export function productImage(name: string) {
  const value = name.toLowerCase();
  if (value.includes("bottle cap")) return "/products/bottle-caps.png";
  if (value.includes("resin") || value.includes("polymer")) return "/raw-materials/polymer-sprite.png";
  if (value.includes("stretch film") || value.includes("film trim") || value.includes("printed sleeve") || value.includes("carton")) return "/products/stretch-film.png";
  if (value.includes("preform")) return "/products/pet-preform.png";
  if (value.includes("pet water bottle") || value.includes("pet bottle") || value.includes("pet clear")) return "/products/pet-bottle.png";
  if (value.includes("jerry") || value.includes("chemical can") || value.includes("hdpe natural")) return "/products/chemical-can.png";
  if (value.includes("food container")) return "/products/food-container.png";
  if (value.includes("crate")) return "/products/storage-crate.png";
  if (value.includes("chair")) return "/products/molded-chair.png";
  if (value.includes("pipe")) return "/products/pipe-fittings.png";
  if (value.includes("masterbatch") || value.includes("color purge")) return "/raw-materials/masterbatch-sprite.png";
  if (value.includes("regrind") || value.includes("flakes") || value.includes("recycled")) return "/raw-materials/recycled-sprite.png";
  if (value.includes("spare") || value.includes("seal kit") || value.includes("heater") || value.includes("sensor") || value.includes("ejector")) return "/warehouse/raw-storage.png";
  return undefined;
}
export function ProductThumb({ name, src, className = "" }: { name: string; src?: string; className?: string }) {
  const crop = materialCrop(name);
  if (crop) return <svg className={`warehouse-product-photo ${className}`} viewBox={crop.viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={name}><image href={crop.src} width="1600" height="1120" /></svg>;
  return <img className={className} src={src ?? productImage(name) ?? "/warehouse/raw-storage.png"} alt={name} />;
}
export function ProductCell({ name, code }: { name: string; code?: string }) {
  const src = productImage(name);
  if (!src) return <>{name}</>;
  return <div className="warehouse-item warehouse-product-cell"><ProductThumb name={name} src={src} /><span><strong>{name}</strong>{code && <small>{code}</small>}</span></div>;
}
export function Bars({ items }: { items: Array<[string, string, number]> }) { return <div className="production-horizontal-bars machine-horizontal-bars warehouse-bars">{items.map(([label, value, width], index) => <article key={`${label}-${index}`}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{value}</strong></article>)}</div>; }
export function Chart({ labels, values, displayValues }: { labels: string[]; values: number[]; displayValues?: Array<string | number> }) { return <div className="production-bars machine-bars warehouse-chart">{labels.map((label, index) => <div key={`${label}-${index}`}><i style={{ height: `${values[index]}%` }}><b>{displayValues?.[index] ?? values[index]}</b></i><span>{label}</span></div>)}</div>; }
export function Actions({ items }: { items: Array<[string, string, string]> }) { return <div className="warehouse-actions">{items.map(([title, note, state], index) => <article key={`${title}-${index}`}><i /><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></article>)}</div>; }
export function Notice({ children }: { children: ReactNode }) { return <div className="production-notice warehouse-notice">✦ {children}</div>; }
export function Tiles({ items }: { items: Array<[string, string, number?]> }) { return <div className="warehouse-zone-grid">{items.map(([code, title, fill = 70], index) => <article key={`${code}-${index}`}><b>{code}</b><strong>{title}</strong><small>{fill}% utilized</small><i style={{ width: `${fill}%` }} /></article>)}</div>; }
export function Stage({ labels, active = 3 }: { labels: string[]; active?: number }) { return <div className="warehouse-stage">{labels.map((label, index) => <span className={index < active ? "is-done" : index === active ? "is-active" : ""} key={label}><b>0{index + 1}</b>{label}</span>)}</div>; }
export function FieldGrid({ fields }: { fields: Array<[string, string]> }) { return <div className="company-field-grid procurement-field-grid production-field-grid">{fields.map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div>; }
export function BottomStats({ view, action }: { view: string; action: string }) { return <div className="mold-bottom-stats warehouse-bottom-stats"><article><span><Icon name="clock" size={18} /></span><div><small>View</small><strong>{view}</strong></div></article><article><span><Icon name="factory" size={18} /></span><div><small>Facility</small><strong>Gazipur</strong></div></article><article><span><Icon name="check" size={18} /></span><div><small>Control</small><strong>Batch linked</strong></div></article><article><span><Icon name="app-grid" size={18} /></span><div><small>Next action</small><strong>{action}</strong></div></article></div>; }

export function SearchToolbar({ placeholder = "Search SKU, warehouse, bin or document...", notify, filters = [["Warehouse", "All warehouses", "Gazipur"], ["Status", "All status", "Available", "QC hold"]] }: { placeholder?: string; notify: Notify; filters?: string[][] }) { const [query, setQuery] = useState(""); return <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input placeholder={placeholder} value={query} onChange={(event) => setQuery(event.target.value)} /></label><div className="company-view-controls">{filters.map(([label, ...options]) => <select aria-label={label} key={label} onChange={(event) => notify(`${label}: ${event.target.value}`)}>{options.map((option) => <option key={option}>{option}</option>)}</select>)}<button type="button" className="export-button" onClick={() => notify("Warehouse data exported")}><Icon name="download" size={15} />Export</button></div></div>; }
