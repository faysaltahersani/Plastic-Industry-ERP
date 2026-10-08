"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import type { FinancialPeriod, FinancialPeriodStatus } from "./financial-periods-data";

function PeriodStatus({ status }: { status: FinancialPeriodStatus }) {
  return <span className={`period-status period-status-${status.toLowerCase()}`}><i />{status}</span>;
}

export function PeriodControls({ periods, notify, onStatusChange }: { periods: FinancialPeriod[]; notify: Notify; onStatusChange: (id: number, status: FinancialPeriodStatus) => void }) {
  const [showAll, setShowAll] = useState(false);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const visiblePeriods = showAll ? periods : periods.slice(0, 6);

  const updateStatus = (period: FinancialPeriod, status: FinancialPeriodStatus) => {
    onStatusChange(period.id, status);
    setOpenMenu(null);
    notify(`${period.label} marked ${status.toLowerCase()}`);
  };

  return (
    <section className="period-controls-panel" aria-labelledby="period-controls-title">
      <header><div><h2 id="period-controls-title">Period controls</h2><p>FY 2026–27 · Delta Polymer Industries Ltd.</p></div><span>{periods.length} monthly periods</span></header>
      <div className="period-control-list">
        {visiblePeriods.map((period) => (
          <article className="period-control-row" key={period.id}>
            <span className="period-number">{period.number}</span>
            <div className="period-identity"><strong>{period.label}</strong><small>{period.dateRange}</small></div>
            <div className="period-progress" aria-label={`${period.label} posting progress ${period.progress}%`}><i><b style={{ width: `${period.progress}%` }} /></i></div>
            <span className="period-entry-count">{period.entries === null ? "—" : period.entries.toLocaleString("en-US")} entries</span>
            <PeriodStatus status={period.status} />
            <div className="company-actions"><button type="button" className="row-more-button" aria-label={`Actions for ${period.label}`} aria-expanded={openMenu === period.id} onClick={() => setOpenMenu((current) => current === period.id ? null : period.id)}><Icon name="more" size={18} /></button>{openMenu === period.id && <div className="row-action-menu period-action-menu"><button type="button" onClick={() => { notify(`${period.label} details selected`); setOpenMenu(null); }}>View period</button>{period.status === "Open" && <button type="button" onClick={() => updateStatus(period, "Closing")}>Start closing</button>}{period.status === "Closing" && <button type="button" onClick={() => updateStatus(period, "Closed")}>Complete close</button>}{period.status === "Closed" && <button type="button" onClick={() => updateStatus(period, "Open")}>Reopen period</button>}{period.status === "Upcoming" && <button type="button" onClick={() => updateStatus(period, "Open")}>Open period</button>}</div>}</div>
          </article>
        ))}
      </div>
      <footer><span>Showing {visiblePeriods.length} of {periods.length} periods</span><button type="button" onClick={() => setShowAll((current) => !current)}>{showAll ? "Show current periods" : "View all periods"} <span aria-hidden="true">→</span></button></footer>
    </section>
  );
}
