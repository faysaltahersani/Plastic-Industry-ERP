"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { FiscalYearAddModal } from "./fiscal-year-add-modal";
import { FiscalYearCalendar } from "./fiscal-year-calendar";
import { FiscalYearHistory } from "./fiscal-year-history";
import { FiscalYearInsights } from "./fiscal-year-insights";
import { FiscalYearSummary } from "./fiscal-year-summary";
import { initialFiscalYears, type FiscalYear } from "./fiscal-years-data";

export function FiscalYearsMain({ notify }: { notify: Notify }) {
  const [years, setYears] = useState(initialFiscalYears);
  const [addOpen, setAddOpen] = useState(false);

  const addFiscalYear = (year: Omit<FiscalYear, "id">) => {
    setYears((current) => [{ ...year, id: Math.max(...current.map((item) => item.id), 0) + 1 }, ...current]);
    setAddOpen(false);
    notify(`${year.label} added for ${year.company}`);
  };

  const closeFiscalYear = (id: number) => {
    setYears((current) => current.map((year) => year.id === id ? { ...year, status: "Closed" } : year));
    notify("Fiscal year closed");
  };

  return (
    <main className="main-content fiscal-years-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading"><p className="breadcrumb">Finance setup / Fiscal years</p><h1>Fiscal years</h1><p>Set company accounting years and control financial close.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><button type="button" className="primary-button add-fiscal-year-button" onClick={() => setAddOpen(true)}><Icon name="plus" size={18} />Add fiscal year</button></div>
      </div>
      <FiscalYearSummary />
      <FiscalYearCalendar notify={notify} />
      <FiscalYearHistory years={years} notify={notify} onCloseYear={closeFiscalYear} />
      <FiscalYearInsights notify={notify} />
      {addOpen && <FiscalYearAddModal onClose={() => setAddOpen(false)} onCreate={addFiscalYear} />}
    </main>
  );
}
