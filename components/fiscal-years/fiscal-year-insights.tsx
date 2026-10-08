import { Icon, type IconName } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";

const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
  { label: "Next period close", detail: "October 2026 review", value: "31 Oct", icon: "clock", tone: "blue" },
  { label: "Posting controls", detail: "Only open periods accept entries", value: "Enabled", icon: "shield", tone: "mint" },
  { label: "Fiscal documents", detail: "Annual records retained", value: "View →", icon: "document", tone: "orange" },
];

export function FiscalYearInsights({ notify }: { notify: Notify }) {
  return (
    <section className="company-insights fiscal-year-insights" aria-label="Fiscal year insights">
      {insights.map((item) => (
        <article key={item.label}>
          <span className={`insight-icon insight-${item.tone}`}><Icon name={item.icon} size={19} /></span>
          <div><strong>{item.label}</strong><small>{item.detail}</small></div>
          {item.label === "Fiscal documents" ? <button type="button" className="insight-value fiscal-insight-action" onClick={() => notify("Fiscal documents selected")}>{item.value}</button> : <span className="insight-value">{item.value}</span>}
        </article>
      ))}
    </section>
  );
}
