"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { MaterialThumb } from "@/components/bom-recipes/bom-shared";
import { importHeaders, type ImportMetric, type ImportScreen } from "./import-data";

export function ImportHeader({ screen, notify, requestCode, piCode, lcCode }: { screen: ImportScreen; notify: Notify; requestCode?: string; piCode?: string; lcCode?: string }) {
  const config = importHeaders[screen];
  const href = screen === 3
    ? `/imports/proforma-invoices/new?request=${encodeURIComponent(requestCode ?? "IMP-REQ-2026-0072")}`
    : screen === 7
      ? `/imports/letters-of-credit/new?pi=${encodeURIComponent(piCode ?? "PI-2026-0038")}`
      : screen === 10
        ? `/imports/letters-of-credit/${encodeURIComponent(lcCode ?? "LC-2026-0042")}/amendment`
        : config.href;
  const buttonClass = config.secondary ? "secondary-button procurement-heading-button" : "primary-button procurement-heading-button";
  const action = config.action && (href
    ? <Link className={buttonClass} href={href}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</Link>
    : <button className={buttonClass} type="button" onClick={() => notify(`${config.action} selected`)}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</button>);
  return <div className="page-heading-row product-page-heading-row procurement-heading-row"><div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div><div className="company-heading-actions"><PageFilters onAction={notify} />{action}</div></div>;
}

export function ImportSummary({ metrics }: { metrics: ImportMetric[] }) {
  return <section className="company-summary-grid procurement-summary-grid import-summary-grid" aria-label="Import summary">{metrics.map((item) => <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}><span className="company-summary-icon"><Icon name={item.icon} size={22} /></span><div><p>{item.label}</p><div className="company-summary-value"><strong>{item.value}</strong><span>{item.note}</span></div></div></article>)}</section>;
}

export function ImportPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`product-panel procurement-panel import-panel ${className}`}>{children}</section>;
}

export function PanelHeader({ title, note, action, href, onAction }: { title: string; note?: string; action?: string; href?: string; onAction?: () => void }) {
  return <header className="import-panel-header"><span><h2>{title}</h2>{note && <p>{note}</p>}</span>{action && (href ? <Link href={href}>{action} →</Link> : <button type="button" onClick={onAction}>{action} →</button>)}</header>;
}

export function ImportStatus({ value }: { value: string }) {
  return <span className={`company-status procurement-status status-${value.toLowerCase().replaceAll(" ", "-").replaceAll("/", "-")}`}><i />{value}</span>;
}

export function InfoGrid({ items, className = "" }: { items: Array<[string, string]>; className?: string }) {
  return <dl className={`procurement-info-grid ${className}`}>{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function FieldGrid({ fields }: { fields: Array<[string, string]> }) {
  return <div className="company-field-grid procurement-field-grid import-field-grid">{fields.map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div>;
}

export function SelectFieldGrid({ fields }: { fields: Array<[string, string]> }) {
  return <div className="company-field-grid procurement-field-grid import-field-grid">{fields.map(([label, value]) => <label key={label}><span>{label}</span><select defaultValue={value}><option>{value}</option><option>Review required</option><option>Not applicable</option></select></label>)}</div>;
}

export function Toolbar({ query, onQuery, placeholder, notify }: { query: string; onQuery: (value: string) => void; placeholder: string; notify: Notify }) {
  return <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder={placeholder} /></label><div className="company-view-controls"><select aria-label="Company"><option>All companies</option><option>Delta Polymer Industries</option></select><select aria-label="Status"><option>All status</option><option>Open</option><option>Review</option></select><button type="button" className="export-button" onClick={() => notify("Import data exported")}><Icon name="download" size={15} />Export</button></div></div>;
}

export function TableFooter({ shown, total = shown, noun = "records" }: { shown: number; total?: number; noun?: string }) {
  return <footer className="company-table-footer"><span>Showing 1–{shown} of {total} {noun}</span><nav aria-label="Pagination"><button type="button" disabled>‹</button><button type="button" className="is-current">1</button>{total > shown && <><button type="button">2</button><button type="button">3</button><button type="button">›</button></>}</nav></footer>;
}

export function MaterialCell({ name, code, subtitle, href }: { name: string; code: string; subtitle?: string; href?: string }) {
  const content = <><MaterialThumb code={code} name={name} className="procurement-material-thumb" /><span><strong>{name}</strong><small>{subtitle ?? code}</small></span></>;
  return href ? <Link className="procurement-material-identity" href={href}>{content}</Link> : <div className="procurement-material-identity">{content}</div>;
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="product-notice procurement-notice"><Icon name="shield" size={16} /><span>{children}</span></div>;
}

export function Workflow({ items }: { items: Array<[string, string, string]> }) {
  return <div className="procurement-workflow-list">{items.map(([title, note, state], index) => <article key={`${title}-${index}`}><span className="procurement-step">{index + 1}</span><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></article>)}</div>;
}

export function LinkedDocuments({ items }: { items: Array<[string, string, string, string?]> }) {
  return <div className="import-document-list">{items.map(([title, note, state, href]) => { const content = <><span className="procurement-doc-icon"><Icon name="document" size={17} /></span><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b><Icon name="chevron-right" size={14} /></>; return href ? <Link href={href} key={title}>{content}</Link> : <article key={title}>{content}</article>; })}</div>;
}

export function RecordHero({ code, title, subtitle, status, children }: { code: string; title: string; subtitle: string; status: string; children?: ReactNode }) {
  return <ImportPanel className="procurement-record-hero import-record-hero"><div><span className="import-record-icon"><Icon name="document" size={22} /></span><span className="import-record-copy"><small>{code}</small><strong>{title}</strong><p>{subtitle}</p></span><ImportStatus value={status} /></div>{children}</ImportPanel>;
}

export function Timeline({ items }: { items: Array<[string, string, string]> }) {
  return <div className="procurement-timeline">{items.map(([title, note, time]) => <article key={title}><i /><span><strong>{title}</strong><small>{note}</small><em>{time}</em></span></article>)}</div>;
}

export function Bars({ labels, values, suffix = "" }: { labels: string[]; values: number[]; suffix?: string }) {
  return <div className="import-bars">{labels.map((label, index) => <div key={label}><b>{values[index]}{suffix}</b><i style={{ height: `${Math.max(14, values[index])}%` }} /><span>{label}</span></div>)}</div>;
}

export function HorizontalBars({ items }: { items: Array<[string, string, number]> }) {
  return <div className="import-horizontal-bars">{items.map(([label, value, width]) => <article key={label}><span><strong>{label}</strong><b>{value}</b></span><i><b style={{ width: `${width}%` }} /></i></article>)}</div>;
}

export function MoneySummary({ items, total }: { items: Array<[string, string]>; total?: [string, string] }) {
  return <div className="procurement-total-card import-money-summary">{items.map(([label, value]) => <p key={label}><span>{label}</span><b>{value}</b></p>)}{total && <strong><span>{total[0]}</span><b>{total[1]}</b></strong>}</div>;
}

export function TwoColumn({ children, aside }: { children: ReactNode; aside: ReactNode }) {
  return <div className="procurement-detail-grid import-two-column"><div>{children}</div><aside>{aside}</aside></div>;
}
