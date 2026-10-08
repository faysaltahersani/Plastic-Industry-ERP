import { Icon, type IconName } from "@/components/icons";

const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
  { label: "Close readiness", detail: "September reconciliation", value: "78%", icon: "shield", tone: "blue" },
  { label: "Approval owner", detail: "Finance Controller", value: "Arif C.", icon: "people", tone: "mint" },
  { label: "Unposted entries", detail: "Review before closing", value: "18 items", icon: "document", tone: "orange" },
];

export function FinancialPeriodInsights() {
  return <section className="company-insights financial-period-insights" aria-label="Financial period insights">{insights.map((item) => <article key={item.label}><span className={`insight-icon insight-${item.tone}`}><Icon name={item.icon} size={19} /></span><div><strong>{item.label}</strong><small>{item.detail}</small></div><span className="insight-value">{item.value}</span></article>)}</section>;
}
