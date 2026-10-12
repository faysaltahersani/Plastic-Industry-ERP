"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { ProductCell, ProductionPanel, ProductionSummary } from "@/components/production-management/production-shared";
import { planningHeaders, planningProducts, type PlanningMetric, type PlanningScreen } from "./planning-data";

export function PlanningHeader({ screen, notify }: { screen: PlanningScreen; notify: Notify }) {
  const config = planningHeaders[screen];
  const className = config.secondary ? "secondary-button procurement-heading-button" : "primary-button procurement-heading-button";
  const action = config.href
    ? <Link className={className} href={config.href}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</Link>
    : <button className={className} type="button" onClick={() => notify(`${config.action} completed`)}><Icon name={config.icon ?? "plus"} size={16} />{config.action}</button>;
  return <div className="page-heading-row product-page-heading-row procurement-heading-row production-heading-row"><div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div><div className="company-heading-actions"><PageFilters onAction={notify} />{action}</div></div>;
}

export function PlanningSummary({ metrics }: { metrics: PlanningMetric[] }) {
  return <ProductionSummary metrics={metrics} />;
}

export function PlanningPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <ProductionPanel className={`planning-panel ${className}`}>{children}</ProductionPanel>;
}

export function PlanningToolbar({ query, onQuery, placeholder, notify }: { query: string; onQuery: (value: string) => void; placeholder: string; notify: Notify }) {
  const [plant, setPlant] = useState("All plants");
  const [period, setPeriod] = useState("Oct–Nov 2026");
  return <div className="company-table-toolbar product-toolbar"><label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder={placeholder} /></label><div className="company-view-controls"><select aria-label="Plant" value={plant} onChange={(event) => { setPlant(event.target.value); notify(`Plant filter: ${event.target.value}`); }}><option>All plants</option><option>Gazipur</option><option>Narayanganj</option></select><select aria-label="Period" value={period} onChange={(event) => { setPeriod(event.target.value); notify(`Planning period: ${event.target.value}`); }}><option>Oct–Nov 2026</option><option>November 2026</option></select><button type="button" className="export-button" onClick={() => notify("Planning data exported")}><Icon name="download" size={15} />Export</button></div></div>;
}

export function ProductPlanCards({ href = "/planning/requirements", quantities = true }: { href?: string; quantities?: boolean }) {
  return <div className="planning-product-cards">{planningProducts.map((product) => <Link key={product.code} href={`${href}/${encodeURIComponent(product.code)}`}><img src={product.image} alt={product.name} /><strong>{product.name}</strong><small>{product.code}</small>{quantities && <b>{product.quantity}</b>}</Link>)}</div>;
}

export function ProductPlanCell({ index, subtitle, href }: { index: number; subtitle?: string; href?: string }) {
  return <ProductCell product={planningProducts[index]} subtitle={subtitle} href={href} />;
}

export function PlanningTableFooter({ shown, total, noun, notify }: { shown: number; total: number; noun: string; notify: Notify }) {
  const [page, setPage] = useState(1);
  return <footer className="company-table-footer"><span>Showing 1–{shown} of {total} {noun}</span><nav aria-label="Pagination"><button type="button" disabled={page === 1} onClick={() => setPage(Math.max(1, page - 1))}>‹</button>{[1, 2, 3].map((value) => <button type="button" key={value} className={page === value ? "is-current" : ""} onClick={() => { setPage(value); notify(`${noun} page ${value} selected`); }}>{value}</button>)}<button type="button" disabled={page === 3} onClick={() => setPage(Math.min(3, page + 1))}>›</button></nav></footer>;
}

export const productRows = planningProducts.map((product, index) => ({
  ...product,
  index,
  order: `PRD-MRP-2026-00${81 + index}`,
  due: ["05 Nov 2026", "02 Nov 2026", "04 Nov 2026", "05 Nov 2026"][index],
  status: ["Material gap", "Ready", "Capacity full", "Ready"][index],
}));
