import type { IconName } from "@/components/icons";

export type ScrapScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18;
export type ScrapTone = "blue" | "mint" | "violet" | "orange";

export interface ScrapMetric {
  label: string;
  value: string;
  note: string;
  tone: ScrapTone;
}

export interface ScrapHeader {
  title: string;
  section: string;
  description: string;
  action: string;
  icon?: IconName;
  href?: string;
}

export const scrapHeaders: Record<ScrapScreen, ScrapHeader> = {
  1: { title: "Recycling dashboard", section: "OVERVIEW", description: "Track plastic scrap generation, recovery, sale and regrind reuse across plants.", action: "Open scrap ledger", href: "/scrap-recycling/scrap", icon: "plus" },
  2: { title: "Scrap list", section: "SCRAP REGISTER", description: "Review categorized scrap lots with source, weight, disposition and warehouse bin.", action: "Add scrap entry", href: "/scrap-recycling/scrap/new" },
  3: { title: "Scrap entry", section: "CAPTURE", description: "Record production scrap with its source order, material identity and measured weight.", action: "Post scrap entry" },
  4: { title: "Scrap details", section: "SCRAP REGISTER", description: "Inspect the complete history and disposition of a production scrap lot.", action: "Assign recycling batch" },
  5: { title: "Scrap category", section: "CLASSIFICATION", description: "Define polymer, color, contamination limits and approved disposition per scrap class.", action: "Add category" },
  6: { title: "Scrap warehouse", section: "STORAGE", description: "Monitor segregated scrap zones, bin capacity, reservations and transfers.", action: "Create transfer", href: "/scrap-recycling/transfers/ST-2026-0064" },
  7: { title: "Scrap transfer", section: "MOVEMENTS", description: "Move segregated scrap between plants or to the recycling line with weight reconciliation.", action: "Approve transfer" },
  8: { title: "Scrap sale", section: "SALES", description: "Track approved third-party scrap sales, buyer orders and pickup readiness.", action: "Create scrap sale" },
  9: { title: "Scrap sale details", section: "SALES", description: "Review buyer terms, reserved lots, dispatch documents and sale value.", action: "Create gate pass" },
  10: { title: "Recycled material", section: "MATERIAL MASTER", description: "Manage quality-controlled regrind and pellet grades for approved industrial products.", action: "Add recycled grade" },
  11: { title: "Recycling batch", section: "BATCH REGISTER", description: "Track each recycling run from consumed scrap lots to recovered material and loss.", action: "Create recycling batch" },
  12: { title: "Recycling production", section: "OPERATIONS", description: "Monitor washing, extrusion and pelletizing by line, shift and batch.", action: "Close recycling run" },
  13: { title: "Recycled stock", section: "INVENTORY", description: "Review available recycled resin by grade, batch, warehouse bin and QC state.", action: "Receive recycled stock" },
  14: { title: "Scrap reuse", section: "REUSE PLANNING", description: "Allocate QC-released recycled resin to approved BOMs within grade and blend limits.", action: "Reserve regrind" },
  15: { title: "Scrap costing", section: "COSTING", description: "Calculate recovered material cost from scrap value, conversion expenses and output yield.", action: "Export cost sheet", icon: "download" },
  16: { title: "Scrap loss analysis", section: "ANALYTICS", description: "Identify where scrap is created and separate avoidable loss from recoverable material.", action: "Export loss report", icon: "download" },
  17: { title: "Recycling efficiency", section: "ANALYTICS", description: "Compare recovered output, quality loss, runtime and line performance.", action: "Export efficiency", icon: "download" },
  18: { title: "Recycling reports", section: "REPORTS", description: "Open management reports for scrap origin, material movement, sale, costing and recovery.", action: "Export report pack", icon: "download" },
};

const metric = (label: string, value: string, note: string, tone: ScrapTone): ScrapMetric => ({ label, value, note, tone });
const set = (a: ScrapMetric, b: ScrapMetric, c: ScrapMetric, d: ScrapMetric) => [a, b, c, d];

export const scrapMetrics: Record<ScrapScreen, ScrapMetric[]> = {
  1: set(metric("Scrap generated", "18.6 t", "October to date", "blue"), metric("Recycling input", "13.0 t", "Segregated material", "mint"), metric("Recycled output", "12.4 t", "95.4% recovery", "violet"), metric("Scrap sold", "3.1 t", "Mixed-color PET", "orange")),
  2: set(metric("Open scrap lots", "74", "Across three plants", "blue"), metric("Sorted for recycle", "38", "Ready for processing", "mint"), metric("For sale", "12", "Buyer allocation", "orange"), metric("QC hold", "6", "Awaiting classification", "violet")),
  3: set(metric("Entry ID", "SC-2026-0148", "New scrap lot", "blue"), metric("Source line", "BM-04", "PET blow-molding", "mint"), metric("Measured weight", "1,240 kg", "Calibrated scale", "violet"), metric("Route", "Recycling", "PET clear grade", "orange")),
  4: set(metric("Lot", "SC-2026-0148", "PET clear", "blue"), metric("Net weight", "1,240 kg", "27 containers", "mint"), metric("Contamination", "0.4%", "Within sort limit", "violet"), metric("Current status", "Sorted", "Ready for recycle", "orange")),
  5: set(metric("Active categories", "16", "Polymer × color", "blue"), metric("Recycle eligible", "10", "Controlled streams", "mint"), metric("Sale only", "4", "Mixed grades", "orange"), metric("Quarantine", "2", "Unsafe or unknown", "violet")),
  6: set(metric("Scrap stock", "7.8 t", "All open lots", "blue"), metric("Gazipur zone", "5.9 t", "SC-GZ warehouse", "mint"), metric("Narayanganj", "1.9 t", "SC-NY warehouse", "violet"), metric("Bins near limit", "2", "Move or process", "orange")),
  7: set(metric("Transfer", "ST-2026-0064", "Draft movement", "blue"), metric("Material", "PET clear", "SC-2026-0148", "mint"), metric("Planned weight", "1,240 kg", "27 containers", "violet"), metric("Destination", "RC-01", "Gazipur recycling", "orange")),
  8: set(metric("Sale orders", "12", "Open this month", "blue"), metric("Allocated weight", "3.1 t", "Mixed PET lot", "mint"), metric("Order value", "৳ 139,500", "Before tax", "violet"), metric("Pickup due", "09 Oct", "GreenCycle Traders", "orange")),
  9: set(metric("Sale", "SS-2026-0029", "GreenCycle Traders", "blue"), metric("Reserved scrap", "3,100 kg", "Mixed PET flakes", "mint"), metric("Agreed rate", "৳ 45/kg", "Ex-warehouse", "violet"), metric("Sale value", "৳ 139,500", "Before tax", "orange")),
  10: set(metric("Recycled grades", "14", "Approved specifications", "blue"), metric("Released stock", "8.4 t", "Available for planning", "mint"), metric("QC hold", "1.3 t", "HDPE blue", "orange"), metric("Reuse applications", "9", "BOM-approved", "violet")),
  11: set(metric("Open batches", "6", "Two awaiting QC", "blue"), metric("PET batch", "RB-2026-0052", "Clear material", "mint"), metric("Batch input", "5,000 kg", "Four source lots", "violet"), metric("Expected yield", "95.2%", "4,760 kg output", "orange")),
  12: set(metric("Line", "RC-01", "PET recycling", "blue"), metric("Feed today", "5,000 kg", "Four source lots", "mint"), metric("Pellet output", "4,760 kg", "QC sample taken", "violet"), metric("Recovery", "95.2%", "Target ≥ 94%", "orange")),
  13: set(metric("Released recycled stock", "8.4 t", "Available for BOM", "blue"), metric("On hold", "1.3 t", "HDPE retest", "orange"), metric("Recycled batches", "14", "Current month", "mint"), metric("Near reorder", "2 grades", "Review feed plan", "violet")),
  14: set(metric("Reuse orders", "9", "Approved products", "blue"), metric("PP crate blend", "15%", "Maximum allowed", "mint"), metric("Regrind reserved", "1,280 kg", "Crate run", "violet"), metric("Blocked grade", "1", "HDPE QC hold", "orange")),
  15: set(metric("Batch cost", "৳ 267,000", "RB-2026-0052", "blue"), metric("Recovered output", "4,760 kg", "QC released", "mint"), metric("Unit cost", "৳ 56.09/kg", "Weighted batch cost", "violet"), metric("Recovery yield", "95.2%", "240 kg process loss", "orange")),
  16: set(metric("Scrap generated", "18.6 t", "October to date", "blue"), metric("Scrap rate", "2.27%", "Against 820 t output", "orange"), metric("Recoverable", "16.1 t", "Recycle plus sale", "mint"), metric("Loss focus", "PET line", "8.4 t generated", "violet")),
  17: set(metric("Recovery yield", "95.4%", "13.0 t input", "blue"), metric("Recovered", "12.4 t", "QC-released", "mint"), metric("Process loss", "0.6 t", "Shred, wash, filter", "orange"), metric("Line availability", "91%", "Current week", "violet")),
  18: set(metric("Saved reports", "18", "Role-based views", "blue"), metric("Updated today", "6", "Daily refresh", "mint"), metric("Scheduled exports", "4", "Weekly and monthly", "violet"), metric("Exceptions", "2", "QC and bin limit", "orange")),
};
