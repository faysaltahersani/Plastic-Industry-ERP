"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import type { FiscalYear } from "./fiscal-years-data";

function FiscalYearStatus({ status }: { status: FiscalYear["status"] }) {
  return <span className={`company-status ${status === "Current" ? "status-active" : "status-inactive"}`}><i />{status}</span>;
}

export function FiscalYearHistory({ years, notify, onCloseYear }: { years: FiscalYear[]; notify: Notify; onCloseYear: (id: number) => void }) {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("All companies");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const companies = useMemo(() => Array.from(new Set(years.map((year) => year.company))), [years]);
  const filteredYears = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return years.filter((year) => (!normalized || `${year.label} ${year.company}`.toLowerCase().includes(normalized)) && (company === "All companies" || year.company === company));
  }, [company, query, years]);

  return (
    <section className="fiscal-history-panel" aria-labelledby="fiscal-history-title">
      <header>
        <div><h2 id="fiscal-history-title">Fiscal year history</h2><p>Configured company financial years</p></div>
        <div className="fiscal-history-controls">
          <label className="company-search"><span className="sr-only">Search fiscal years</span><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search fiscal years" /></label>
          <label><span className="sr-only">Filter fiscal years by company</span><select value={company} onChange={(event) => setCompany(event.target.value)}><option>All companies</option>{companies.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </header>
      <div className="company-table-scroll">
        <table className="company-table fiscal-year-table">
          <thead><tr><th scope="col">Fiscal year</th><th scope="col">Company</th><th scope="col">Start date</th><th scope="col">End date</th><th scope="col">Periods</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>
            {filteredYears.length ? filteredYears.map((year) => (
              <tr key={year.id}>
                <td data-label="Fiscal year">{year.label}</td><td data-label="Company">{year.company}</td><td data-label="Start date">{year.startDate}</td><td data-label="End date">{year.endDate}</td><td data-label="Periods">{year.periods}</td><td data-label="Status"><FiscalYearStatus status={year.status} /></td>
                <td data-label="Actions"><div className="company-actions"><button type="button" className="row-more-button" aria-label={`Actions for ${year.label}, ${year.company}`} aria-expanded={openMenu === year.id} onClick={() => setOpenMenu((current) => current === year.id ? null : year.id)}><Icon name="more" size={18} /></button>{openMenu === year.id && <div className="row-action-menu"><button type="button" onClick={() => { notify(`${year.label} details selected`); setOpenMenu(null); }}>View details</button><button type="button" onClick={() => { notify(`${year.label} periods selected`); setOpenMenu(null); }}>Manage periods</button><button type="button" disabled={year.status === "Closed"} onClick={() => { onCloseYear(year.id); setOpenMenu(null); }}>Close fiscal year</button></div>}</div></td>
              </tr>
            )) : <tr className="company-empty-row"><td colSpan={7}><Icon name="search" size={24} /><strong>No fiscal years found</strong><span>Try another search or company.</span></td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
