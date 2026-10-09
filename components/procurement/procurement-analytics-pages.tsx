"use client";

import Link from "next/link";
import { procurementMetrics, suppliers } from "./procurement-data";
import { ProcurementPanel, ProcurementPanelHeader, ProcurementSummary, ProcurementStatus, SupplierIdentity } from "./procurement-shared";

const monthlySpend = [
  ["Apr", 42],
  ["May", 55],
  ["Jun", 48],
  ["Jul", 68],
  ["Aug", 62],
  ["Sep", 77],
  ["Oct", 91],
] as const;

const categories = [
  ["Polymer resin", "BDT 286M", 88],
  ["Masterbatch & additives", "BDT 72M", 54],
  ["Packaging material", "BDT 58M", 43],
  ["Maintenance supplies", "BDT 41M", 31],
  ["Other materials", "BDT 29M", 22],
] as const;

export function PurchaseAnalytics() {
  return (
    <>
      <ProcurementSummary metrics={procurementMetrics.analytics} />
      <div className="procurement-analytics-grid">
        <ProcurementPanel className="procurement-analytics-chart">
          <ProcurementPanelHeader title="Monthly purchase spend" action="View transactions" href="/procurement/purchase-orders" />
          <p className="procurement-panel-subtitle">Purchase order value by month · BDT millions</p>
          <div className="procurement-analytics-bars" aria-label="Monthly purchase spend chart">
            {monthlySpend.map(([month, value]) => (
              <div key={month}>
                <b>{value}M</b>
                <i style={{ height: `${value}%` }} />
                <span>{month}</span>
              </div>
            ))}
          </div>
        </ProcurementPanel>

        <ProcurementPanel className="procurement-category-spend">
          <ProcurementPanelHeader title="Spend by category" action="Category report" />
          <p className="procurement-panel-subtitle">Year-to-date sourcing distribution</p>
          <div className="procurement-category-bars">
            {categories.map(([label, value, width]) => (
              <article key={label}>
                <span><strong>{label}</strong><b>{value}</b></span>
                <i><b style={{ width: `${width}%` }} /></i>
              </article>
            ))}
          </div>
        </ProcurementPanel>
      </div>

      <ProcurementPanel>
        <ProcurementPanelHeader title="Supplier performance leaders" action="View supplier directory" href="/procurement/suppliers" />
        <div className="procurement-leader-grid">
          {suppliers.slice(0, 3).map((supplier, index) => (
            <Link href={`/procurement/suppliers/${supplier.code}`} key={supplier.code}>
              <span className="procurement-leader-rank">0{index + 1}</span>
              <SupplierIdentity supplier={supplier} />
              <div><strong>{supplier.rating}</strong><small>Overall score</small></div>
              <ProcurementStatus value={index === 0 ? "Preferred" : "Approved"} />
            </Link>
          ))}
        </div>
      </ProcurementPanel>
    </>
  );
}
