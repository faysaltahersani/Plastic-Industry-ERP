import type { ReactNode } from "react";

export type ReferenceSection = "crm" | "sales" | "exports" | "costing" | "maintenance" | "logistics";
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
}
