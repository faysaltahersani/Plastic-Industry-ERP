import { Icon, type IconName } from "@/components/icons";

const metrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
  { label: "Current year", value: "FY 2026–27", note: "01 Jul – 30 Jun", icon: "calendar", tone: "blue" },
  { label: "Open periods", value: "1 / 12", note: "October 2026", icon: "clock", tone: "mint" },
  { label: "Transactions", value: "18,924", note: "In current year", icon: "document", tone: "violet" },
  { label: "Closing status", value: "On track", note: "Next review: 31 Oct", icon: "check", tone: "orange" },
];

export function FiscalYearSummary() {
  return (
    <section className="company-summary-grid fiscal-year-summary-grid" aria-label="Fiscal year summary">
      {metrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone} fiscal-year-summary-card`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div>
            <p>{metric.label}</p>
            <div className="company-summary-value fiscal-year-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div>
          </div>
        </article>
      ))}
    </section>
  );
}
