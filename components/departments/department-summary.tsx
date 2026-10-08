import { Icon, type IconName } from "@/components/icons";
import type { Department } from "./departments-data";

export function DepartmentSummary({ departments }: { departments: Department[] }) {
  const employees = departments.reduce((total, department) => total + department.employees, 0);
  const siteDepartments = departments.filter((department) => department.locationType === "Site department").length;
  const metrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
    { label: "Departments", value: String(departments.length), note: "Across the organization", icon: "people", tone: "blue" },
    { label: "Employees assigned", value: employees.toLocaleString("en-US"), note: "94% of workforce", icon: "id-card", tone: "mint" },
    { label: "Site departments", value: String(siteDepartments), note: "Factory based", icon: "factory", tone: "violet" },
    { label: "Corporate teams", value: String(departments.length - siteDepartments), note: "Office based", icon: "building", tone: "orange" },
  ];
  return <section className="company-summary-grid department-summary-grid" aria-label="Department summary">{metrics.map((metric) => <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}><span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span><div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div></article>)}</section>;
}

export function DepartmentInsights() {
  const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
    { label: "Headcount mapping", detail: "3,218 employees assigned", value: "94%", icon: "people", tone: "blue" },
    { label: "Largest department", detail: "Production operations", value: "426 staff", icon: "id-card", tone: "mint" },
    { label: "Reporting lines", detail: "21 departments verified", value: "88%", icon: "shield", tone: "orange" },
  ];
  return <section className="company-insights department-insights" aria-label="Department insights">{insights.map((item) => <article key={item.label}><span className={`insight-icon insight-${item.tone}`}><Icon name={item.icon} size={19} /></span><div><strong>{item.label}</strong><small>{item.detail}</small></div><span className="insight-value">{item.value}</span></article>)}</section>;
}
