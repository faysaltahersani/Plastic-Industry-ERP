import { Icon, type IconName } from "@/components/icons";

export function BranchSummary({ total }: { total: number }) {
  const branchMetrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
    { label: "Total branches", value: String(total), note: "Across all companies", icon: "hierarchy", tone: "blue" },
    { label: "Corporate offices", value: "5", note: "Headquarter locations", icon: "building", tone: "mint" },
    { label: "Factory offices", value: "8", note: "On-site teams", icon: "factory", tone: "violet" },
    { label: "Regional offices", value: "5", note: "Sales and export", icon: "app-grid", tone: "orange" },
  ];
  return (
    <section className="company-summary-grid branch-summary-grid" aria-label="Branch summary">
      {branchMetrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
        </article>
      ))}
    </section>
  );
}

export function BranchInsights() {
  const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
    { label: "Regional coverage", detail: "5 operating regions", value: "View map →", icon: "building", tone: "blue" },
    { label: "New branch team", detail: "Chattogram Export Office", value: "24 staff", icon: "people", tone: "mint" },
    { label: "Branch records", detail: "16 locations verified", value: "89%", icon: "shield", tone: "orange" },
  ];

  return (
    <section className="company-insights branch-insights" aria-label="Branch insights">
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
