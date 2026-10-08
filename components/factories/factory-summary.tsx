import { Icon, type IconName } from "@/components/icons";
import type { Factory } from "./factories-data";

export function FactorySummary({ factories }: { factories: Factory[] }) {
  const operational = factories.filter((factory) => factory.status === "Operational").length;
  const maintenance = factories.filter((factory) => factory.status === "Maintenance").length;
  const active = factories.filter((factory) => factory.status !== "Inactive");
  const average = active.length ? Math.round(active.reduce((total, factory) => total + factory.utilization, 0) / active.length) : 0;
  const metrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
    { label: "Total factories", value: String(factories.length), note: "Across 6 companies", icon: "factory", tone: "blue" },
    { label: "Operational", value: String(operational), note: "Running today", icon: "check", tone: "mint" },
    { label: "Maintenance", value: String(maintenance), note: "Planned work", icon: "gear", tone: "violet" },
    { label: "Avg. utilization", value: `${average}%`, note: "Across active sites", icon: "app-grid", tone: "orange" },
  ];

  return (
    <section className="company-summary-grid factory-summary-grid" aria-label="Factory summary">
      {metrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
        </article>
      ))}
    </section>
  );
}

export function FactoryInsights() {
  const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
    { label: "Production footprint", detail: "11 active production sites", value: "7 locations", icon: "factory", tone: "blue" },
    { label: "Maintenance watch", detail: "GreenCycle Recycling Plant", value: "1 site", icon: "gear", tone: "mint" },
    { label: "Capacity trend", detail: "Utilization vs last month", value: "+4.8%", icon: "app-grid", tone: "orange" },
  ];

  return (
    <section className="company-insights factory-insights" aria-label="Factory insights">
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
