import { Icon, type IconName } from "@/components/icons";
import type { Company } from "./companies-data";

interface CompanySummaryProps {
  companies: Company[];
}

const summaryDefinitions: Array<{
  label: string;
  note: string;
  icon: IconName;
  tone: "blue" | "mint" | "violet" | "orange";
  getValue: (companies: Company[]) => number;
}> = [
  { label: "Total companies", note: "Registered entities", icon: "building", tone: "blue", getValue: (items) => items.length },
  { label: "Active", note: "Currently operating", icon: "check", tone: "mint", getValue: (items) => items.filter((item) => item.status === "Active").length },
  { label: "Under review", note: "Needs attention", icon: "clock", tone: "violet", getValue: (items) => items.filter((item) => item.status === "Review").length },
  { label: "Inactive", note: "Archived entity", icon: "document", tone: "orange", getValue: (items) => items.filter((item) => item.status === "Inactive").length },
];

export function CompanySummary({ companies }: CompanySummaryProps) {
  return (
    <section className="company-summary-grid" aria-label="Company summary">
      {summaryDefinitions.map((item) => (
        <article className={`company-summary-card company-summary-${item.tone}`} key={item.label}>
          <span className="company-summary-icon"><Icon name={item.icon} size={22} /></span>
          <div>
            <p>{item.label}</p>
            <div className="company-summary-value">
              <strong>{item.getValue(companies)}</strong>
              <span>{item.note}</span>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function CompanyInsights() {
  const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
    { label: "Profile completeness", detail: "6 companies fully verified", value: "92%", icon: "shield", tone: "blue" },
    { label: "Newest company", detail: "Nova Household Products", value: "03 Oct", icon: "hierarchy", tone: "mint" },
    { label: "Pending documents", detail: "2 profiles need review", value: "Review →", icon: "document", tone: "orange" },
  ];

  return (
    <section className="company-insights" aria-label="Company profile insights">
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
