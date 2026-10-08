import { Icon, type IconName } from "@/components/icons";

const metrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
  { label: "Events today", value: "128", note: "Across all modules", icon: "clock", tone: "blue" },
  { label: "Critical changes", value: "3", note: "Require review", icon: "shield", tone: "mint" },
  { label: "Active users", value: "64", note: "Last 24 hours", icon: "people", tone: "violet" },
  { label: "Retention", value: "7 years", note: "Policy enabled", icon: "document", tone: "orange" },
];

export function AuditLogSummary() {
  return (
    <section className="company-summary-grid audit-summary-grid" aria-label="Audit log summary">
      {metrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
        </article>
      ))}
    </section>
  );
}
