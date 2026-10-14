import type { IconName } from "@/components/icons";

export type MachineScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;
export type MachineTone = "blue" | "mint" | "violet" | "orange";
export type MachineMetric = { label: string; value: string; note: string; icon: IconName; tone: MachineTone };
export type MachineRecord = {
  code: string;
  asset: string;
  name: string;
  category: string;
  plant: string;
  line: string;
  capacity: string;
  product: string;
  productCode: string;
  productImage: string;
  image: string;
  status: string;
  oee: string;
};

export const machineHeaders: Record<MachineScreen, { breadcrumb: string; title: string; description: string; action?: string; href?: string; icon?: IconName; secondary?: boolean }> = {
  1: { breadcrumb: "Machine management / Overview", title: "Machine dashboard", description: "Monitor equipment status, utilization, output and priority service events.", action: "View all machines", href: "/machines/list", icon: "arrow-right" },
  2: { breadcrumb: "Machine management / Machine master", title: "Machine list", description: "Manage production equipment, rated capacity and current operating state.", action: "Add machine", href: "/machines/new" },
  3: { breadcrumb: "Machine management / Machine master", title: "Add machine", description: "Register an equipment asset and define its factory operating profile.", action: "Save machine", icon: "check" },
  4: { breadcrumb: "Machine management / Machine master", title: "Machine details", description: "Review the equipment profile, current product and operating snapshot.", action: "Edit machine", icon: "document" },
  5: { breadcrumb: "Machine management / Machine master", title: "Edit machine", description: "Update equipment identity, operating configuration and service policy.", action: "Save changes", icon: "check" },
  6: { breadcrumb: "Machine management / Categories", title: "Machine category", description: "Group production assets by process, capability and maintenance standard.", action: "Add category" },
  7: { breadcrumb: "Machine management / Capacity", title: "Machine capacity", description: "Compare available hours with committed production demand by equipment.", action: "Export capacity", icon: "download", secondary: true },
  8: { breadcrumb: "Machine management / Allocation", title: "Machine allocation", description: "Assign approved production orders, products and molds to available machines.", action: "Create allocation" },
  9: { breadcrumb: "Machine management / Runtime", title: "Machine runtime", description: "Track BM-04 planned hours, actual runtime and shift activity.", action: "Export runtime log", icon: "download", secondary: true },
  10: { breadcrumb: "Machine management / Utilization", title: "Machine utilization", description: "Measure booked hours against available production capacity.", action: "Download utilization", icon: "download", secondary: true },
  11: { breadcrumb: "Machine management / Downtime", title: "Machine downtime", description: "Classify planned and unplanned stops with lost production impact.", action: "Log downtime" },
  12: { breadcrumb: "Machine management / Breakdowns", title: "Breakdown list", description: "Track fault reports, repair assignment and production disruption.", action: "Report breakdown" },
  13: { breadcrumb: "Machine management / Breakdowns", title: "Breakdown details", description: "Inspect fault chronology, root cause and repair work order.", action: "Close breakdown", icon: "check" },
  14: { breadcrumb: "Machine management / Maintenance", title: "Machine maintenance", description: "Manage preventive and corrective service work with parts traceability.", action: "Create work order" },
  15: { breadcrumb: "Machine management / Maintenance", title: "Maintenance schedule", description: "Coordinate service windows around production orders and machine availability.", action: "Schedule maintenance" },
  16: { breadcrumb: "Machine management / Cost", title: "Machine cost", description: "Allocate runtime, electricity, depreciation and maintenance to BM-04 output.", action: "Export cost analysis", icon: "download" },
  17: { breadcrumb: "Machine management / OEE", title: "Machine OEE", description: "Track availability, performance and accepted quality for BM-04.", action: "Download OEE report", icon: "download" },
  18: { breadcrumb: "Machine management / Performance", title: "Machine performance", description: "Compare rated cycle speed, actual output and quality by line.", action: "Export performance", icon: "download" },
  19: { breadcrumb: "Machine management / History", title: "Machine history", description: "Review service, faults, allocations and output changes for an asset.", action: "Export machine log", icon: "download" },
  20: { breadcrumb: "Machine management / Analytics", title: "Machine analytics", description: "Understand equipment performance, service cost and downtime across factories.", action: "Export analytics", icon: "download", secondary: true },
};

export const machines: MachineRecord[] = [
  { code: "BM-04", asset: "AST-GZ-042", name: "PET Stretch Blow Molder", category: "Blow molding", plant: "Gazipur Plant", line: "Line 4", capacity: "1,200 pcs/h", product: "PET Water Bottle 500 ml", productCode: "FG-PET-500", productImage: "/products/pet-bottle.png", image: "/machines/pet-blow-molder.png", status: "Running", oee: "95.3%" },
  { code: "BM-02", asset: "AST-GZ-018", name: "HDPE Blow Molder", category: "Blow molding", plant: "Gazipur Plant", line: "Line 2", capacity: "600 pcs/h", product: "HDPE Jerry Can 5 L", productCode: "FG-HDPE-5L", productImage: "/products/chemical-can.png", image: "/machines/hdpe-blow-molder.png", status: "Running", oee: "88.4%" },
  { code: "IM-08", asset: "AST-NR-063", name: "PP Injection Press", category: "Injection molding", plant: "Narayanganj Plant", line: "Line 8", capacity: "1,000 pcs/h", product: "PP Food Container 750 ml", productCode: "FG-PP-075", productImage: "/products/food-container.png", image: "/machines/injection-press.png", status: "Maintenance", oee: "90.1%" },
  { code: "EX-03", asset: "AST-GZ-031", name: "Stretch Film Extruder", category: "Film extrusion", plant: "Gazipur Plant", line: "Film Line", capacity: "420 kg/h", product: "Stretch Film Roll 50 cm", productCode: "FG-LLDPE-50", productImage: "/products/stretch-film.png", image: "/machines/film-extruder.png", status: "Running", oee: "86.8%" },
  { code: "IM-11", asset: "AST-NR-074", name: "Crate Injection Press", category: "Injection molding", plant: "Narayanganj Plant", line: "Line 11", capacity: "800 pcs/h", product: "Blue Industrial Crate", productCode: "FG-PP-CRATE", productImage: "/products/storage-crate.png", image: "/machines/injection-press.png", status: "Breakdown", oee: "72.6%" },
  { code: "IM-02", asset: "AST-GZ-012", name: "Chair Injection Press", category: "Injection molding", plant: "Gazipur Plant", line: "Line 2", capacity: "300 pcs/h", product: "PP Molded Chair Classic", productCode: "FG-PP-CHAIR", productImage: "/products/molded-chair.png", image: "/machines/injection-press.png", status: "Idle", oee: "81.2%" },
];

export const getMachine = (code?: string) => machines.find((machine) => machine.code.toLowerCase() === code?.toLowerCase()) ?? machines[0];

const metric = (label: string, value: string, note: string, icon: IconName, tone: MachineTone): MachineMetric => ({ label, value, note, icon, tone });
export const machineMetrics: Record<string, MachineMetric[]> = {
  dashboard: [metric("Total machines", "26", "Across 3 factories", "gear", "blue"), metric("Running", "23", "88.5% online", "check", "mint"), metric("Under maintenance", "2", "Service in progress", "shield", "violet"), metric("Average OEE", "88.4%", "This month", "app-grid", "orange")],
  list: [metric("Registered", "26", "Production assets", "gear", "blue"), metric("Running", "23", "Available now", "check", "mint"), metric("Maintenance", "2", "Planned service", "shield", "violet"), metric("Idle", "1", "Ready to allocate", "clock", "orange")],
  capacity: [metric("Available hours", "320 h", "Current plan", "clock", "blue"), metric("Required", "265 h", "Approved orders", "app-grid", "mint"), metric("Plan utilization", "82.8%", "Across 4 machines", "gear", "violet"), metric("Fully allocated", "2", "No free capacity", "shield", "orange")],
  allocation: [metric("Allocated orders", "4 / 4", "Current period", "document", "blue"), metric("Molds assigned", "4", "Validated tooling", "check", "mint"), metric("Run hours", "265 h", "Committed", "clock", "violet"), metric("Free capacity", "55 h", "Still available", "gear", "orange")],
  runtime: [metric("Planned runtime", "72 h", "BM-04", "clock", "blue"), metric("Actual runtime", "70 h", "Current order", "check", "mint"), metric("Downtime", "2 h", "Two resolved stops", "shield", "violet"), metric("Availability", "97.2%", "Current period", "gear", "orange")],
  utilization: [metric("Utilization", "82.8%", "Fleet plan", "gear", "blue"), metric("Available", "160 h", "Four assets", "clock", "mint"), metric("Booked", "125 h", "Approved orders", "document", "violet"), metric("Free", "35 h", "Unallocated", "check", "orange")],
  downtime: [metric("BM-04 downtime", "2 h", "Of 72 scheduled", "clock", "blue"), metric("Availability", "97.2%", "70 h running", "check", "mint"), metric("Lost output", "2,400", "At 1,200 pcs/h", "shield", "violet"), metric("Open faults", "0", "Both resolved", "gear", "orange")],
  breakdowns: [metric("Open breakdowns", "3", "Technician queue", "shield", "blue"), metric("Critical", "1", "IM-11 mold jam", "clock", "mint"), metric("Resolved today", "4", "Across plants", "check", "violet"), metric("Avg repair time", "2.1 h", "Last 30 days", "gear", "orange")],
  maintenance: [metric("Open work orders", "9", "Across plants", "document", "blue"), metric("Preventive due", "5", "Next 14 days", "clock", "mint"), metric("Corrective repair", "3", "Technician queue", "shield", "violet"), metric("Completed this month", "24", "Service records", "check", "orange")],
  cost: [metric("Total machine cost", "৳ 126,000", "70 running hours", "app-grid", "blue"), metric("Cost per hour", "৳ 1,800", "Blended rate", "clock", "mint"), metric("Cost per piece", "৳ 1.50", "84,000 produced", "document", "violet"), metric("Maintenance reserve", "৳ 21,000", "70 h × ৳ 300", "gear", "orange")],
  oee: [metric("OEE", "95.3%", "BM-04 current period", "gear", "blue"), metric("Availability", "97.2%", "70 of 72 h", "clock", "mint"), metric("Performance", "100%", "1,200 pcs/h", "app-grid", "violet"), metric("Quality", "98.0%", "82,320 accepted", "check", "orange")],
  performance: [metric("BM-04 speed", "1,200", "Pieces per hour", "gear", "blue"), metric("Produced", "84,000", "70 runtime hours", "app-grid", "mint"), metric("Accepted", "82,320", "98% quality", "check", "violet"), metric("Lost capacity", "2,400", "2 h downtime", "shield", "orange")],
  analytics: [metric("Fleet size", "26", "3 factories", "gear", "blue"), metric("Average OEE", "88.4%", "This month", "app-grid", "mint"), metric("Running now", "23", "88.5% online", "check", "violet"), metric("Downtime cost", "৳ 1.24M", "Year to date", "shield", "orange")],
};
