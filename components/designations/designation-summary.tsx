import { Icon, type IconName } from "@/components/icons";

export function DesignationSummary() {
  const metrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
    { label: "Designations", value: "42", note: "Across all departments", icon: "id-card", tone: "blue" },
    { label: "Management roles", value: "9", note: "Manager and above", icon: "people", tone: "mint" },
    { label: "Operations roles", value: "23", note: "Factory and supply chain", icon: "factory", tone: "violet" },
    { label: "Support roles", value: "10", note: "Corporate teams", icon: "building", tone: "orange" },
  ];
  return <section className="company-summary-grid designation-summary-grid" aria-label="Designation summary">{metrics.map((metric) => <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}><span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span><div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div></article>)}</section>;
}

export function DesignationInsights() {
  const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
    { label: "Active job titles", detail: "42 designations configured", value: "42", icon: "id-card", tone: "blue" },
    { label: "Most staffed role", detail: "Quality Inspector", value: "42 people", icon: "people", tone: "mint" },
    { label: "Access mapping", detail: "39 roles aligned", value: "93%", icon: "shield", tone: "orange" },
  ];
  return <section className="company-insights designation-insights" aria-label="Designation insights">{insights.map((item) => <article key={item.label}><span className={`insight-icon insight-${item.tone}`}><Icon name={item.icon} size={19} /></span><div><strong>{item.label}</strong><small>{item.detail}</small></div><span className="insight-value">{item.value}</span></article>)}</section>;
}
