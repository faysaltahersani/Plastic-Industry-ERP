"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import type { AccessMetric, AccessTone } from "./access-pages-data";

export function AccessPageHeader({ breadcrumb, title, description, notify, action }: { breadcrumb: string; title: string; description: string; notify: Notify; action?: { label: string; href?: string; icon?: IconName; secondary?: boolean; onClick?: () => void } }) {
  const button = action && (action.href ? (
    <Link href={action.href} className={action.secondary ? "secondary-button access-heading-button" : "primary-button access-heading-button"}><Icon name={action.icon ?? "plus"} size={16} />{action.label}</Link>
  ) : (
    <button type="button" className={action.secondary ? "secondary-button access-heading-button" : "primary-button access-heading-button"} onClick={action.onClick ?? (() => notify(`${action.label} selected`))}><Icon name={action.icon ?? "check"} size={16} />{action.label}</button>
  ));
  return (
    <div className="page-heading-row access-page-heading-row">
      <div className="page-heading"><p className="breadcrumb">{breadcrumb}</p><h1>{title}</h1><p>{description}</p></div>
      <div className="company-heading-actions"><PageFilters onAction={notify} />{button}</div>
    </div>
  );
}

export function AccessMetricGrid({ metrics }: { metrics: AccessMetric[] }) {
  return (
    <section className="company-summary-grid access-summary-grid" aria-label="Access summary">
      {metrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
        </article>
      ))}
    </section>
  );
}

export function AccessStatus({ status }: { status: string }) {
  const tone = status.toLowerCase().replace(" ", "-");
  return <span className={`company-status access-status status-${tone}`}><i />{status}</span>;
}

export function AccessToolbar({ query, setQuery, placeholder, notify, firstFilter = "All companies", secondFilter = "All roles" }: { query: string; setQuery: (value: string) => void; placeholder: string; notify: Notify; firstFilter?: string; secondFilter?: string }) {
  const [first, setFirst] = useState(firstFilter);
  const [second, setSecond] = useState(secondFilter);
  return (
    <div className="company-table-toolbar">
      <label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} /></label>
      <div className="company-view-controls"><span className="view-label">View</span><label><span className="sr-only">First filter</span><select value={first} onChange={(event) => setFirst(event.target.value)}><option>{firstFilter}</option><option>Delta Polymer Industries</option><option>Bengal Flexipack</option></select></label><label><span className="sr-only">Second filter</span><select value={second} onChange={(event) => setSecond(event.target.value)}><option>{secondFilter}</option><option>Active</option><option>Pending</option></select></label><button type="button" className="square-filter-button" onClick={() => notify("Advanced filters opened")} aria-label="Advanced filters"><Icon name="filter" size={15} /></button><button type="button" className="export-button" onClick={() => notify("Export prepared")}><Icon name="download" size={15} />Export</button></div>
    </div>
  );
}

export function AccessPagination({ text }: { text: string }) {
  return <footer className="company-table-footer"><span>{text}</span><nav aria-label="Pagination"><button type="button" disabled>‹</button><button type="button" className="is-current">1</button><button type="button">2</button><button type="button">3</button><button type="button">›</button></nav></footer>;
}

export function AccessInsights({ items }: { items: Array<{ icon: IconName; tone: AccessTone; label: string; note: string; value: string }> }) {
  return <section className="company-insights access-insights" aria-label="Access insights">{items.map((item) => <article key={item.label}><span className={`insight-icon insight-${item.tone}`}><Icon name={item.icon} size={19} /></span><div><strong>{item.label}</strong><small>{item.note}</small></div><span className="insight-value">{item.value}</span></article>)}</section>;
}

export function AccessIdentity({ initials, name, subtitle, tone = "blue", href }: { initials: string; name: string; subtitle: string; tone?: AccessTone; href?: string }) {
  const content = <><span className={`access-avatar access-avatar-${tone}`}>{initials}</span><div><strong>{name}</strong><small>{subtitle}</small></div></>;
  return href ? <Link href={href} className="company-identity access-identity company-profile-link">{content}</Link> : <div className="company-identity access-identity">{content}</div>;
}

export function SectionTabs({ tabs }: { tabs: string[] }) {
  const [active, setActive] = useState(tabs[0]);
  return <div className="company-detail-tabs access-detail-tabs" role="tablist">{tabs.map((tab) => <button key={tab} type="button" className={active === tab ? "is-active" : ""} aria-selected={active === tab} onClick={() => setActive(tab)}>{tab}</button>)}</div>;
}

export function InfoCard({ title, subtitle, children, className = "" }: { title: string; subtitle?: string; children: ReactNode; className?: string }) {
  return <section className={`company-detail-card access-info-card ${className}`}><header><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</header>{children}</section>;
}
