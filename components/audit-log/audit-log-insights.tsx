import { Icon, type IconName } from "@/components/icons";

const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
  { label: "Access events", detail: "18 admin actions today", value: "View →", icon: "shield", tone: "blue" },
  { label: "Peak activity", detail: "Between 10:00 and 12:00", value: "42 events", icon: "clock", tone: "mint" },
  { label: "Export format", detail: "CSV and PDF available", value: "Download", icon: "document", tone: "orange" },
];

export function AuditLogInsights() {
  return (
    <section className="company-insights audit-log-insights" aria-label="Audit log insights">
      {insights.map((item) => (
        <article key={item.label}>
          <span className={`insight-icon insight-${item.tone}`}><Icon name={item.icon} size={19} /></span>
          <div><strong>{item.label}</strong><small>{item.detail}</small></div>
          <span className="insight-value">{item.value}</span>
        </article>
      ))}
    </section>
  );
}
