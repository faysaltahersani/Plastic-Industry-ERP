import { Icon } from "@/components/icons";
import { userAccessMetrics } from "./user-access-data";

export function UserAccessSummary() {
  return (
    <section className="metrics-grid user-access-metrics" aria-label="User access summary">
      {userAccessMetrics.map((metric) => (
        <article className={`metric-card metric-${metric.tone}`} key={metric.label}>
          <span className="metric-icon"><Icon name={metric.icon} size={22} /></span>
          <div className="metric-content"><p>{metric.label}</p><div className="metric-value-row"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
        </article>
      ))}
    </section>
  );
}
