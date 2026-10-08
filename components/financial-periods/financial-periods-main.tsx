"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { FinancialPeriodInsights } from "./financial-period-insights";
import { FinancialPeriodSummary } from "./financial-period-summary";
import { initialFinancialPeriods, type FinancialPeriod, type FinancialPeriodStatus } from "./financial-periods-data";
import { PeriodControls } from "./period-controls";
import { PeriodCreateModal } from "./period-create-modal";

export function FinancialPeriodsMain({ notify }: { notify: Notify }) {
  const [periods, setPeriods] = useState(initialFinancialPeriods);
  const [createOpen, setCreateOpen] = useState(false);

  const changeStatus = (id: number, status: FinancialPeriodStatus) => setPeriods((current) => current.map((period) => period.id === id ? { ...period, status } : period));
  const createPeriod = (period: Omit<FinancialPeriod, "id">) => {
    setPeriods((current) => [...current, { ...period, id: Math.max(...current.map((item) => item.id), 0) + 1 }]);
    setCreateOpen(false);
    notify(`${period.label} created`);
  };

  return (
    <main className="main-content financial-periods-main" id="main-content">
      <div className="page-heading-row companies-heading-row"><div className="page-heading"><p className="breadcrumb">Finance setup / Financial periods</p><h1>Financial periods</h1><p>Open, close and monitor monthly posting windows.</p></div><div className="company-heading-actions"><PageFilters onAction={notify} /><button type="button" className="primary-button create-period-button" onClick={() => setCreateOpen(true)}><Icon name="plus" size={18} />Create period</button></div></div>
      <FinancialPeriodSummary />
      <PeriodControls periods={periods} notify={notify} onStatusChange={changeStatus} />
      <aside className="period-close-note"><Icon name="shield" size={17} /><span>Closing a period blocks new postings until it is reopened by an authorized finance administrator.</span></aside>
      <FinancialPeriodInsights />
      {createOpen && <PeriodCreateModal nextNumber={periods.length + 1} onClose={() => setCreateOpen(false)} onCreate={createPeriod} />}
    </main>
  );
}
