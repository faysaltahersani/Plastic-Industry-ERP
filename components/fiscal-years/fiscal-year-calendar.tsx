import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { fiscalMonths } from "./fiscal-years-data";

export function FiscalYearCalendar({ notify }: { notify: Notify }) {
  return (
    <section className="fiscal-calendar-panel" aria-labelledby="fiscal-calendar-title">
      <header>
        <div><h2 id="fiscal-calendar-title">Fiscal year calendar</h2><p>Delta Polymer Industries Ltd.</p></div>
        <span>FY 2026–27 · Current</span>
      </header>
      <div className="fiscal-month-grid" role="list" aria-label="Fiscal periods">
        {fiscalMonths.map((period) => (
          <button type="button" className={`fiscal-month fiscal-month-${period.tone}`} role="listitem" key={period.month} onClick={() => notify(`${period.month} period: ${period.status}`)}>
            <strong>{period.month}</strong><small>{period.status}</small>
          </button>
        ))}
      </div>
      <footer>
        <p><Icon name="shield" size={16} />The current year has 1 open period, 1 closing period and 2 closed periods.</p>
        <button type="button" onClick={() => notify("Financial periods selected")}>Manage periods <span aria-hidden="true">→</span></button>
      </footer>
    </section>
  );
}
