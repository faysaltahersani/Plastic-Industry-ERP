"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import type { FinancialPeriod, FinancialPeriodStatus } from "./financial-periods-data";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export function PeriodCreateModal({ nextNumber, onClose, onCreate }: { nextNumber: number; onClose: () => void; onCreate: (period: Omit<FinancialPeriod, "id">) => void }) {
  const [label, setLabel] = useState("Jul 2027");
  const [startDate, setStartDate] = useState("2027-07-01");
  const [endDate, setEndDate] = useState("2027-07-31");
  const [status, setStatus] = useState<FinancialPeriodStatus>("Upcoming");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCreate({ number: String(nextNumber).padStart(2, "0"), label: label.trim(), dateRange: `${formatDate(startDate)} – ${formatDate(endDate)}`, entries: null, progress: 0, status });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
      <section className="company-modal period-create-modal" role="dialog" aria-modal="true" aria-labelledby="create-period-title">
        <header><div><p>Finance setup</p><h2 id="create-period-title">Create period</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close create period dialog"><Icon name="close" size={19} /></button></header>
        <form onSubmit={submit}><div className="modal-field-grid"><label>Period name<input autoFocus value={label} onChange={(event) => setLabel(event.target.value)} required /></label><label>Status<select value={status} onChange={(event) => setStatus(event.target.value as FinancialPeriodStatus)}><option>Upcoming</option><option>Open</option><option>Closing</option><option>Closed</option></select></label><label>Start date<input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} required /></label><label>End date<input type="date" value={endDate} min={startDate} onChange={(event) => setEndDate(event.target.value)} required /></label></div><footer><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button"><Icon name="plus" size={17} />Create period</button></footer></form>
      </section>
    </div>
  );
}
