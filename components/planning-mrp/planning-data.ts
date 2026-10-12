import type { IconName } from "@/components/icons";

export type PlanningScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25;
export type PlanningTone = "blue" | "mint" | "violet" | "orange";
export type PlanningMetric = { label: string; value: string; note: string; icon: IconName; tone: PlanningTone };
export type PlanningHeader = { breadcrumb: string; title: string; description: string; action: string; href?: string; icon?: IconName; secondary?: boolean };

export const planningHeaders: Record<PlanningScreen, PlanningHeader> = {
  1: { breadcrumb: "Production planning & MRP / Overview", title: "Planning dashboard", description: "Connect demand forecasts, material availability and production capacity.", action: "Run MRP", href: "/planning/mrp/run" },
  2: { breadcrumb: "Production planning & MRP / Demand", title: "Demand forecast", description: "Project sales and replenishment demand for the next planning cycle.", action: "Create forecast" },
  3: { breadcrumb: "Production planning & MRP / Demand", title: "Sales demand", description: "Translate confirmed customer orders into factory requirements.", action: "Import sales orders" },
  4: { breadcrumb: "Production planning & MRP / Requirement", title: "Production requirement", description: "Net demand after finished-goods stock and safety allowance.", action: "Generate work orders", href: "/planning/recommendations/production" },
  5: { breadcrumb: "Production planning & MRP / MRP", title: "MRP dashboard", description: "See exploded BOM demand, time-phased shortages and supply actions.", action: "Start MRP run", href: "/planning/mrp/run" },
  6: { breadcrumb: "Production planning & MRP / MRP", title: "MRP run", description: "Configure planning scope, supply assumptions and exception handling.", action: "Run calculation", icon: "check" },
  7: { breadcrumb: "Production planning & MRP / Materials", title: "Material requirement", description: "Explode product BOMs into gross and net material needs.", action: "Export BOM explosion", icon: "download" },
  8: { breadcrumb: "Production planning & MRP / Exceptions", title: "Material shortage", description: "Prioritize shortages that can stop committed factory runs.", action: "Create purchase requests", href: "/planning/recommendations/purchase" },
  9: { breadcrumb: "Production planning & MRP / Purchase", title: "Purchase recommendation", description: "Convert MRP gaps into practical supplier purchase quantities.", action: "Create purchase requisitions", href: "/procurement/requisitions/new" },
  10: { breadcrumb: "Production planning & MRP / Production", title: "Production recommendation", description: "Release feasible finished-goods orders from approved demand.", action: "Create draft orders", href: "/production/orders/new" },
  11: { breadcrumb: "Production planning & MRP / Capacity", title: "Capacity planning", description: "Balance recommended production hours against line availability.", action: "Rebalance capacity" },
  12: { breadcrumb: "Production planning & MRP / Machines", title: "Machine capacity", description: "Inspect planned hours, maintenance and machine loading.", action: "Open machine calendar", href: "/planning/calendar" },
  13: { breadcrumb: "Production planning & MRP / Workforce", title: "Workforce capacity", description: "Match qualified operators and supervisors to recommended line hours.", action: "Assign shift crew", href: "/planning/shifts" },
  14: { breadcrumb: "Production planning & MRP / Calendar", title: "Production calendar", description: "Plan material arrivals, machine runs, QC and approvals on a real month view.", action: "Add planning event" },
  15: { breadcrumb: "Production planning & MRP / Schedule", title: "Production schedule", description: "Sequence recommended orders across machines and daily slots.", action: "Publish schedule", icon: "check" },
  16: { breadcrumb: "Production planning & MRP / Shifts", title: "Shift planning", description: "Build a qualified labor roster for scheduled machine runs.", action: "Publish shift plan", icon: "check" },
  17: { breadcrumb: "Production planning & MRP / Allocation", title: "Machine allocation", description: "Assign proposed orders to compatible lines, molds and capacity.", action: "Confirm allocation", icon: "check" },
  18: { breadcrumb: "Production planning & MRP / Priority", title: "Production priority", description: "Rank planned orders by customer date, revenue and supply risk.", action: "Apply priority order" },
  19: { breadcrumb: "Production planning & MRP / Approval", title: "Planning approval", description: "Authorize material purchases, work orders and capacity commitments.", action: "Approve plan", icon: "check" },
  20: { breadcrumb: "Production planning & MRP / Scenarios", title: "Planning scenario", description: "Compare baseline demand with accelerated and conservative options.", action: "Save selected scenario" },
  21: { breadcrumb: "Production planning & MRP / Accuracy", title: "Forecast vs actual", description: "Compare prior-cycle forecasts with production and customer demand.", action: "Export accuracy report", icon: "download" },
  22: { breadcrumb: "Production planning & MRP / Materials", title: "Material planning", description: "Time-phase raw material balance against planned production and receipts.", action: "Create supply plan" },
  23: { breadcrumb: "Production planning & MRP / Utilization", title: "Capacity utilization", description: "Inspect line loading and remaining room for unplanned work.", action: "Open capacity report", href: "/planning/reports" },
  24: { breadcrumb: "Production planning & MRP / Variance", title: "Planning variance", description: "Explain changes between the previous approved plan and the current MRP run.", action: "Approve revisions", href: "/planning/approval" },
  25: { breadcrumb: "Production planning & MRP / Reports", title: "MRP reports", description: "Review planning exceptions, purchasing proposals and factory readiness.", action: "Export report pack", icon: "download", secondary: true },
};

const metric = (label: string, value: string, note: string, icon: IconName, tone: PlanningTone): PlanningMetric => ({ label, value, note, icon, tone });

export const planningMetrics: Record<string, PlanningMetric[]> = {
  overview: [metric("Forecast demand", "244,000", "Four product families", "app-grid", "blue"), metric("Planned output", "244,000", "Oct–Nov cycle", "check", "mint"), metric("Material shortages", "3", "PET, MB, cartons", "shield", "violet"), metric("Capacity use", "82.8%", "265 of 320 hours", "gear", "orange")],
  forecast: [metric("Total forecast", "244,000", "Units / rolls", "app-grid", "blue"), metric("Confirmed sales", "199,000", "Booked orders", "check", "mint"), metric("Forecast confidence", "89%", "Last 6 cycles", "shield", "violet"), metric("Planning horizon", "4 weeks", "20 Oct – 05 Nov", "calendar", "orange")],
  demand: [metric("Confirmed demand", "199,000", "Four products", "document", "blue"), metric("Open sales orders", "32", "Due this cycle", "app-grid", "mint"), metric("Urgent lines", "5", "Customer priority", "clock", "violet"), metric("Coverage", "81.6%", "Of 244k forecast", "check", "orange")],
  requirement: [metric("PET forecast", "150,000", "Customer + buffer", "app-grid", "blue"), metric("Finished stock", "20,000", "Available bottles", "check", "mint"), metric("Safety stock", "10,000", "Protected quantity", "shield", "violet"), metric("Net need", "140,000", "Lot rounded to 150k", "document", "orange")],
  mrp: [metric("Latest run", "MRP-014", "07 Oct · 09:20", "app-grid", "blue"), metric("Requirements", "17", "Across four products", "document", "mint"), metric("Shortages", "3", "Before 20 Oct", "shield", "violet"), metric("Recommendations", "7", "Purchase + production", "check", "orange")],
  materials: [metric("PET resin gross", "7,500 kg", "150k bottles", "app-grid", "blue"), metric("Free PET stock", "2,450 kg", "After reservations", "check", "mint"), metric("Net PET shortage", "5,050 kg", "Need by 19 Oct", "shield", "violet"), metric("BOM lines", "17", "Four products", "document", "orange")],
  shortages: [metric("Shortage items", "3", "Time-phased", "shield", "blue"), metric("PET resin gap", "5,050 kg", "Critical path", "app-grid", "mint"), metric("At-risk output", "150,000", "PET bottles", "clock", "violet"), metric("Earliest need", "19 Oct", "Buyer action", "document", "orange")],
  purchase: [metric("Recommended POs", "3", "Urgent + planned", "document", "blue"), metric("PET bridge buy", "6,000 kg", "By 19 Oct", "shield", "mint"), metric("Masterbatch", "50 kg", "By 19 Oct", "app-grid", "violet"), metric("Packaging", "2,500 pcs", "By 30 Oct", "check", "orange")],
  production: [metric("Proposed output", "244,000", "Four products", "app-grid", "blue"), metric("PET bottle run", "150,000", "Start 20 Oct", "document", "mint"), metric("Line hours", "265 h", "Across four lines", "gear", "violet"), metric("Plan status", "Review", "Awaiting approval", "clock", "orange")],
  capacity: [metric("Required hours", "265 h", "Four production lines", "clock", "blue"), metric("Available hours", "320 h", "Period capacity", "gear", "mint"), metric("Utilization", "82.8%", "Weighted total", "app-grid", "violet"), metric("Constraint", "IM-08", "100% booked", "shield", "orange")],
  machines: [metric("Production lines", "4", "Included in plan", "gear", "blue"), metric("Total available", "320 h", "Net of maintenance", "clock", "mint"), metric("Required", "265 h", "82.8% loaded", "app-grid", "violet"), metric("Overloaded", "0", "Two at 100%", "check", "orange")],
  workforce: [metric("Required labor", "980 h", "Operator-hours", "people", "blue"), metric("Available labor", "1,100 h", "Qualified roster", "check", "mint"), metric("Utilization", "89.1%", "Period loading", "app-grid", "violet"), metric("Skill gap", "1", "IM-08 setup tech", "shield", "orange")],
  schedule: [metric("Scheduled lines", "4", "BM-04, BM-02, IM-08, IM-11", "gear", "blue"), metric("Required hours", "265 h", "Four runs", "clock", "mint"), metric("On-time orders", "4 / 4", "Current proposal", "check", "violet"), metric("Full-load lines", "2", "IM-08 and IM-11", "shield", "orange")],
  shifts: [metric("Required hours", "980", "Operator-hours", "people", "blue"), metric("Available", "1,100", "Roster hours", "check", "mint"), metric("Shifts planned", "28", "Across four lines", "calendar", "violet"), metric("Open skill gap", "1", "IM-08 setup tech", "shield", "orange")],
  allocation: [metric("Orders allocated", "4 / 4", "Feasible routing", "check", "blue"), metric("Molds reserved", "4", "Period coverage", "gear", "mint"), metric("Available hours", "320 h", "After maintenance", "clock", "violet"), metric("Remaining slack", "55 h", "Across lines", "app-grid", "orange")],
  priority: [metric("Priority 1", "PET bottle", "Customer due 05 Nov", "shield", "blue"), metric("At-risk orders", "1", "Material bridge buy", "clock", "mint"), metric("Committed sales", "199,000", "Booked units", "document", "violet"), metric("On-time plan", "4 / 4", "If supply arrives", "check", "orange")],
  approval: [metric("Plan output", "244,000", "Four products", "app-grid", "blue"), metric("Purchase proposals", "3", "PET, MB, cartons", "document", "mint"), metric("Machine load", "82.8%", "265 of 320 h", "gear", "violet"), metric("Review status", "Pending", "Finance controller", "clock", "orange")],
  scenario: [metric("Baseline output", "244,000", "Approved forecast", "app-grid", "blue"), metric("Baseline hours", "265 h", "82.8% of capacity", "gear", "mint"), metric("PET bridge buy", "6,000 kg", "Base scenario", "document", "violet"), metric("Demand sensitivity", "± 10%", "Scenario range", "clock", "orange")],
  accuracy: [metric("Prior forecast", "226,000", "Sep cycle", "app-grid", "blue"), metric("Actual demand", "221,000", "-2.2% error", "check", "mint"), metric("Forecast accuracy", "97.8%", "Total units", "shield", "violet"), metric("New forecast", "244,000", "Oct–Nov cycle", "document", "orange")],
  materialPlan: [metric("PET free stock", "2,450 kg", "As of 07 Oct", "app-grid", "blue"), metric("Bridge purchase", "6,000 kg", "Due 19 Oct", "document", "mint"), metric("Import arrival", "25,000 kg", "ETA 22 Oct", "clock", "violet"), metric("Planned PET use", "7,500 kg", "150k bottles", "gear", "orange")],
  utilization: [metric("Overall use", "82.8%", "265 / 320 hours", "app-grid", "blue"), metric("BM-04 load", "78%", "35 h free", "gear", "mint"), metric("Full lines", "2", "IM-08 + IM-11", "shield", "violet"), metric("Labor use", "89.1%", "980 / 1,100 h", "people", "orange")],
  variance: [metric("Demand change", "+12,000", "Vs prior plan", "app-grid", "blue"), metric("PET material", "+600 kg", "Additional gross need", "document", "mint"), metric("Machine hours", "+13 h", "Capacity impact", "gear", "violet"), metric("Plan status", "Review", "Awaiting sign-off", "clock", "orange")],
  reports: [metric("Latest run", "MRP-014", "07 Oct 09:20", "app-grid", "blue"), metric("Report sections", "6", "Planning pack", "document", "mint"), metric("Open exceptions", "4", "3 materials + 1 skill", "shield", "violet"), metric("Plan feasibility", "Conditional", "Supply confirmation", "clock", "orange")],
};

export const planningProducts = [
  { name: "PET Water Bottle 500 ml", code: "FG-PET-500", bom: "BOM-BTL-500-v3.2", image: "/products/pet-bottle.png", quantity: "150,000 pcs", line: "BM-04", hours: "125 h" },
  { name: "HDPE Jerry Can 5 L", code: "FG-HDPE-5L", bom: "BOM-CAN-5L-v2.1", image: "/products/chemical-can.png", quantity: "24,000 pcs", line: "BM-02", hours: "40 h" },
  { name: "PP Food Container 750 ml", code: "FG-PP-750", bom: "BOM-FC-750-v1.8", image: "/products/food-container.png", quantity: "60,000 pcs", line: "IM-08", hours: "60 h" },
  { name: "Blue Industrial Crate", code: "FG-PP-CRATE", bom: "BOM-CRT-60-v1.6", image: "/products/storage-crate.png", quantity: "10,000 pcs", line: "IM-11", hours: "40 h" },
];

export function getPlanningProduct(code?: string) {
  return planningProducts.find((product) => product.code === code) ?? planningProducts[0];
}
