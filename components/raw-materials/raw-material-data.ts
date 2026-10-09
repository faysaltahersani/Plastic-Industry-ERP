import type { IconName } from "@/components/icons";

export type MaterialTone = "blue" | "mint" | "violet" | "orange";

export interface MaterialMetric {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone: MaterialTone;
}

export type MaterialPhotoKey =
  | "pp"
  | "ldpe"
  | "hdpe"
  | "pet"
  | "pvc"
  | "abs"
  | "blue"
  | "red"
  | "calcium"
  | "slip"
  | "rpet"
  | "regrind";

export interface MaterialRecord {
  name: string;
  code: string;
  family: string;
  grade: string;
  price: string;
  stock: string;
  status: string;
  photo: MaterialPhotoKey;
}

export const materials: MaterialRecord[] = [
  { name: "PP Homopolymer Resin", code: "RM-PP-001", family: "PP", grade: "Injection Grade", price: "৳ 132 / kg", stock: "84,200 kg", status: "Active", photo: "pp" },
  { name: "LDPE Film Grade", code: "RM-PE-002", family: "PE", grade: "Film Grade", price: "৳ 118 / kg", stock: "62,400 kg", status: "Active", photo: "ldpe" },
  { name: "HDPE Blow Molding Grade", code: "RM-PE-003", family: "PE", grade: "Blow Grade", price: "৳ 126 / kg", stock: "48,600 kg", status: "Active", photo: "hdpe" },
  { name: "PET Bottle Grade Resin", code: "RM-PET-004", family: "PET", grade: "Bottle Grade", price: "৳ 145 / kg", stock: "96,800 kg", status: "Active", photo: "pet" },
  { name: "PVC Suspension Resin K67", code: "RM-PVC-005", family: "PVC", grade: "K67 Grade", price: "৳ 104 / kg", stock: "41,250 kg", status: "Active", photo: "pvc" },
  { name: "ABS Injection Grade", code: "RM-ABS-006", family: "ABS", grade: "Injection Grade", price: "৳ 218 / kg", stock: "18,600 kg", status: "Active", photo: "abs" },
  { name: "Blue Masterbatch MB-214", code: "RM-MB-007", family: "Masterbatch", grade: "Color Concentrate", price: "৳ 298 / kg", stock: "7,400 kg", status: "Active", photo: "blue" },
  { name: "Red Masterbatch MB-118", code: "RM-MB-008", family: "Masterbatch", grade: "Color Concentrate", price: "৳ 305 / kg", stock: "5,850 kg", status: "QC Hold", photo: "red" },
];

const metric = (label: string, value: string, note: string, icon: IconName, tone: MaterialTone): MaterialMetric => ({ label, value, note, icon, tone });

export const materialSummary: Record<string, MaterialMetric[]> = {
  dashboard: [
    metric("Material items", "386", "12 material groups", "app-grid", "blue"),
    metric("Stock value", "৳ 142.8M", "Across 4 warehouses", "check", "mint"),
    metric("Below reorder", "18", "Purchase attention", "shield", "violet"),
    metric("QC holds", "7", "Awaiting release", "clock", "orange"),
  ],
  materials: [
    metric("Material items", "386", "Master records", "app-grid", "blue"),
    metric("Active", "372", "Available for use", "check", "mint"),
    metric("Reorder alerts", "18", "Below minimum", "clock", "violet"),
    metric("QC hold", "7", "Stock isolated", "shield", "orange"),
  ],
  polymers: [
    metric("Polymer families", "6", "PP, PE, PET, PVC, ABS + PS", "app-grid", "blue"),
    metric("Approved grades", "42", "Active specifications", "check", "mint"),
    metric("Resin stock", "372.6 t", "All warehouses", "document", "violet"),
    metric("Pending QC", "5", "Inbound lots", "clock", "orange"),
  ],
  masterbatch: [
    metric("Masterbatch SKUs", "48", "Color concentrates", "app-grid", "blue"),
    metric("Active shades", "32", "Approved palette", "check", "mint"),
    metric("Stock on hand", "13.3 t", "Across factories", "document", "violet"),
    metric("Lab review", "4", "Shade matching", "clock", "orange"),
  ],
  additives: [
    metric("Additive items", "36", "Active master records", "app-grid", "blue"),
    metric("Approved blends", "84", "BOM references", "check", "mint"),
    metric("Inventory", "34.7 t", "Available stock", "document", "violet"),
    metric("Restricted", "2", "Handling controls", "shield", "orange"),
  ],
  recycled: [
    metric("Recycled SKUs", "24", "Approved sources", "app-grid", "blue"),
    metric("Stock on hand", "41.2 t", "Available feedstock", "check", "mint"),
    metric("Traceable lots", "86", "Provenance recorded", "document", "violet"),
    metric("QC review", "6", "Contamination checks", "clock", "orange"),
  ],
  grades: [
    metric("Material grades", "92", "All families", "app-grid", "blue"),
    metric("Qualified", "84", "Production-ready", "check", "mint"),
    metric("Under review", "6", "QA assessment", "clock", "violet"),
    metric("Retired", "2", "Historical", "document", "orange"),
  ],
  batches: [
    metric("Open batches", "184", "Current stock", "app-grid", "blue"),
    metric("QC released", "162", "Available to issue", "check", "mint"),
    metric("Under test", "17", "Lab queue", "clock", "violet"),
    metric("Quarantine", "5", "Blocked stock", "shield", "orange"),
  ],
  lots: [
    metric("Tracked lots", "624", "Across all materials", "app-grid", "blue"),
    metric("Available", "558", "Released stock", "check", "mint"),
    metric("Reserved", "48", "Production orders", "document", "violet"),
    metric("Blocked", "18", "QC and expiry", "shield", "orange"),
  ],
  suppliers: [
    metric("Supplier links", "412", "Material mappings", "app-grid", "blue"),
    metric("Qualified suppliers", "68", "Active partners", "check", "mint"),
    metric("Preferred links", "92", "Primary sources", "document", "violet"),
    metric("Review due", "11", "Qualification expiry", "clock", "orange"),
  ],
  prices: [
    metric("PP current", "৳ 132/kg", "+2.3% this month", "app-grid", "blue"),
    metric("PET current", "৳ 145/kg", "+4.1% this month", "document", "mint"),
    metric("PE current", "৳ 118/kg", "−1.7% this month", "check", "violet"),
    metric("Alerts", "5", "Above budget", "shield", "orange"),
  ],
  consumption: [
    metric("Consumed this month", "428.6 t", "All factories", "factory", "blue"),
    metric("Production yield", "96.8%", "Against issued input", "check", "mint"),
    metric("Scrap rate", "2.4%", "Below 3% target", "document", "violet"),
    metric("Variance", "+1.2%", "Against standard BOM", "clock", "orange"),
  ],
};

export interface PolymerProfile {
  family: "PP" | "PE" | "PET" | "PVC" | "ABS";
  name: string;
  description: string;
  stock: string;
  suppliers: string;
  photo: MaterialPhotoKey;
  properties: Array<[string, string]>;
  grades: Array<[string, string, string]>;
  applications: string[];
}

export const polymerProfiles: Record<number, PolymerProfile> = {
  6: { family: "PP", name: "PP resin family", description: "Polypropylene resins for injection molding, woven products and food-contact packaging.", stock: "126.4 t", suppliers: "6", photo: "pp", properties: [["Density", "0.90 g/cm³"], ["Melt flow index", "12 g/10 min"], ["Tensile strength", "32 MPa"], ["Processing temp.", "200–250 °C"], ["Food-contact", "Approved"], ["Moisture", "≤ 0.05%"]], grades: [["PP-H12 · Homopolymer · Injection", "84.2 t on hand", "৳ 132/kg"], ["PP-R08 · Random copolymer", "22.8 t on hand", "৳ 145/kg"], ["PP-B25 · Block copolymer", "19.4 t on hand", "৳ 151/kg"]], applications: ["Caps & closures", "Woven sacks", "Food containers"] },
  7: { family: "PE", name: "PE resin family", description: "Polyethylene grades for film extrusion, blow molding and industrial packaging.", stock: "148.8 t", suppliers: "6", photo: "hdpe", properties: [["Density", "0.92–0.96 g/cm³"], ["Melt index", "0.3–2.0 g/10 min"], ["Tensile strength", "22–30 MPa"], ["Processing temp.", "160–230 °C"], ["Film clarity", "High"], ["Moisture", "≤ 0.04%"]], grades: [["HDPE-B55 · Blow molding", "48.6 t on hand", "৳ 126/kg"], ["LDPE-F21 · Film extrusion", "62.4 t on hand", "৳ 118/kg"], ["LLDPE-S10 · Stretch film", "37.8 t on hand", "৳ 121/kg"]], applications: ["Blow-molded cans", "Flexible films", "Industrial drums"] },
  8: { family: "PET", name: "PET resin family", description: "Bottle-grade polyester resin for preforms, beverage bottles and export packaging.", stock: "127.4 t", suppliers: "6", photo: "pet", properties: [["Intrinsic viscosity", "0.80 dL/g"], ["Density", "1.38 g/cm³"], ["Acetaldehyde", "≤ 1 ppm"], ["Moisture", "≤ 50 ppm"], ["Food-contact", "Approved"], ["Drying temp.", "165–175 °C"]], grades: [["PET-BG80 · Bottle grade", "96.8 t on hand", "৳ 145/kg"], ["PET-SH76 · Sheet grade", "18.4 t on hand", "৳ 138/kg"], ["RPET-FG65 · Recycled food grade", "12.2 t on hand", "৳ 112/kg"]], applications: ["Beverage bottles", "PET preforms", "Food trays"] },
  9: { family: "PVC", name: "PVC resin family", description: "Suspension PVC resins used for rigid pipes, fittings and industrial profiles.", stock: "66.7 t", suppliers: "6", photo: "pvc", properties: [["K-value", "67"], ["Bulk density", "0.55 g/ml"], ["Volatiles", "≤ 0.3%"], ["Particle size", "100–180 μm"], ["Whiteness", "≥ 86%"], ["Thermal stability", "Approved"]], grades: [["PVC-K67 · Pipe extrusion", "41.3 t on hand", "৳ 104/kg"], ["PVC-K65 · Injection fittings", "15.6 t on hand", "৳ 110/kg"], ["PVC-K58 · Rigid profiles", "9.8 t on hand", "৳ 107/kg"]], applications: ["Pipe fittings", "Rigid profiles", "Industrial conduit"] },
  10: { family: "ABS", name: "ABS resin family", description: "Engineering-grade ABS for durable molded components and household products.", stock: "30.2 t", suppliers: "4", photo: "abs", properties: [["Density", "1.04 g/cm³"], ["Melt flow index", "18 g/10 min"], ["Impact strength", "230 J/m"], ["Processing temp.", "210–260 °C"], ["Surface finish", "High gloss"], ["Shrinkage", "0.4–0.7%"]], grades: [["ABS-IN18 · Injection grade", "18.6 t on hand", "৳ 218/kg"], ["ABS-HI12 · High impact", "8.4 t on hand", "৳ 235/kg"], ["ABS-FR20 · Flame retardant", "3.2 t on hand", "৳ 262/kg"]], applications: ["Molded housings", "Furniture fittings", "Automotive parts"] },
};

export const tableRows = {
  grades: [
    ["PP Homopolymer Resin", "PP-H12 · Injection Grade", "PP", "12 g/10 min", "Caps & containers", "84.2 t", "Qualified", "pp"],
    ["LDPE Film Grade", "LDPE-F21 · Film Grade", "PE", "2.0 g/10 min", "Flexible film", "62.4 t", "Qualified", "ldpe"],
    ["HDPE Blow Molding Grade", "HDPE-B55 · Blow Grade", "PE", "0.35 g/10 min", "Chemical cans", "48.6 t", "Qualified", "hdpe"],
    ["PET Bottle Grade Resin", "PET-BG80 · Bottle Grade", "PET", "0.80 dL/g", "Preforms", "96.8 t", "Qualified", "pet"],
    ["PVC Suspension Resin K67", "PVC-K67 · Suspension", "PVC", "K67", "Pipe fittings", "41.3 t", "Qualified", "pvc"],
    ["ABS Injection Grade", "ABS-IN18 · Injection", "ABS", "18 g/10 min", "Molded housings", "18.6 t", "Review", "abs"],
  ],
  batches: [
    ["PP Homopolymer Resin", "BAT-PP-260928-01", "28 Sep 2026", "Bengal Polymer", "20,000 kg", "Pass", "Released", "pp"],
    ["PET Bottle Grade Resin", "BAT-PET-260930-04", "30 Sep 2026", "Eastern Resin", "25,000 kg", "Pass", "Released", "pet"],
    ["HDPE Blow Molding Grade", "BAT-HDPE-261001-08", "01 Oct 2026", "Gulf Polymers", "18,000 kg", "Pass", "Released", "hdpe"],
    ["Blue Masterbatch MB-214", "BAT-MB-261002-12", "02 Oct 2026", "ColorChem BD", "2,400 kg", "Pass", "Released", "blue"],
    ["Recycled PET Flakes", "BAT-RPET-261004-16", "04 Oct 2026", "GreenCycle", "8,600 kg", "Pending", "Testing", "rpet"],
    ["ABS Injection Grade", "BAT-ABS-261005-20", "05 Oct 2026", "Seoul Materials", "6,000 kg", "Pending", "Testing", "abs"],
  ],
  lots: [
    ["PP Homopolymer Resin", "LOT-PP-260928-A", "BAT-PP-260928-01", "RM-A03", "14,600 kg", "5,400 kg", "Available", "pp"],
    ["PET Bottle Grade Resin", "LOT-PET-260930-B", "BAT-PET-260930-04", "RM-C02", "19,800 kg", "5,200 kg", "Available", "pet"],
    ["HDPE Blow Molding Grade", "LOT-HDPE-261001-A", "BAT-HDPE-261001-08", "RM-B07", "11,400 kg", "6,600 kg", "Available", "hdpe"],
    ["Blue Masterbatch MB-214", "LOT-MB-261002-C", "BAT-MB-261002-12", "RM-COLOR-4", "1,850 kg", "550 kg", "Available", "blue"],
    ["Recycled PET Flakes", "LOT-RPET-261004-A", "BAT-RPET-261004-16", "QC-HOLD", "8,600 kg", "0 kg", "Quarantine", "rpet"],
    ["ABS Injection Grade", "LOT-ABS-261005-B", "BAT-ABS-261005-20", "QC-HOLD", "6,000 kg", "0 kg", "Testing", "abs"],
  ],
  suppliers: [
    ["PP Homopolymer Resin", "RM-PP-001", "Bengal Polymer Trading", "Bangladesh", "5 days", "৳ 128 / kg", "Preferred", "pp"],
    ["LDPE Film Grade", "RM-PE-002", "Gulf Polymer FZE", "Saudi Arabia", "22 days", "$ 0.84 / kg", "Approved", "ldpe"],
    ["HDPE Blow Molding Grade", "RM-PE-003", "Emirates Resin Co.", "UAE", "18 days", "$ 0.90 / kg", "Approved", "hdpe"],
    ["PET Bottle Grade Resin", "RM-PET-004", "Eastern Resin Imports", "China", "28 days", "$ 1.02 / kg", "Preferred", "pet"],
    ["PVC Suspension Resin K67", "RM-PVC-005", "Indo Vinyl Ltd.", "India", "17 days", "$ 0.72 / kg", "Approved", "pvc"],
    ["ABS Injection Grade", "RM-ABS-006", "Seoul Engineering Resin", "South Korea", "30 days", "$ 1.68 / kg", "Review", "abs"],
  ],
} as const;
