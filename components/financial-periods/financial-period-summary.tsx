import { Icon, type IconName } from "@/components/icons";

const metrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
  { label: "Fiscal year", value: "FY 2026–27", note: "Delta Polymer", icon: "calendar", tone: "blue" },
  { label: "Current period", value: "October 2026", note: "Open for posting", icon: "clock", tone: "mint" },
  { label: "Closed periods", value: "2", note: "Jul–Aug 2026", icon: "shield", tone: "violet" },
  { label: "Pending close", value: "1", note: "September review", icon: "document", tone: "orange" },
];

export function FinancialPeriodSummary() {
  return (
    <section className="company-summary-grid financial-period-summary-grid" aria-label="Financial period summary">
      {metrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone} financial-period-summary-card`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div><p>{metric.label}</p><div className="company-summary-value financial-period-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
        </article>
      ))}
    </section>
  );
}
