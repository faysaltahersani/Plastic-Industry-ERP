import type { ReactNode } from "react";

export type ReferenceSection = "crm" | "sales" | "exports" | "costing" | "maintenance" | "logistics" | "finance" | "hr" | "documents" | "approvals" | "bi" | "reports";
export type ReferenceTone = "blue" | "mint" | "violet" | "orange";

export interface ReferenceMetric {
  label: string;
  value: string;
  note: string;
  tone: ReferenceTone;
}

export interface ReferenceRecord {
  title: string;
  note?: string;
  badge?: string;
  image?: boolean;
}

export interface ReferenceProductVisual {
  name: string;
  src?: string;
  note?: string;
  value?: string;
  heading?: string;
  fields?: Array<[string, string]>;
}

export interface ReferenceHeroVisual {
  src: string;
  alt: string;
  eyebrow?: string;
  title: string;
  note?: string;
  tags?: string[];
}

export interface ReferenceMediaVisual {
  src: string;
  alt: string;
  caption?: string;
}

export interface ReferenceProfileVisual {
  initials: string;
  name: string;
  note?: string;
  tags?: string[];
}

export interface ReferenceRow {
  cells: Array<string | ReferenceRecord | ReactNode>;
  href?: string;
}

export interface ReferencePageConfig {
  module: string;
  section: string;
  title: string;
  description: string;
  action: string;
  actionHref?: string;
  scope?: string;
  metrics: ReferenceMetric[];
  panelTitle: string;
  panelAction?: string;
  panelActionHref?: string;
  placeholder?: string;
  filters?: string[];
  columns?: string[];
  rows?: ReferenceRow[];
  tableClassName?: string;
  fields?: Array<[string, string]>;
  stages?: string[];
  facts?: Array<[string, string]>;
  notice?: string;
  leftTitle?: string;
  bars?: Array<[string, string, number]>;
  rightTitle?: string;
  activities?: Array<[string, string, string]>;
  chart?: { labels: string[]; values: number[]; display?: Array<string | number> };
  bottom?: Array<[string, string, string]>;
  primaryProduct?: ReferenceProductVisual;
  leftProducts?: ReferenceProductVisual[];
  rightProducts?: ReferenceProductVisual[];
  profile?: ReferenceProfileVisual;
  hero?: ReferenceHeroVisual;
  leftImage?: ReferenceMediaVisual;
}
