import type { ReferenceMetric, ReferencePageConfig, ReferenceProductVisual, ReferenceProfileVisual, ReferenceRow } from "@/components/reference-module/reference-types";

export type EnterprisePageKind = "dashboard" | "list" | "form" | "detail" | "report";

export interface EnterprisePageSpec {
  key: string;
  path: string;
  section: string;
  title: string;
  description: string;
  action: string;
  kind: EnterprisePageKind;
  metrics?: Array<[string, string, string]>;
  panelTitle?: string;
  panelAction?: string;
  panelActionHref?: string;
  leftTitle?: string;
  rightTitle?: string;
  columns?: string[];
  rows?: ReferenceRow[];
  fields?: Array<[string, string]>;
  facts?: Array<[string, string]>;
  stages?: string[];
  bars?: Array<[string, string, number]>;
  activities?: Array<[string, string, string]>;
  chart?: { labels: string[]; values: number[]; display?: Array<string | number> };
  bottom?: Array<[string, string, string]>;
  primaryProduct?: ReferenceProductVisual;
  leftProducts?: ReferenceProductVisual[];
  rightProducts?: ReferenceProductVisual[];
  profile?: ReferenceProfileVisual;
  notice?: string;
  scope?: string;
}

const tones: ReferenceMetric["tone"][] = ["blue", "mint", "violet", "orange"];

const defaultMetrics: Array<[string, string, string]> = [
  ["Open records", "24", "Current operating period"],
  ["Approved", "18", "Validated and posted"],
  ["Value", "৳ 1.20M", "Selected scope"],
  ["Exceptions", "3", "Owner action required"],
];

const defaultFields: Array<[string, string]> = [
  ["Reference number", "AUTO-2026-0142"], ["Effective date", "08 Oct 2026"],
  ["Company", "Delta Polymer Industries"], ["Business unit", "Gazipur Plant"],
  ["Owner", "Masud Rahman"], ["Currency", "BDT"],
  ["Description", "October operating transaction"], ["Status", "Draft"],
];

const defaultFacts: Array<[string, string]> = [
  ["Record ID", "REC-2026-0142"], ["Posting date", "08 Oct 2026"], ["Company", "Delta Polymer Industries"],
  ["Owner", "Masud Rahman"], ["Control status", "Validated"], ["Last update", "08 Oct · 10:30"],
];

const defaultRows: ReferenceRow[] = [
  { cells: ["REC-2026-0142", "October operating record", "Masud Rahman", "08 Oct", "৳ 1,250,000", "Approved"] },
  { cells: ["REC-2026-0138", "Plant services and utilities", "Farhana Akter", "07 Oct", "৳ 860,000", "Posted"] },
  { cells: ["REC-2026-0131", "Supplier and customer settlement", "N. Rahman", "06 Oct", "৳ 625,000", "Review"] },
  { cells: ["REC-2026-0127", "Monthly allocation entry", "S. Ahmed", "05 Oct", "৳ 415,000", "Approved"] },
  { cells: ["REC-2026-0119", "Period control adjustment", "R. Chowdhury", "03 Oct", "৳ 280,000", "Draft"] },
];

export function makeEnterprisePage(module: string, spec: EnterprisePageSpec): ReferencePageConfig {
  const metricSource = spec.metrics ?? defaultMetrics;
  const metrics: ReferenceMetric[] = metricSource.map(([label, value, note], index) => ({ label, value, note, tone: tones[index % tones.length] }));
  const shared: ReferencePageConfig = {
    module,
    section: spec.section,
    title: spec.title,
    description: spec.description,
    action: spec.action,
    scope: spec.scope ?? "All Companies",
    metrics,
    panelTitle: spec.panelTitle ?? `${spec.title} workspace`,
    panelAction: spec.panelAction,
    panelActionHref: spec.panelActionHref,
    notice: spec.notice ?? "All records remain linked to their source document, owner, approval trail and reporting period.",
    leftTitle: spec.leftTitle ?? (spec.kind === "report" || spec.kind === "dashboard" ? "Performance trend" : "Control position"),
    rightTitle: spec.rightTitle ?? (spec.kind === "form" ? "Readiness and approval" : "Activity and exceptions"),
    activities: spec.activities ?? [["Latest update", "Owner and timestamp recorded", "Today"], ["Approval checkpoint", "Assigned reviewer notified", "Open"], ["Supporting records", "Source documents are linked", "Ready"]],
    bottom: spec.bottom,
    primaryProduct: spec.primaryProduct,
    leftProducts: spec.leftProducts,
    rightProducts: spec.rightProducts,
    profile: spec.profile,
  };

  if (spec.kind === "list") {
    return {
      ...shared,
      panelTitle: spec.panelTitle ?? `${spec.title} register`,
      placeholder: `Search ${spec.title.toLowerCase()}...`,
      filters: ["October 2026", "All status"],
      columns: spec.columns ?? ["REFERENCE", "DESCRIPTION", "OWNER", "DATE", "AMOUNT", "STATUS"],
      rows: spec.rows ?? defaultRows,
      bars: spec.bars ?? [["Approved", "18", 92], ["Posted", "12", 68], ["In review", "6", 42], ["Draft", "3", 24]],
    };
  }

  if (spec.kind === "form") {
    return {
      ...shared,
      panelTitle: spec.panelTitle ?? `${spec.title} information`,
      stages: spec.stages ?? ["Draft", "Validate", "Approve", "Post"],
      fields: spec.fields ?? defaultFields,
      bars: spec.bars ?? [["Required fields", "8 / 8", 100], ["Control checks", "5 / 6", 84], ["Attachments", "2", 45], ["Approval", "Pending", 28]],
    };
  }

  if (spec.kind === "detail") {
    return {
      ...shared,
      panelTitle: spec.panelTitle ?? `${spec.title} · verified record`,
      facts: spec.facts ?? defaultFacts,
      bars: spec.bars ?? [["Document match", "100%", 100], ["Approval", "Complete", 92], ["Allocation", "84%", 84], ["Outstanding", "16%", 16]],
    };
  }

  return {
    ...shared,
    facts: spec.facts ?? [["Current period", "October 2026"], ["Company scope", "All companies"], ["Last refresh", "08 Oct · 10:30"], ["Data quality", "99.8%"], ["Open actions", "12"], ["Reporting status", "Current"]],
    chart: spec.chart ?? { labels: ["APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT"], values: [48, 58, 63, 71, 67, 82, 76], display: [48, 58, 63, 71, 67, 82, 76] },
    bars: spec.bars,
  };
}
