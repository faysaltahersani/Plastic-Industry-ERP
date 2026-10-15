import type { IconName } from "@/components/icons";

export type MoldScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
export type MoldTone = "blue" | "mint" | "violet" | "orange";
export type MoldMetric = { label: string; value: string; note: string; icon: IconName; tone: MoldTone };
export type MoldRecord = {
  code: string;
  name: string;
  type: string;
  product: string;
  cavities: number;
  machine: string;
  shots: string;
  life: number;
  cycle: string;
  output: string;
  status: string;
  image: string;
};

export const moldHeaders: Record<MoldScreen, { breadcrumb: string; title: string; description: string; action?: string; href?: string; icon?: IconName; secondary?: boolean }> = {
  1: { breadcrumb: "Mold management / Overview", title: "Mold dashboard", description: "Monitor mold readiness, allocation, life and service activity across production.", action: "View all molds", href: "/molds/list", icon: "arrow-right" },
  2: { breadcrumb: "Mold management / Mold master", title: "Mold list", description: "Manage production molds, compatibility, service condition and remaining life.", action: "Add mold", href: "/molds/new" },
  3: { breadcrumb: "Mold management / Mold master", title: "Add mold", description: "Register a tooling asset and define its production and lifecycle settings.", action: "Save mold", icon: "check" },
  4: { breadcrumb: "Mold management / Mold master", title: "Mold details", description: "Review asset profile, current assignment, cavity condition and service history.", action: "Edit mold", icon: "document" },
  5: { breadcrumb: "Mold management / Classification", title: "Mold type", description: "Organize tooling by molding process, product family and operating standard.", action: "Add mold type" },
  6: { breadcrumb: "Mold management / Cavities", title: "Cavity management", description: "Track cavity balance, quality condition and inspection actions for each tool.", action: "Record inspection" },
  7: { breadcrumb: "Mold management / Allocation", title: "Mold allocation", description: "Pair approved molds with compatible machines and production orders.", action: "Create allocation" },
  8: { breadcrumb: "Mold management / Usage", title: "Mold usage", description: "Monitor shots, runtime and production output recorded against each mold.", action: "Export usage", icon: "download", secondary: true },
  9: { breadcrumb: "Mold management / Lifecycle", title: "Mold life tracking", description: "Forecast remaining shots and plan refurbishment or replacement before risk.", action: "Update life threshold" },
  10: { breadcrumb: "Mold management / Maintenance", title: "Mold maintenance", description: "Manage preventive tooling service, due work and maintenance compliance.", action: "Create work order" },
  11: { breadcrumb: "Mold management / Repair", title: "Mold repair", description: "Track repair cases, parts, cost and readiness to return tooling to production.", action: "Log repair" },
  12: { breadcrumb: "Mold management / Cost", title: "Mold cost", description: "Understand tooling capital, maintenance spend and allocated cost per unit.", action: "Export cost report", icon: "download", secondary: true },
  13: { breadcrumb: "Mold management / History", title: "Mold history", description: "Review the complete lifecycle of an asset, from commissioning to service events.", action: "Export history", icon: "download", secondary: true },
  14: { breadcrumb: "Mold management / Performance", title: "Mold performance", description: "Compare output, cycle time, quality and cavity balance across active molds.", action: "Export performance", icon: "download", secondary: true },
  15: { breadcrumb: "Mold management / Analytics", title: "Mold analytics", description: "Analyze fleet utilization, service drivers and replacement exposure.", action: "Export analytics", icon: "download", secondary: true },
};

export const molds: MoldRecord[] = [
  { code: "PET-500-04", name: "PET Bottle 500ml Mold", type: "Stretch blow", product: "PET Beverage Bottle 500ml", cavities: 4, machine: "BM-04", shots: "1,285,400", life: 64.2, cycle: "12 sec", output: "1,200 pcs/h", status: "In production", image: "/molds/pet-bottle-mold.png" },
  { code: "HDPE-5L-02", name: "HDPE Jerry Can 5L Mold", type: "Extrusion blow", product: "HDPE Chemical Can 5L", cavities: 2, machine: "BM-02", shots: "824,600", life: 68.7, cycle: "18 sec", output: "400 pcs/h", status: "Available", image: "/molds/hdpe-jerry-can-mold.png" },
  { code: "PP-FC-075-08", name: "PP Food Container 750ml", type: "Injection", product: "PP Food Container 750ml", cavities: 8, machine: "IM-08", shots: "1,642,800", life: 82.1, cycle: "9 sec", output: "3,200 pcs/h", status: "Maintenance due", image: "/molds/pp-food-container-mold.png" },
  { code: "PP-CRATE-04", name: "Industrial Crate 60L Mold", type: "Injection", product: "HDPE Storage Crate 60L", cavities: 4, machine: "IM-11", shots: "934,200", life: 77.9, cycle: "36 sec", output: "400 pcs/h", status: "Under repair", image: "/molds/industrial-crate-mold.png" },
  { code: "PET-1000-02", name: "PET Bottle 1L Mold", type: "Stretch blow", product: "PET Beverage Bottle 1L", cavities: 2, machine: "Unassigned", shots: "0", life: 0, cycle: "16 sec", output: "450 pcs/h", status: "Draft", image: "/molds/pet-bottle-mold.png" },
];

export const getMold = (code?: string) => molds.find((mold) => mold.code.toLowerCase() === code?.toLowerCase()) ?? molds[0];
const metric = (label: string, value: string, note: string, icon: IconName, tone: MoldTone): MoldMetric => ({ label, value, note, icon, tone });

export const moldMetrics: Record<string, MoldMetric[]> = {
  dashboard: [metric("Registered molds", "48", "Across 2 plants", "gear", "blue"), metric("In production", "39", "81.3% allocated", "check", "mint"), metric("Maintenance due", "5", "Next 14 days", "shield", "violet"), metric("Average utilization", "82.4%", "Current month", "app-grid", "orange")],
  list: [metric("Total molds", "48", "Registered assets", "gear", "blue"), metric("Available", "39", "Ready or running", "check", "mint"), metric("Under repair", "3", "Service in progress", "shield", "violet"), metric("Critical life", "2", "Replacement priority", "clock", "orange")],
  form: [metric("Draft asset", "PET-1000-02", "Next mold code", "document", "blue"), metric("Target cavities", "2", "Stretch blow mold", "app-grid", "mint"), metric("Expected life", "2.0M", "Rated shots", "clock", "violet"), metric("Required checks", "3", "Before release", "shield", "orange")],
  cavities: [metric("Active cavities", "15", "Across selected tools", "app-grid", "blue"), metric("PET cavity health", "4 / 4", "All available", "check", "mint"), metric("Defect watch", "1", "Cavity C3", "shield", "violet"), metric("Balance variance", "1.8%", "Within target", "gear", "orange")],
  allocation: [metric("Allocated", "39", "Active molds", "check", "blue"), metric("Unassigned", "6", "Available pool", "app-grid", "mint"), metric("Conflicts", "0", "All checks passed", "shield", "violet"), metric("Planned changeovers", "4", "Next 7 days", "clock", "orange")],
  usage: [metric("Shots today", "46,400", "Across active molds", "app-grid", "blue"), metric("Runtime", "138 h", "Today", "clock", "mint"), metric("Units produced", "218,000", "Recorded output", "check", "violet"), metric("Highest load", "PET-500-04", "15,600 shots", "gear", "orange")],
  life: [metric("Fleet life used", "64.2%", "Weighted average", "app-grid", "blue"), metric("Remaining", "715,400", "PET-500-04 shots", "clock", "mint"), metric("Projected limit", "Mar 2027", "At current rate", "calendar", "violet"), metric("At-risk molds", "2", "Review required", "shield", "orange")],
  maintenance: [metric("Open work orders", "9", "Across mold room", "document", "blue"), metric("Preventive due", "5", "Next 14 days", "clock", "mint"), metric("Completed", "24", "This month", "check", "violet"), metric("Compliance", "96%", "On-time service", "shield", "orange")],
  repair: [metric("Open repairs", "3", "Active cases", "shield", "blue"), metric("Closed", "12", "This month", "check", "mint"), metric("Repair cost", "৳182k", "October", "document", "violet"), metric("Ready to release", "1", "Awaiting QC", "gear", "orange")],
  cost: [metric("Fleet capital", "৳48.6M", "Registered tooling", "app-grid", "blue"), metric("October spend", "৳182k", "Maintenance + repair", "document", "mint"), metric("PET unit cost", "৳0.39", "Tooling allocation", "gear", "violet"), metric("Fleet life used", "64.2%", "Weighted average", "clock", "orange")],
  history: [metric("Asset age", "3.6 years", "PET-500-04", "calendar", "blue"), metric("Lifetime shots", "1.285M", "Production cycles", "app-grid", "mint"), metric("Service events", "42", "Recorded history", "document", "violet"), metric("Machine moves", "3", "Assignment changes", "gear", "orange")],
  performance: [metric("Output rate", "1,200", "Pieces per hour", "app-grid", "blue"), metric("Cycle time", "12 sec", "Current standard", "clock", "mint"), metric("Quality", "98.0%", "Accepted output", "check", "violet"), metric("Cavity balance", "98.2%", "Across four cavities", "gear", "orange")],
  analytics: [metric("Utilization", "82.4%", "Fleet average", "app-grid", "blue"), metric("Availability", "97.9%", "Active tooling", "check", "mint"), metric("Service spend", "৳182k", "October", "document", "violet"), metric("Replacement risk", "2", "Molds at threshold", "shield", "orange")],
};
