import type { IconName } from "@/components/icons";

export type ProductionScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35;
export type ProductionTone = "blue" | "mint" | "violet" | "orange";
export type ProductionMetric = { label: string; value: string; note: string; icon: IconName; tone: ProductionTone };
export type ProductionHeader = { breadcrumb: string; title: string; description: string; action?: string; href?: string; icon?: IconName; secondary?: boolean };
export type ProductionProduct = { name: string; code: string; bom: string; image: string };
export type ProductionOrder = { code: string; product: ProductionProduct; plant: string; line: string; quantity: string; completed: string; due: string; status: string; batch: string };

export const productionHeaders: Record<ProductionScreen, ProductionHeader> = {
  1: { breadcrumb: "Production management / Overview", title: "Production dashboard", description: "Live output, active orders, shift performance and factory exceptions.", action: "Create production order", href: "/production/orders/new" },
  2: { breadcrumb: "Production management / Orders", title: "Production order list", description: "Manage work orders by product, plant and due date.", action: "Create production order", href: "/production/orders/new" },
  3: { breadcrumb: "Production management / Orders", title: "Create production order", description: "Release an approved PET bottle work order to the factory.", action: "Save production order", icon: "check" },
  4: { breadcrumb: "Production management / Orders", title: "Production order details", description: "Track one work order from release through accepted finished goods.", action: "Download traveler", icon: "download", secondary: true },
  5: { breadcrumb: "Production management / Approval", title: "Production approval", description: "Authorize order release after BOM, capacity and material checks.", action: "Approve order", icon: "check" },
  6: { breadcrumb: "Production management / Schedule", title: "Production schedule", description: "Assign orders to lines and shifts across the next seven days.", action: "Add schedule slot", href: "/production/calendar" },
  7: { breadcrumb: "Production management / Calendar", title: "Production calendar", description: "Plan shop-floor runs, QC checks and maintenance across your production lines.", action: "Create schedule event" },
  8: { breadcrumb: "Production management / Materials", title: "Material requirement", description: "Compare BOM demand against available stock for production orders.", action: "Issue materials", href: "/production/materials/issues/new" },
  9: { breadcrumb: "Production management / Materials", title: "Material issue", description: "Issue reserved inputs from raw material warehouse to the shop floor.", action: "Post material issue", icon: "check" },
  10: { breadcrumb: "Production management / Materials", title: "Material issue details", description: "Audit issued quantity, source lots and production consumption.", action: "Download issue slip", icon: "download", secondary: true },
  11: { breadcrumb: "Production management / Materials", title: "Material return", description: "Return unused inputs from the line store to raw material stock.", action: "Post material return", icon: "check" },
  12: { breadcrumb: "Production management / Batches", title: "Production batch", description: "Track batch output, source lots and shop-floor traceability.", action: "Create batch", href: "/production/entries/new" },
  13: { breadcrumb: "Production management / Batches", title: "Batch details", description: "Review batch genealogy, machine settings and accepted output.", action: "Download batch record", icon: "download", secondary: true },
  14: { breadcrumb: "Production management / Entry", title: "Production entry", description: "Capture hourly output, rejects, downtime and line operator.", action: "Post production entry", icon: "check" },
  15: { breadcrumb: "Production management / Progress", title: "Production progress", description: "Monitor target attainment by order, line and shift.", action: "Update progress", href: "/production/entries/new" },
  16: { breadcrumb: "Production management / WIP", title: "WIP dashboard", description: "See in-process quantity, aging and bottlenecks by production stage.", action: "View WIP report", href: "/production/reports/efficiency" },
  17: { breadcrumb: "Production management / WIP", title: "WIP details", description: "Trace one in-process lot from preform through QC and packing.", action: "Release to next stage", icon: "check" },
  18: { breadcrumb: "Production management / Finished goods", title: "Finished goods production", description: "Record accepted output and post traceable lots into warehouse stock.", action: "Post finished goods", icon: "check" },
  19: { breadcrumb: "Production management / By-products", title: "By-product production", description: "Capture recoverable trim and secondary materials from the line.", action: "Record by-product" },
  20: { breadcrumb: "Production management / Scrap", title: "Scrap entry", description: "Record unrecoverable production loss by reason, stage and lot.", action: "Post scrap entry", icon: "check" },
  21: { breadcrumb: "Production management / Rework", title: "Rework entry", description: "Control eligible rejected bottles through a separate recovery route.", action: "Start rework batch" },
  22: { breadcrumb: "Production management / QC", title: "Production QC", description: "Monitor in-process checks, specification limits and quality release.", action: "Record QC result" },
  23: { breadcrumb: "Production management / QC", title: "Production rejection", description: "Analyze rejected output by defect, machine cavity and shift.", action: "Open corrective action", href: "/production/rework" },
  24: { breadcrumb: "Production management / Adjustment", title: "Production adjustment", description: "Correct a posted shop-floor entry with approval and audit trail.", action: "Submit adjustment", icon: "check" },
  25: { breadcrumb: "Production management / Costing", title: "Production cost", description: "Review actual manufacturing cost against accepted PET bottle output.", action: "Export cost sheet", icon: "download", secondary: true },
  26: { breadcrumb: "Production management / Costing", title: "Labor cost", description: "Measure shift staffing, worked hours and direct labor cost.", action: "Add labor entry" },
  27: { breadcrumb: "Production management / Costing", title: "Machine cost", description: "Allocate BM-04 runtime, energy and maintenance expense to the order.", action: "Review machine log", href: "/production/reports/efficiency" },
  28: { breadcrumb: "Production management / Costing", title: "Overhead allocation", description: "Distribute factory overhead using produced units and order cost drivers.", action: "Post allocation", icon: "check" },
  29: { breadcrumb: "Production management / Efficiency", title: "Production efficiency", description: "Analyze availability, performance and quality for BM-04.", action: "Download OEE report", icon: "download", secondary: true },
  30: { breadcrumb: "Production management / Variance", title: "Production variance", description: "Compare planned and actual output, material use and cost.", action: "Export variance report", icon: "download" },
  31: { breadcrumb: "Production management / History", title: "Production history", description: "Review completed and running orders with traceable output records.", action: "Export history", icon: "download", secondary: true },
  32: { breadcrumb: "Production management / Closing", title: "Production closing", description: "Reconcile finished goods, scrap, WIP and costs before closing an order.", action: "Close production order", icon: "check" },
  33: { breadcrumb: "Production management / Reports", title: "Daily production report", description: "Compare output, yield, downtime and line results for 07 Oct 2026.", action: "Download report", icon: "download", secondary: true },
  34: { breadcrumb: "Production management / Reports", title: "Shift production report", description: "Inspect 07 Oct 2026 shift-by-shift output and operator handover.", action: "Download shift report", icon: "download" },
  35: { breadcrumb: "Production management / Analytics", title: "Production analytics", description: "Explore output, yield, cost and capacity across plastic product lines.", action: "Export analytics", icon: "download", secondary: true },
};

const metric = (label: string, value: string, note: string, icon: IconName, tone: ProductionTone): ProductionMetric => ({ label, value, note, icon, tone });

export const productionMetrics: Record<string, ProductionMetric[]> = {
  dashboard: [metric("Active orders", "18", "Across 3 plants", "app-grid", "blue"), metric("Today output", "42,600", "Finished pieces", "check", "mint"), metric("Average yield", "98.0%", "Accepted output", "shield", "violet"), metric("Machines running", "23 / 26", "3 maintenance holds", "gear", "orange")],
  orders: [metric("Open orders", "18", "Across factories", "document", "blue"), metric("In production", "11", "On shop floor", "gear", "mint"), metric("Awaiting approval", "4", "Manager queue", "clock", "violet"), metric("Completed today", "3", "Ready for FG", "check", "orange")],
  approval: [metric("Pending orders", "4", "Manager action", "clock", "blue"), metric("Order quantity", "120,000", "PET bottles", "app-grid", "mint"), metric("Material cover", "141%", "PET resin available", "check", "violet"), metric("Line capacity", "Available", "BM-04 reserved", "gear", "orange")],
  schedule: [metric("Scheduled hours", "492 h", "All lines", "clock", "blue"), metric("Line utilization", "86%", "This week", "gear", "mint"), metric("Orders planned", "18", "3 factories", "document", "violet"), metric("Capacity conflicts", "2", "Need reschedule", "shield", "orange")],
  materials: [metric("PET resin needed", "6,000 kg", "120,000 bottles", "app-grid", "blue"), metric("Available", "8,450 kg", "Gazipur RM store", "check", "mint"), metric("Reserved", "6,000 kg", "For this order", "document", "violet"), metric("Shortages", "0", "Order ready", "shield", "orange")],
  batches: [metric("Open batches", "27", "Across factories", "app-grid", "blue"), metric("Running", "16", "Live production", "gear", "mint"), metric("QC hold", "3", "Awaiting release", "clock", "violet"), metric("Closed today", "8", "Posted to stock", "check", "orange")],
  progress: [metric("Order progress", "70%", "84,000 / 120,000", "app-grid", "blue"), metric("Accepted output", "82,320", "98.0% yield", "check", "mint"), metric("Remaining", "36,000", "Planned pieces", "clock", "violet"), metric("Estimated finish", "10 Oct", "On schedule", "shield", "orange")],
  wip: [metric("Total WIP", "36,000", "PET bottles", "app-grid", "blue"), metric("Preform stage", "12,000", "Awaiting blow", "document", "mint"), metric("Blowing stage", "18,000", "BM-04 in process", "gear", "violet"), metric("QC / packing", "6,000", "Pending completion", "clock", "orange")],
  finished: [metric("Accepted today", "28,224", "PET bottles", "check", "blue"), metric("Order accepted", "82,320", "Running batch", "app-grid", "mint"), metric("FG lots", "3", "Released today", "document", "violet"), metric("QC pass rate", "98.0%", "Current order", "shield", "orange")],
  byproducts: [metric("Recoverable trim", "126 kg", "PP crate line today", "app-grid", "blue"), metric("Regrind made", "96 kg", "Approved for reuse", "check", "mint"), metric("Quarantine", "30 kg", "QC disposition", "clock", "violet"), metric("Recovery rate", "76.2%", "Trim to regrind", "shield", "orange")],
  scrap: [metric("Rejected pieces", "1,680", "Current order", "shield", "blue"), metric("Reject rate", "2.0%", "84,000 produced", "app-grid", "mint"), metric("Scrap weight", "84 kg", "50 g standard", "document", "violet"), metric("QC-held pieces", "300", "For disposition", "clock", "orange")],
  rework: [metric("QC-held pieces", "300", "Visual contamination", "clock", "blue"), metric("Eligible to rework", "240", "After sort", "check", "mint"), metric("Direct scrap", "60", "Cannot recover", "shield", "violet"), metric("Target recovery", "80%", "Of held pieces", "app-grid", "orange")],
  qc: [metric("Samples today", "42", "Across 3 plants", "document", "blue"), metric("Passed", "40", "95.2% first pass", "check", "mint"), metric("On hold", "2", "Investigation", "clock", "violet"), metric("PET bottle yield", "98.0%", "Current order", "shield", "orange")],
  rejection: [metric("Total rejected", "1,680", "2.0% of produced", "shield", "blue"), metric("Most common defect", "720", "Neck deformation", "clock", "mint"), metric("Cavity 2 share", "41%", "Targeted action", "gear", "violet"), metric("Lost material", "84 kg", "PET equivalent", "app-grid", "orange")],
  cost: [metric("Total actual cost", "৳ 873,516", "84,000 pieces produced", "app-grid", "blue"), metric("Accepted units", "82,320", "98.0% yield", "check", "mint"), metric("Cost / accepted", "৳ 10.61", "Per PET bottle", "document", "violet"), metric("Vs. standard", "+2.0%", "Reject impact", "shield", "orange")],
  labor: [metric("Direct labor", "৳ 84,000", "Current output", "people", "blue"), metric("Total hours", "288 h", "3 days × 3 shifts", "clock", "mint"), metric("Labor / produced", "৳ 1.00", "Per PET bottle", "app-grid", "violet"), metric("Attendance", "98%", "Assigned operators", "check", "orange")],
  machine: [metric("Machine cost", "৳ 126,000", "BM-04 order run", "gear", "blue"), metric("Running time", "70 h", "Posted hours", "clock", "mint"), metric("Cost / hour", "৳ 1,800", "Blended rate", "app-grid", "violet"), metric("Cost / produced", "৳ 1.50", "Per bottle", "check", "orange")],
  overhead: [metric("Overhead pool", "৳ 42,000", "For this order", "app-grid", "blue"), metric("Allocation rate", "৳ 0.50", "Per produced piece", "document", "mint"), metric("Produced basis", "84,000", "PET bottles", "gear", "violet"), metric("Cost share", "4.8%", "Of actual cost", "check", "orange")],
  efficiency: [metric("OEE", "95.3%", "BM-04 · today", "gear", "blue"), metric("Availability", "97.2%", "Operating time", "clock", "mint"), metric("Performance", "100%", "1,200 pcs/h", "app-grid", "violet"), metric("Quality", "98.0%", "Accepted pieces", "check", "orange")],
  variance: [metric("Output variance", "0%", "On prorated plan", "check", "blue"), metric("Material variance", "0 kg", "At BOM rate", "app-grid", "mint"), metric("Yield variance", "0.0 pt", "98% vs 98%", "shield", "violet"), metric("Unit cost variance", "+2.0%", "Accepted-unit impact", "document", "orange")],
  history: [metric("Orders YTD", "624", "All plants", "document", "blue"), metric("Completed", "598", "Closed records", "check", "mint"), metric("Running", "18", "Shop floor", "gear", "violet"), metric("Average yield", "97.6%", "Year to date", "shield", "orange")],
  daily: [metric("Total produced", "42,600", "All active lines", "app-grid", "blue"), metric("Accepted", "41,748", "98.0% yield", "check", "mint"), metric("Rejected", "852", "2.0% loss", "shield", "violet"), metric("Active lines", "4", "Gazipur + NRG", "gear", "orange")],
  shift: [metric("BM-04 day output", "28,800", "3 shifts", "app-grid", "blue"), metric("Accepted", "28,224", "98% yield", "check", "mint"), metric("Rejected", "576", "2% loss", "shield", "violet"), metric("Runtime", "24 h", "No major stop", "clock", "orange")],
  analytics: [metric("YTD output", "18.6M", "Finished units", "app-grid", "blue"), metric("Average yield", "97.6%", "All plants", "check", "mint"), metric("Average OEE", "88.4%", "Production lines", "gear", "violet"), metric("Unit cost", "৳ 10.61", "PET 500 ml current", "document", "orange")],
};

export const productionProducts: ProductionProduct[] = [
  { name: "PET Water Bottle 500 ml", code: "FG-PET-500", bom: "BOM-BTL-500-v3.2", image: "/products/pet-bottle.png" },
  { name: "HDPE Jerry Can 5 L", code: "FG-HDPE-5L", bom: "BOM-CAN-5L-v2.1", image: "/products/chemical-can.png" },
  { name: "PP Food Container 750 ml", code: "FG-PP-750", bom: "BOM-FC-750-v1.8", image: "/products/food-container.png" },
  { name: "Blue Industrial Crate", code: "FG-CRT-060", bom: "BOM-CRT-60-v1.6", image: "/products/storage-crate.png" },
  { name: "Stretch Film Roll 50 cm", code: "FG-FILM-050", bom: "BOM-FILM-50-v1.3", image: "/products/stretch-film.png" },
  { name: "PVC Pipe Fitting 25 mm", code: "FG-PVC-025", bom: "BOM-PVC-25-v1.2", image: "/products/pipe-fittings.png" },
];

export const productionOrders: ProductionOrder[] = productionProducts.map((product, index) => ({
  code: `PO-PROD-2026-${String(148 + index).padStart(4, "0")}`,
  product,
  plant: ["Gazipur", "Gazipur", "Narayanganj", "Narayanganj", "Gazipur", "Chattogram"][index],
  line: ["BM-04", "BM-02", "IM-08", "IM-11", "EX-03", "IM-02"][index],
  quantity: ["120,000 pcs", "18,000 pcs", "48,000 pcs", "8,000 pcs", "12,000 rolls", "42,000 pcs"][index],
  completed: ["84,000 pcs", "10,800 pcs", "32,400 pcs", "4,600 pcs", "0", "0"][index],
  due: ["10 Oct 2026", "12 Oct 2026", "11 Oct 2026", "13 Oct 2026", "16 Oct 2026", "18 Oct 2026"][index],
  status: ["Running", "Running", "Running", "Running", "Approved", "Pending"][index],
  batch: `BAT-2026-${String(148 + index).padStart(4, "0")}-A`,
}));

export const getProductionOrder = (code?: string) => productionOrders.find((item) => item.code === code) ?? productionOrders[0];
export const getProductionBatch = (code?: string) => productionOrders.find((item) => item.batch === code) ?? productionOrders[0];
