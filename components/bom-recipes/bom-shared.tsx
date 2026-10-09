"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { headers, type BomMaterial, type BomMetric, type BomProduct, type BomScreen } from "./bom-recipe-data";

export function BomHeader({ screen, notify, bomCode }: { screen: BomScreen; notify: Notify; bomCode?: string }) {
  const config = headers[screen];
  const className = config.secondary ? "secondary-button product-heading-button" : "primary-button product-heading-button";
  const actionHref = screen === 4 && bomCode ? `/bom-recipes/boms/${bomCode}/edit` : config.href;
  const action = config.action && (actionHref ? (
    <Link href={actionHref} className={className}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</Link>
  ) : (
    <button type="button" className={className} onClick={() => notify(`${config.action} selected`)}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</button>
  ));

  return <div className="page-heading-row product-page-heading-row bom-heading-row">
    <div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div>
    <div className="company-heading-actions"><PageFilters onAction={notify} />{action}</div>
  </div>;
}

export function BomSummary({ metrics }: { metrics: BomMetric[] }) {
  return <section className="company-summary-grid product-summary-grid bom-summary-grid" aria-label="BOM summary">
    {metrics.map((item) => <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}>
      <span className="company-summary-icon"><Icon name={item.icon} size={22} /></span>
      <div><p>{item.label}</p><div className="company-summary-value"><strong>{item.value}</strong><span>{item.note}</span></div></div>
    </article>)}
  </section>;
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`product-panel bom-panel ${className}`}>{children}</section>;
}

export function PanelHeader({ title, action, href, onAction, note }: { title: string; action?: string; href?: string; onAction?: () => void; note?: string }) {
  return <header><div><h2>{title}</h2>{note && <p>{note}</p>}</div>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={onAction}>{action} →</button>)}</header>;
}

export function ProductThumb({ product, className = "" }: { product: Pick<BomProduct, "name" | "image">; className?: string }) {
  return <img className={`bom-product-photo ${className}`} src={product.image} alt={product.name} />;
}

const materialCrops: Record<string, { src: string; viewBox: string }> = {
  "RM-PET-004": { src: "/raw-materials/polymer-sprite.png", viewBox: "1028 322 148 149" },
  "RM-PE-002": { src: "/raw-materials/polymer-sprite.png", viewBox: "356 620 66 66" },
  "RM-PE-003": { src: "/raw-materials/polymer-sprite.png", viewBox: "714 322 148 149" },
  "RM-ADD-010": { src: "/raw-materials/additive-sprite.png", viewBox: "794 371 148 149" },
  "RM-ADD-009": { src: "/raw-materials/additive-sprite.png", viewBox: "438 371 148 149" },
  "RM-MB-007": { src: "/raw-materials/masterbatch-sprite.png", viewBox: "400 322 148 149" },
  "RM-MB-008": { src: "/raw-materials/masterbatch-sprite.png", viewBox: "714 322 148 149" },
  "RM-REC-001": { src: "/raw-materials/recycled-sprite.png", viewBox: "400 322 148 149" },
  "RM-REC-002": { src: "/raw-materials/recycled-sprite.png", viewBox: "714 322 148 149" },
};

export function MaterialThumb({ code, name, className = "" }: { code: string; name: string; className?: string }) {
  if (code.startsWith("PDT-")) return <img className={`bom-material-photo ${className}`} src="/products/bottle-caps.png" alt={name} />;
  const crop = materialCrops[code] ?? materialCrops["RM-ADD-009"];
  return <svg className={`bom-material-photo ${className}`} viewBox={crop.viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={name}><image href={crop.src} width="1600" height="1120" /></svg>;
}

export function Status({ value }: { value: string }) {
  return <span className={`company-status product-status status-${value.toLowerCase().replaceAll(" ", "-")}`}><i />{value}</span>;
}

export function ProductIdentity({ product, href }: { product: BomProduct; href?: string }) {
  const content = <><ProductThumb product={product} /><span><strong>{product.name}</strong><small>{product.code}</small></span></>;
  return href ? <Link href={href} className="bom-product-identity">{content}</Link> : <div className="bom-product-identity">{content}</div>;
}

export function ProductHero({ product, subtitle, status, large = false }: { product: BomProduct; subtitle: string; status?: string; large?: boolean }) {
  return <div className={`bom-product-hero ${large ? "is-large" : ""}`}><ProductThumb product={product} /><span><strong>{product.name}</strong><small>{subtitle}</small></span>{status && <Status value={status} />}</div>;
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="product-notice bom-notice"><Icon name="shield" size={16} /><span>{children}</span></div>;
}

export function InfoGrid({ items, className = "" }: { items: Array<[string, string]>; className?: string }) {
  return <dl className={`bom-info-grid ${className}`}>{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function MaterialTable({ materials, editable = false, footer, add, notify }: { materials: BomMaterial[]; editable?: boolean; footer: ReactNode; add?: boolean; notify?: Notify }) {
  return <div className="bom-material-table">
    <div className="bom-material-head"><b>Component / material</b><b>Quantity</b><b>UOM</b><b>Unit rate</b><b>Amount</b></div>
    {materials.map((material) => <div className="bom-material-row" key={material.code}>
      <div className="bom-material-identity"><MaterialThumb code={material.code} name={material.name} /><span><strong>{material.name}</strong><small>{material.code}</small></span></div>
      {editable ? <><input aria-label={`${material.name} quantity`} defaultValue={material.quantity} /><input aria-label={`${material.name} unit`} defaultValue={material.uom} /><input aria-label={`${material.name} rate`} defaultValue={material.rate} /></> : <><span>{material.quantity}</span><span>{material.uom}</span><span>{material.rate}</span></>}
      <b>{material.amount}</b>
    </div>)}
    {add && <button type="button" className="bom-add-row" onClick={() => notify?.("Component selector opened")}>+ Add component</button>}
    <footer>{footer}</footer>
  </div>;
}

export function BarChart({ values = [44, 52, 47, 61, 55, 69, 77], labels = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"] }: { values?: number[]; labels?: string[] }) {
  return <div className="product-bar-chart bom-bar-chart">{values.map((height, index) => <span key={`${labels[index]}-${height}`} style={{ height: `${height}%` }} className={index % 2 ? "mint" : "blue"}><small>{labels[index]}</small></span>)}</div>;
}

export function Donut({ center = "100%", className = "" }: { center?: string; className?: string }) {
  return <div className={`product-donut bom-donut ${className}`}><strong>{center}</strong></div>;
}

export function Checklist({ title, items, pendingFrom = items.length }: { title: string; items: string[]; pendingFrom?: number }) {
  return <Panel className="bom-checklist"><h2>{title}</h2>{items.map((item, index) => <div key={item} className={index >= pendingFrom ? "is-pending" : ""}><Icon name={index >= pendingFrom ? "clock" : "check"} size={14} /><span>{item}</span></div>)}</Panel>;
}

export function CompactList({ rows, className = "" }: { rows: Array<{ title: string; note: string; value?: string; code?: string; image?: string }>; className?: string }) {
  return <div className={`bom-compact-list ${className}`}>{rows.map((row) => <article key={row.title}>{row.code && <MaterialThumb code={row.code} name={row.title} />}{row.image && <img src={row.image} alt="" />}<span><strong>{row.title}</strong><small>{row.note}</small></span>{row.value && <b>{row.value}</b>}</article>)}</div>;
}
