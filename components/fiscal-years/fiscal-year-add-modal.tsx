"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import type { FiscalYear } from "./fiscal-years-data";

function formatDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export function FiscalYearAddModal({ onClose, onCreate }: { onClose: () => void; onCreate: (year: Omit<FiscalYear, "id">) => void }) {
  const [label, setLabel] = useState("FY 2027–28");
  const [company, setCompany] = useState("Delta Polymer Industries Ltd.");
  const [startDate, setStartDate] = useState("2027-07-01");
  const [endDate, setEndDate] = useState("2028-06-30");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCreate({ label: label.trim(), company, startDate: formatDate(startDate), endDate: formatDate(endDate), periods: 12, status: "Current" });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
      <section className="company-modal fiscal-year-modal" role="dialog" aria-modal="true" aria-labelledby="add-fiscal-year-title">
        <header><div><p>Finance setup</p><h2 id="add-fiscal-year-title">Add fiscal year</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close add fiscal year dialog"><Icon name="close" size={19} /></button></header>
        <form onSubmit={submit}>
          <div className="modal-field-grid">
            <label>Fiscal year label<input autoFocus value={label} onChange={(event) => setLabel(event.target.value)} required /></label>
            <label>Company<select value={company} onChange={(event) => setCompany(event.target.value)}><option>Delta Polymer Industries Ltd.</option><option>Bengal Flexipack Ltd.</option></select></label>
            <label>Start date<input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} required /></label>
            <label>End date<input type="date" value={endDate} min={startDate} onChange={(event) => setEndDate(event.target.value)} required /></label>
          </div>
          <footer><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button"><Icon name="plus" size={17} />Add fiscal year</button></footer>
        </form>
      </section>
    </div>
  );
}
