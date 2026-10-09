import type { IconName } from "@/components/icons";

export type BomScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18;

export type Tone = "blue" | "mint" | "violet" | "orange";

export type BomMetric = {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone: Tone;
};

export type BomProduct = {
  name: string;
  code: string;
  image: string;
  bom: string;
  version: string;
  batch: string;
  components: string;
  cost: string;
  status: string;
};

export type BomMaterial = {
  name: string;
  code: string;
  image: string;
  quantity: string;
  uom: string;
  rate: string;
  amount: string;
};

export type BomHeader = {
  breadcrumb: string;
  title: string;
  description: string;
  action?: string;
  href?: string;
  icon?: IconName;
  secondary?: boolean;
};

export const headers: Record<BomScreen, BomHeader> = {
  1: { breadcrumb: "BOM & recipe management / Overview", title: "BOM & recipe dashboard", description: "Monitor product structures, formula approvals and cost changes.", action: "Create BOM", href: "/bom-recipes/boms/new" },
  2: { breadcrumb: "BOM & recipe management / BOMs", title: "BOM list", description: "Browse approved and draft bills of materials by product.", action: "Create BOM", href: "/bom-recipes/boms/new" },
  3: { breadcrumb: "BOM & recipe management / BOMs", title: "Create BOM", description: "Build a product structure with quantities, yield and approval routing.", action: "Save draft", icon: "check" },
  4: { breadcrumb: "BOM & recipe management / BOMs", title: "BOM details", description: "Review approved components, yield and cost for a production structure.", action: "Edit BOM", href: "/bom-recipes/boms/BOM-001/edit", icon: "gear" },
  5: { breadcrumb: "BOM & recipe management / BOMs", title: "Edit BOM", description: "Revise component quantities while preserving the approved version.", action: "Submit for review", icon: "check" },
  6: { breadcrumb: "BOM & recipe management / Versions", title: "BOM version", description: "Compare published and proposed revisions with effective dates.", action: "Create version" },
  7: { breadcrumb: "BOM & recipe management / Approval", title: "BOM approval", description: "Review pending BOM and recipe changes before production use.", action: "Approval settings", icon: "gear", secondary: true },
  8: { breadcrumb: "BOM & recipe management / Recipes", title: "Production recipe", description: "Manage production mixtures, cycle settings and output yield.", action: "Create recipe", href: "/bom-recipes/recipes/new" },
  9: { breadcrumb: "BOM & recipe management / Recipes", title: "Create recipe", description: "Set material mix, processing parameters and QA controls.", action: "Save recipe", icon: "check" },
  10: { breadcrumb: "BOM & recipe management / Recipes", title: "Recipe details", description: "Review approved formula, production settings and output yield.", action: "Edit recipe", icon: "gear" },
  11: { breadcrumb: "BOM & recipe management / Ratios", title: "Material ratio", description: "Validate the mass balance and blend proportions for a production recipe.", action: "Adjust ratio", icon: "gear" },
  12: { breadcrumb: "BOM & recipe management / Additives", title: "Additive formula", description: "Control processing aids and dosing limits for film production.", action: "Edit formula", icon: "gear" },
  13: { breadcrumb: "BOM & recipe management / Color", title: "Color formula", description: "Maintain masterbatch combinations and shade approval for molded products.", action: "Create color formula" },
  14: { breadcrumb: "BOM & recipe management / Packaging", title: "Packaging BOM", description: "Define pack materials and quantities for finished products.", action: "Edit packaging BOM", icon: "gear" },
  15: { breadcrumb: "BOM & recipe management / By-products", title: "By-product configuration", description: "Record recoverable scrap and reusable material streams from production.", action: "Add by-product" },
  16: { breadcrumb: "BOM & recipe management / Scrap", title: "Scrap / wastage standard", description: "Set planned loss limits and compare actual production performance.", action: "Edit standards", icon: "gear" },
  17: { breadcrumb: "BOM & recipe management / Costing", title: "BOM cost calculation", description: "Trace component, process and overhead costs to finished unit cost.", action: "Recalculate", icon: "check" },
  18: { breadcrumb: "BOM & recipe management / History", title: "BOM history", description: "Audit revisions, approvals and material changes across recipes.", action: "Export history", icon: "download", secondary: true },
};

const metric = (label: string, value: string, note: string, icon: IconName, tone: Tone): BomMetric => ({ label, value, note, icon, tone });

export const metricSets: Record<string, BomMetric[]> = {
  dashboard: [metric("Active BOMs", "286", "Across finished goods", "app-grid", "blue"), metric("Approved recipes", "124", "Production ready", "check", "mint"), metric("Pending approvals", "9", "Review queue", "clock", "violet"), metric("Cost variance", "+1.8%", "Against last month", "document", "orange")],
  boms: [metric("BOM records", "326", "All versions", "app-grid", "blue"), metric("Approved", "286", "Production-ready", "check", "mint"), metric("Draft", "31", "In preparation", "document", "violet"), metric("Review", "9", "Approval pending", "clock", "orange")],
  versions: [metric("Version records", "724", "Across all BOMs", "app-grid", "blue"), metric("Current", "286", "Published versions", "check", "mint"), metric("Pending", "9", "Approval queue", "clock", "violet"), metric("Superseded", "429", "Archived", "document", "orange")],
  approvals: [metric("Pending approvals", "9", "BOM + recipe", "clock", "blue"), metric("High priority", "2", "Production impact", "shield", "mint"), metric("Approved today", "6", "Published", "check", "violet"), metric("Avg. turnaround", "1.4 days", "Last 30 days", "app-grid", "orange")],
  recipes: [metric("Recipes", "148", "All product lines", "app-grid", "blue"), metric("Approved", "124", "Production-ready", "check", "mint"), metric("Trial recipes", "17", "Engineering tests", "document", "violet"), metric("Review", "7", "Pending QA", "clock", "orange")],
  ratios: [metric("Formula total", "1,000 kg", "Batch basis", "app-grid", "blue"), metric("HDPE resin", "94.0%", "Main polymer", "check", "mint"), metric("Masterbatch", "2.0%", "Color carrier", "document", "violet"), metric("Filler", "4.0%", "Approved limit", "shield", "orange")],
  additives: [metric("Formula ID", "ADD-014", "Stretch film", "app-grid", "blue"), metric("Total dosage", "0.65%", "Of base blend", "check", "mint"), metric("Approved aids", "3", "Active ingredients", "document", "violet"), metric("QC checks", "4", "Mandatory", "shield", "orange")],
  colors: [metric("Color formulas", "84", "Across product lines", "app-grid", "blue"), metric("Approved shades", "72", "Production-ready", "check", "mint"), metric("Lab trials", "8", "Shade matching", "document", "violet"), metric("Review", "4", "Customer approval", "clock", "orange")],
  packaging: [metric("Packaging BOMs", "126", "Active configurations", "app-grid", "blue"), metric("Approved", "114", "Released", "check", "mint"), metric("Draft", "9", "Under setup", "document", "violet"), metric("Review", "3", "Validation due", "clock", "orange")],
  byproducts: [metric("Recovery streams", "18", "Configured outputs", "app-grid", "blue"), metric("Reused in-house", "68%", "Recovered material", "check", "mint"), metric("Sold externally", "24%", "Approved buyers", "document", "violet"), metric("Disposed", "8%", "Controlled waste", "shield", "orange")],
  scrap: [metric("Overall standard", "2.5%", "Across all lines", "app-grid", "blue"), metric("Actual this month", "2.2%", "Within target", "check", "mint"), metric("High-variance lines", "3", "Investigate", "clock", "violet"), metric("Recovered scrap", "8.4 t", "Reusable output", "document", "orange")],
  costing: [metric("Unit cost", "৳ 5.65", "PET Bottle 500ml", "app-grid", "blue"), metric("Material cost", "৳ 3.25", "58% of unit cost", "document", "mint"), metric("Conversion", "৳ 0.84", "15% of unit cost", "check", "violet"), metric("Variance", "+1.8%", "Vs. prior revision", "clock", "orange")],
  history: [metric("Events today", "42", "BOM + recipe", "clock", "blue"), metric("Version changes", "12", "Last 7 days", "document", "mint"), metric("Approvals", "18", "Published updates", "check", "violet"), metric("Critical edits", "3", "QA review", "shield", "orange")],
};

export const bomProducts: BomProduct[] = [
  { name: "PET Beverage Bottle 500ml", code: "BOM-001", image: "/products/pet-bottle.png", bom: "BOM-001", version: "v3.2", batch: "1,000 pcs", components: "4 items", cost: "৳ 5.65 / pc", status: "Approved" },
  { name: "HDPE Chemical Can 5L", code: "BOM-002", image: "/products/chemical-can.png", bom: "BOM-002", version: "v2.1", batch: "500 pcs", components: "5 items", cost: "৳ 126.80 / pc", status: "Approved" },
  { name: "PP Food Container 1L", code: "BOM-003", image: "/products/food-container.png", bom: "BOM-003", version: "v1.8", batch: "2,000 pcs", components: "4 items", cost: "৳ 16.75 / pc", status: "Approved" },
  { name: "PP Woven Sack 25kg", code: "BOM-004", image: "/products/woven-sack.png", bom: "BOM-004", version: "v2.4", batch: "5,000 pcs", components: "5 items", cost: "৳ 12.40 / pc", status: "Approved" },
  { name: "HDPE Storage Crate 60L", code: "BOM-005", image: "/products/storage-crate.png", bom: "BOM-005", version: "v1.6", batch: "200 pcs", components: "4 items", cost: "৳ 418.00 / pc", status: "Approved" },
  { name: "LLDPE Stretch Film Roll", code: "BOM-006", image: "/products/stretch-film.png", bom: "BOM-006", version: "v1.3", batch: "600 rolls", components: "5 items", cost: "৳ 182.50 / roll", status: "Approved" },
  { name: "PP Molded Chair Classic", code: "BOM-007", image: "/products/molded-chair.png", bom: "BOM-007", version: "v0.9", batch: "300 pcs", components: "4 items", cost: "৳ 610.00 / pc", status: "Review" },
  { name: "PVC Pipe Fittings Set", code: "BOM-008", image: "/products/pipe-fittings.png", bom: "BOM-008", version: "v1.2", batch: "1,000 sets", components: "5 items", cost: "৳ 42.80 / set", status: "Draft" },
];

export const bottleMaterials: BomMaterial[] = [
  { name: "PET Bottle Grade Resin", code: "RM-PET-004", image: "/raw-materials/polymer-sprite.png", quantity: "22.00", uom: "kg", rate: "৳ 145", amount: "৳ 3,190" },
  { name: "Slip Agent Additive", code: "RM-ADD-010", image: "/raw-materials/additive-sprite.png", quantity: "0.15", uom: "kg", rate: "৳ 410", amount: "৳ 62" },
  { name: "PP Bottle Caps 28mm", code: "PDT-1009", image: "/products/bottle-caps.png", quantity: "1,000", uom: "pcs", rate: "৳ 1.35", amount: "৳ 1,350" },
  { name: "LDPE Film Grade", code: "RM-PE-002", image: "/raw-materials/polymer-sprite.png", quantity: "0.90", uom: "kg", rate: "৳ 118", amount: "৳ 106" },
];

export const crateMaterials: BomMaterial[] = [
  { name: "HDPE Blow Grade", code: "RM-PE-003", image: "/raw-materials/polymer-sprite.png", quantity: "940.0", uom: "kg", rate: "৳ 126", amount: "৳ 118,440" },
  { name: "Blue Masterbatch MB-214", code: "RM-MB-007", image: "/raw-materials/masterbatch-sprite.png", quantity: "20.0", uom: "kg", rate: "৳ 298", amount: "৳ 5,960" },
  { name: "Calcium Carbonate Filler", code: "RM-ADD-009", image: "/raw-materials/additive-sprite.png", quantity: "40.0", uom: "kg", rate: "৳ 38", amount: "৳ 1,520" },
];
