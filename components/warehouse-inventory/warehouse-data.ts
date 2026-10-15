import type { IconName } from "@/components/icons";

export type WarehouseScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30;
export type Tone = "blue" | "mint" | "violet" | "orange";
export type Metric = { label: string; value: string; note: string; icon: IconName; tone: Tone };

export const warehouseHeaders: Record<WarehouseScreen, { breadcrumb: string; title: string; description: string; action: string; href?: string; icon?: IconName; secondary?: boolean }> = {
  1: { breadcrumb: "Warehouse & inventory / Overview", title: "Inventory dashboard", description: "Live stock position, warehouse capacity and movement across the plastic production network.", action: "View stock overview", href: "/warehouse/stock", icon: "arrow-right" },
  2: { breadcrumb: "Warehouse & inventory / Warehouse master", title: "Warehouse list", description: "Manage sites, storage types, responsible teams and space utilization.", action: "Add warehouse", href: "/warehouse/new" },
  3: { breadcrumb: "Warehouse & inventory / Warehouse master", title: "Add warehouse", description: "Define storage purpose, physical capacity, team ownership and movement rules.", action: "Save warehouse", icon: "check" },
  4: { breadcrumb: "Warehouse & inventory / Warehouse master", title: "Warehouse details", description: "Review the Gazipur Central facility, capacity, controls and current stock.", action: "Edit warehouse", icon: "document" },
  5: { breadcrumb: "Warehouse & inventory / Locations", title: "Warehouse zones", description: "Map storage areas to stock families, temperature controls and utilization.", action: "Add zone" },
  6: { breadcrumb: "Warehouse & inventory / Locations", title: "Bin management", description: "Locate individual pallet positions, labels and item assignments within each zone.", action: "Add bin" },
  7: { breadcrumb: "Warehouse & inventory / Stock position", title: "Stock overview", description: "Consolidated on-hand, reserved and available balances by item and storage family.", action: "Export stock", icon: "download", secondary: true },
  8: { breadcrumb: "Warehouse & inventory / Stock families", title: "Raw material stock", description: "Trace resin, pigment and additive balance by batch, warehouse and QC status.", action: "Export raw stock", icon: "download", secondary: true },
  9: { breadcrumb: "Warehouse & inventory / Stock families", title: "WIP stock", description: "Monitor semi-finished output waiting between production, QC and packing.", action: "Export WIP", icon: "download", secondary: true },
  10: { breadcrumb: "Warehouse & inventory / Stock families", title: "Finished goods stock", description: "View sellable products by SKU, bin, batch and committed sales order.", action: "Create pick list" },
  11: { breadcrumb: "Warehouse & inventory / Stock families", title: "Packaging stock", description: "Control film, caps, labels, cartons and pallets needed to release finished products.", action: "Export packaging", icon: "download", secondary: true },
  12: { breadcrumb: "Warehouse & inventory / Stock families", title: "Spare parts stock", description: "Track critical maintenance parts, controlled bins and replacement availability.", action: "Create spare request" },
  13: { breadcrumb: "Warehouse & inventory / Stock families", title: "Scrap stock", description: "View segregated plastic scrap, rejected pieces and recyclable feedstock.", action: "Create scrap transfer" },
  14: { breadcrumb: "Warehouse & inventory / Movements", title: "Stock receive", description: "Record a supplier delivery, batch, quality hold and putaway destination.", action: "Post goods receipt", icon: "check" },
  15: { breadcrumb: "Warehouse & inventory / Movements", title: "Stock issue", description: "Issue raw material or packaging to a production order with batch trace.", action: "Confirm stock issue", icon: "check" },
  16: { breadcrumb: "Warehouse & inventory / Movements", title: "Stock transfer", description: "Move approved stock between warehouses with a documented chain of custody.", action: "Create transfer" },
  17: { breadcrumb: "Warehouse & inventory / Movements", title: "Transfer details", description: "Follow TR-2026-0096 from release and dispatch to destination receipt.", action: "Record receipt", icon: "check" },
  18: { breadcrumb: "Warehouse & inventory / Movements", title: "Stock adjustment", description: "Post controlled corrections for damage, recounts or specification changes.", action: "Submit adjustment", icon: "check" },
  19: { breadcrumb: "Warehouse & inventory / Counts", title: "Stock count", description: "Run scheduled cycle counts by bin, record variances and reconcile the ledger.", action: "Close count", icon: "check" },
  20: { breadcrumb: "Warehouse & inventory / Counts", title: "Physical inventory", description: "Plan a full warehouse count, freeze movement and review zone-level completion.", action: "Review variances" },
  21: { breadcrumb: "Warehouse & inventory / Traceability", title: "Batch tracking", description: "Follow a material batch from supplier receipt through production consumption.", action: "Export batch trace", icon: "download", secondary: true },
  22: { breadcrumb: "Warehouse & inventory / Traceability", title: "Lot tracking", description: "Trace finished-goods lots from production and quality release to customer shipment.", action: "Export lot trace", icon: "download", secondary: true },
  23: { breadcrumb: "Warehouse & inventory / Traceability", title: "Serial tracking", description: "Track individually serialized warehouse handling equipment and controlled tools.", action: "Register serial" },
  24: { breadcrumb: "Warehouse & inventory / Transactions", title: "Stock ledger", description: "Audit chronological receipts, issues, transfers and adjustments for every SKU.", action: "Export ledger", icon: "download", secondary: true },
  25: { breadcrumb: "Warehouse & inventory / Finance", title: "Stock valuation", description: "Compare stock value by family, plant and accounting method.", action: "Export valuation", icon: "download", secondary: true },
  26: { breadcrumb: "Warehouse & inventory / Replenishment", title: "Reorder level", description: "Maintain minimum, safety and purchase trigger levels for stocked materials.", action: "Create purchase plan" },
  27: { breadcrumb: "Warehouse & inventory / Replenishment", title: "Low stock", description: "Prioritize shortage risk against planned production and supplier lead time.", action: "Create requisitions" },
  28: { breadcrumb: "Warehouse & inventory / Replenishment", title: "Dead stock", description: "Review no-movement stock for reuse, return, discount or disposal.", action: "Start disposition" },
  29: { breadcrumb: "Warehouse & inventory / Analytics", title: "Aging analysis", description: "Understand dwell time by stock family and target slow-moving inventory.", action: "Export aging", icon: "download", secondary: true },
  30: { breadcrumb: "Warehouse & inventory / Analytics", title: "Inventory analytics", description: "Compare stock turns, warehouse utilization, movement and inventory risk.", action: "Export analytics", icon: "download", secondary: true },
};

const m = (label: string, value: string, note: string, tone: Tone, icon: IconName = "app-grid"): Metric => ({ label, value, note, tone, icon });
export const metrics: Record<number, Metric[]> = {
  1: [m("Stock value", "৳ 186.4M", "All warehouses", "blue"), m("Active SKUs", "1,284", "Raw to finished", "mint"), m("Open receipts", "18", "Awaiting putaway", "orange"), m("Capacity used", "78.6%", "Six storage types", "violet")],
  2: [m("Warehouses", "8", "Across 3 factories", "blue"), m("Active zones", "46", "Temperature & process", "mint"), m("Bin positions", "18,600", "Registered locations", "violet"), m("Average fill", "78.6%", "Network capacity", "orange")],
  3: [m("New code", "WH-GZ-04", "Available", "blue"), m("Planned zones", "6", "Raw + packaging", "mint"), m("Capacity", "1,200", "Pallet positions", "violet"), m("Setup checks", "4", "Before go-live", "orange")],
  4: [m("Warehouse", "WH-GZ-01", "Gazipur Central", "blue"), m("Zones", "12", "Six storage families", "mint"), m("Pallets occupied", "7,056", "84% of 8,400", "violet"), m("Stock value", "৳ 92.8M", "As of 07 Oct", "orange")],
  5: [m("Active zones", "46", "Across all sites", "blue"), m("Gazipur zones", "12", "Central warehouse", "mint"), m("Highest fill", "92%", "Raw Material A", "orange"), m("Quarantine zones", "3", "QC controlled", "violet")],
  6: [m("Bin positions", "18,600", "Network total", "blue"), m("Occupied", "14,620", "78.6%", "mint"), m("Blocked", "126", "Safety and QC", "orange"), m("Available", "3,854", "Pickable slots", "violet")],
  7: [m("On-hand value", "৳ 186.4M", "All categories", "blue"), m("Available SKUs", "1,112", "Ready to allocate", "mint"), m("Reserved quantity", "42.8k", "Production + sales", "violet"), m("QC hold", "46 SKUs", "Release required", "orange")],
  8: [m("Raw stock value", "৳ 72.4M", "Current ledger", "blue"), m("Resin on hand", "130.9 t", "PP, PET and HDPE", "mint"), m("Open QC hold", "12 batches", "Incoming inspection", "orange"), m("Below reorder", "4 SKUs", "Plan purchase", "violet")],
  9: [m("WIP balance", "৳ 17.8M", "Across 3 plants", "blue"), m("Open WIP lots", "64", "In active process", "mint"), m("Average dwell", "18.4 h", "Target under 24 h", "violet"), m("QC hold", "5 lots", "Awaiting test", "orange")],
  10: [m("FG value", "৳ 89.1M", "Ready for sale", "blue"), m("FG units", "218,000", "Featured products", "mint"), m("Reserved", "61,000", "Sales and export", "violet"), m("Dispatch today", "19,200", "Units confirmed", "orange")],
  11: [m("Packaging value", "৳ 8.6M", "Current stock", "blue"), m("Active items", "124", "Material codes", "mint"), m("Below minimum", "9", "Purchase attention", "orange"), m("Coverage", "22 days", "At current run rate", "violet")],
  12: [m("Spare value", "৳ 6.3M", "MRO inventory", "blue"), m("Critical parts", "38", "Machine stoppage risk", "orange"), m("Available items", "420", "Across plants", "mint"), m("Open requests", "12", "Maintenance work orders", "violet")],
  13: [m("Scrap on hand", "9.05 t", "PET + mixed plastic", "blue"), m("Recyclable", "7.2 t", "Approved feed", "mint"), m("QC hold", "1.85 t", "Awaiting segregation", "orange"), m("Recovery value", "৳ 1.14M", "Estimated", "violet")],
  14: [m("Receipt draft", "GRN-2026-0418", "New document", "blue"), m("PO quantity", "28,000 kg", "PET bottle grade", "mint"), m("QC gate", "Required", "Before release", "orange"), m("Expected pallets", "29", "28 resin + 1 caps", "violet")],
  15: [m("Issue draft", "GI-2026-0276", "Ready to review", "blue"), m("Production order", "0148", "PET 500 ml bottles", "mint"), m("PET resin", "8,400 kg", "Planned issue", "violet"), m("Open checks", "1", "Supervisor sign-off", "orange")],
  16: [m("Transfer draft", "TR-2026-0096", "Inter-warehouse", "blue"), m("Pallets", "12", "PET bottles", "mint"), m("Route", "Gazipur → CTG", "Export warehouse", "violet"), m("ETA", "09 Oct", "Two-day transit", "orange")],
  17: [m("Transfer", "TR-2026-0096", "12 pallets", "blue"), m("Status", "In transit", "Dispatched 07 Oct", "mint"), m("Expected receipt", "09 Oct", "Chattogram Export", "violet"), m("Traceable units", "32,000", "Two product lots", "orange")],
  18: [m("Adjustment draft", "ADJ-2026-0064", "Pending approval", "blue"), m("Affected SKU", "PET resin", "One batch", "mint"), m("Quantity delta", "− 120 kg", "Damaged bag", "orange"), m("Value impact", "− ৳ 21,600", "Weighted average", "violet")],
  19: [m("Count plan", "CC-2026-0102", "Raw Material A", "blue"), m("Bins to count", "48", "Gazipur Central", "mint"), m("Counted", "36", "75% complete", "violet"), m("Open variances", "3", "Awaiting recount", "orange")],
  20: [m("Annual count", "PI-2026-0007", "Gazipur Central", "blue"), m("Total bins", "8,400", "Physical positions", "mint"), m("Verified", "6,468", "77% complete", "violet"), m("Variance value", "৳ 82k", "Under 0.1% of stock", "orange")],
  21: [m("Selected batch", "PET-260930", "PET bottle grade", "blue"), m("Received", "28,000 kg", "30 Sep 2026", "mint"), m("Remaining", "5,600 kg", "RM-B1-011", "violet"), m("QC release", "Approved", "01 Oct 2026", "orange")],
  22: [m("Selected lot", "FG-PET-1006-A", "PET 500 ml", "blue"), m("Lot quantity", "84,000 pcs", "Produced 06 Oct", "mint"), m("Available", "60,000 pcs", "After reservation", "violet"), m("QC status", "Released", "Certificate attached", "orange")],
  23: [m("Serialized assets", "386", "Warehouse network", "blue"), m("Active", "371", "Assigned and usable", "mint"), m("Service due", "9", "Next 30 days", "orange"), m("Unlocated", "0", "Last scan valid", "violet")],
  24: [m("Ledger entries", "18,426", "Year to date", "blue"), m("Today movements", "142", "Across 3 plants", "mint"), m("Unposted drafts", "7", "Awaiting approval", "orange"), m("Reconciled", "99.7%", "Physical match", "violet")],
  25: [m("Inventory value", "৳ 186.4M", "As of 07 Oct", "blue"), m("Raw material", "৳ 72.4M", "38.8% of total", "mint"), m("Finished goods", "৳ 89.1M", "47.8% of total", "violet"), m("WIP", "৳ 17.8M", "9.5% of total", "orange")],
  26: [m("Configured SKUs", "1,284", "100% with rules", "blue"), m("Triggered today", "38", "Below reorder point", "orange"), m("Purchase drafts", "14", "Suggested by MRP", "mint"), m("Coverage target", "30 days", "Raw materials", "violet")],
  27: [m("Low-stock SKUs", "38", "Below reorder", "orange"), m("Production risk", "6", "Next seven days", "violet"), m("Open purchase", "14", "Being sourced", "blue"), m("Covered inbound", "18", "ETA confirmed", "mint")],
  28: [m("Dead-stock value", "৳ 4.8M", "Over 180 days", "orange"), m("Affected SKUs", "88", "Across categories", "blue"), m("Recoverable", "৳ 2.9M", "Reuse or resale", "mint"), m("Write-off review", "৳ 1.9M", "Pending finance", "violet")],
  29: [m("0–30 days", "৳ 142.8M", "76.6% of value", "mint"), m("31–90 days", "৳ 27.4M", "14.7% of value", "blue"), m("91–180 days", "৳ 11.4M", "6.1% of value", "violet"), m("Over 180 days", "৳ 4.8M", "Dead-stock review", "orange")],
  30: [m("Inventory turns", "7.8×", "Trailing 12 months", "blue"), m("Stock accuracy", "99.7%", "Latest physical check", "mint"), m("Capacity used", "78.6%", "Across network", "violet"), m("Value at risk", "৳ 4.8M", "Dead stock", "orange")],
};

export const warehouses = [
  ["WH-GZ-01", "Gazipur Central", "Mixed", "Gazipur", "12", "8,400 pallets", "84%", "/warehouse/raw-storage.png"],
  ["WH-GZ-02", "Gazipur Finished Goods", "Finished Goods", "Gazipur", "8", "4,200 pallets", "91%", "/warehouse/finished-goods.png"],
  ["WH-NG-01", "Narayanganj Materials", "Raw Material", "Narayanganj", "7", "2,800 pallets", "72%", "/warehouse/raw-storage.png"],
  ["WH-CT-01", "Chattogram Export", "Finished Goods", "Chattogram", "6", "1,600 pallets", "67%", "/warehouse/dispatch.png"],
  ["WH-GZ-03", "Scrap & Returns", "Scrap", "Gazipur", "4", "900 pallets", "43%", "/warehouse/receiving-dock.png"],
];

export const inventory = [
  ["PET Bottle Grade Resin", "RM-PET-BG", "Raw Material", "Gazipur Central", "62,800 kg", "18,000 kg", "44,800 kg", "/raw-materials/polymer-sprite.png"],
  ["PP Homopolymer Resin", "RM-PP-H110", "Raw Material", "Narayanganj", "38,450 kg", "12,400 kg", "26,050 kg", "/raw-materials/polymer-sprite.png"],
  ["PET Water Bottle 500 ml", "FG-PET-500", "Finished Goods", "Gazipur FG", "84,000 pcs", "24,000 pcs", "60,000 pcs", "/products/pet-bottle.png"],
  ["PP Food Container 750 ml", "FG-PP-750", "Finished Goods", "Gazipur FG", "67,000 pcs", "10,000 pcs", "57,000 pcs", "/products/food-container.png"],
  ["Stretch Film Roll 50 cm", "PK-FILM-50", "Packaging", "Gazipur PK", "2,850 rolls", "900 rolls", "1,950 rolls", "/products/stretch-film.png"],
];
