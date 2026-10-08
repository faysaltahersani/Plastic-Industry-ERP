import type { IconName } from "@/components/icons";

export type ProductTone = "blue" | "mint" | "violet" | "orange";

export interface ProductMetric {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone: ProductTone;
}

export interface ProductRecord {
  name: string;
  code: string;
  category: string;
  size: string;
  price: string;
  stock: string;
  status: string;
  image: string;
  variant: string;
  barcode: string;
  warehouse: string;
}

export const products: ProductRecord[] = [
  { name: "PET Beverage Bottle 500ml", code: "PDT-1001", category: "PET Bottles", size: "500 ml", price: "৳ 8.50", stock: "42,800", status: "Active", image: "/products/pet-bottle.png", variant: "Clear · 500ml", barcode: "8901234500012", warehouse: "Gazipur FG" },
  { name: "HDPE Chemical Can 5L", code: "PDT-1002", category: "Industrial Containers", size: "5 L", price: "৳ 175.00", stock: "6,240", status: "Active", image: "/products/chemical-can.png", variant: "Amber · 5L", barcode: "8901234500029", warehouse: "Gazipur FG" },
  { name: "PP Food Container 1L", code: "PDT-1003", category: "Food Packaging", size: "1 L", price: "৳ 26.00", stock: "18,500", status: "Active", image: "/products/food-container.png", variant: "Clear · 1L", barcode: "8901234500036", warehouse: "Gazipur FG" },
  { name: "PP Woven Sack 25kg", code: "PDT-1004", category: "Woven Packaging", size: "25 kg", price: "৳ 19.50", stock: "32,400", status: "Active", image: "/products/woven-sack.png", variant: "White · 25kg", barcode: "8901234500043", warehouse: "Narayanganj FG" },
  { name: "HDPE Storage Crate 60L", code: "PDT-1005", category: "Industrial Containers", size: "60 L", price: "৳ 580.00", stock: "1,760", status: "Active", image: "/products/storage-crate.png", variant: "Blue · 60L", barcode: "8901234500050", warehouse: "Gazipur FG" },
  { name: "LLDPE Stretch Film Roll", code: "PDT-1006", category: "Flexible Films", size: "1.5 kg", price: "৳ 245.00", stock: "4,220", status: "Active", image: "/products/stretch-film.png", variant: "Clear · 1.5kg", barcode: "8901234500067", warehouse: "Narayanganj FG" },
  { name: "PP Molded Chair Classic", code: "PDT-1007", category: "Household Products", size: "Standard", price: "৳ 860.00", stock: "960", status: "Review", image: "/products/molded-chair.png", variant: "White · Standard", barcode: "—", warehouse: "Gazipur FG" },
  { name: "PVC Pipe Fittings Set", code: "PDT-1008", category: "Pipe & Fittings", size: "25 mm", price: "৳ 64.00", stock: "8,760", status: "Active", image: "/products/pipe-fittings.png", variant: "Black · 25mm", barcode: "8901234500081", warehouse: "Gazipur FG" },
  { name: "PP Bottle Caps 28mm", code: "PDT-1009", category: "Closures & Caps", size: "28 mm", price: "৳ 1.20", stock: "96,200", status: "Active", image: "/products/bottle-caps.png", variant: "Mixed · 28mm", barcode: "8901234500098", warehouse: "Gazipur FG" },
  { name: "PET Preform 28mm", code: "PDT-1010", category: "PET Preforms", size: "28 mm", price: "৳ 5.20", stock: "55,600", status: "Active", image: "/products/pet-preform.png", variant: "Clear · 28mm", barcode: "8901234500104", warehouse: "Gazipur FG" },
  { name: "HDPE Industrial Drum 200L", code: "PDT-1011", category: "Industrial Containers", size: "200 L", price: "৳ 3,400.00", stock: "420", status: "Draft", image: "/products/industrial-drum.png", variant: "Blue · 200L", barcode: "8901234500111", warehouse: "Gazipur FG" },
  { name: "LDPE Film Roll Blue", code: "PDT-1012", category: "Flexible Films", size: "50 kg", price: "৳ 7,200.00", stock: "165", status: "Draft", image: "/products/stretch-film.png", variant: "Blue · 50kg", barcode: "8901234500128", warehouse: "Narayanganj FG" },
];

export const summarySets: Record<string, ProductMetric[]> = {
  overview: [
    { label: "Total products", value: "1,284", note: "Across 12 categories", icon: "app-grid", tone: "blue" },
    { label: "Active SKUs", value: "3,428", note: "Ready for sales", icon: "check", tone: "mint" },
    { label: "Low stock", value: "38", note: "Replenishment needed", icon: "shield", tone: "violet" },
    { label: "Pending review", value: "12", note: "Approval queue", icon: "clock", tone: "orange" },
  ],
  products: [
    { label: "Products", value: "1,284", note: "Catalog records", icon: "app-grid", tone: "blue" },
    { label: "Active", value: "1,231", note: "Published", icon: "check", tone: "mint" },
    { label: "Drafts", value: "41", note: "In progress", icon: "document", tone: "violet" },
    { label: "Review", value: "12", note: "Awaiting approval", icon: "clock", tone: "orange" },
  ],
  categories: [
    { label: "Categories", value: "12", note: "Catalog groups", icon: "app-grid", tone: "blue" },
    { label: "Sub-categories", value: "46", note: "Detailed families", icon: "document", tone: "mint" },
    { label: "Mapped products", value: "1,284", note: "100% assigned", icon: "check", tone: "violet" },
    { label: "Uncategorized", value: "0", note: "No gaps", icon: "shield", tone: "orange" },
  ],
  subcategories: [
    { label: "Sub-categories", value: "46", note: "Across 12 categories", icon: "app-grid", tone: "blue" },
    { label: "Mapped products", value: "1,284", note: "Complete mapping", icon: "check", tone: "mint" },
    { label: "Active", value: "43", note: "Visible in catalog", icon: "document", tone: "violet" },
    { label: "Review", value: "3", note: "Pending cleanup", icon: "clock", tone: "orange" },
  ],
  brands: [
    { label: "Total brands", value: "28", note: "Across all companies", icon: "app-grid", tone: "blue" },
    { label: "Owned brands", value: "8", note: "In-house labels", icon: "check", tone: "mint" },
    { label: "Customer brands", value: "17", note: "Private label", icon: "people", tone: "violet" },
    { label: "Inactive", value: "3", note: "Archived", icon: "clock", tone: "orange" },
  ],
  variants: [
    { label: "Variants", value: "2,618", note: "Across all products", icon: "app-grid", tone: "blue" },
    { label: "Products with variants", value: "742", note: "Catalog parents", icon: "document", tone: "mint" },
    { label: "Active variants", value: "2,503", note: "Sellable", icon: "check", tone: "violet" },
    { label: "Draft variants", value: "115", note: "In preparation", icon: "clock", tone: "orange" },
  ],
  skus: [
    { label: "Active SKUs", value: "3,428", note: "Across all factories", icon: "app-grid", tone: "blue" },
    { label: "With barcode", value: "3,214", note: "93.8% coverage", icon: "check", tone: "mint" },
    { label: "Unmapped", value: "46", note: "Need barcode", icon: "clock", tone: "violet" },
    { label: "Low stock", value: "38", note: "Replenish", icon: "shield", tone: "orange" },
  ],
  units: [
    { label: "Units of measure", value: "18", note: "Configured units", icon: "app-grid", tone: "blue" },
    { label: "Base units", value: "6", note: "Core inventory units", icon: "check", tone: "mint" },
    { label: "Conversions", value: "34", note: "Validated formulas", icon: "document", tone: "violet" },
    { label: "Products mapped", value: "1,284", note: "Full coverage", icon: "shield", tone: "orange" },
  ],
  attributes: [
    { label: "Attributes", value: "64", note: "Reusable fields", icon: "app-grid", tone: "blue" },
    { label: "Required", value: "22", note: "Validation rules", icon: "shield", tone: "mint" },
    { label: "Option sets", value: "18", note: "Dropdown values", icon: "document", tone: "violet" },
    { label: "Mapped products", value: "1,284", note: "All catalog", icon: "check", tone: "orange" },
  ],
  grades: [
    { label: "Grades", value: "9", note: "Defined standards", icon: "app-grid", tone: "blue" },
    { label: "Food contact", value: "3", note: "Approved grades", icon: "check", tone: "mint" },
    { label: "Export grades", value: "4", note: "Qualified", icon: "document", tone: "violet" },
    { label: "Review due", value: "1", note: "Specification audit", icon: "clock", tone: "orange" },
  ],
  colors: [
    { label: "Colors", value: "42", note: "Approved palette", icon: "app-grid", tone: "blue" },
    { label: "Custom shades", value: "18", note: "Customer-specific", icon: "document", tone: "mint" },
    { label: "Mapped SKUs", value: "2,904", note: "Color variants", icon: "check", tone: "violet" },
    { label: "Pending match", value: "5", note: "Lab approval", icon: "clock", tone: "orange" },
  ],
  sizes: [
    { label: "Size values", value: "86", note: "Across categories", icon: "app-grid", tone: "blue" },
    { label: "Capacity ranges", value: "24", note: "Volume / weight", icon: "document", tone: "mint" },
    { label: "Dimensional", value: "44", note: "Length / diameter", icon: "check", tone: "violet" },
    { label: "Unmapped", value: "2", note: "Need review", icon: "clock", tone: "orange" },
  ],
  packaging: [
    { label: "Configurations", value: "142", note: "Active pack plans", icon: "app-grid", tone: "blue" },
    { label: "Carton styles", value: "18", note: "Approved", icon: "document", tone: "mint" },
    { label: "Pallet patterns", value: "26", note: "Loading standards", icon: "check", tone: "violet" },
    { label: "Review due", value: "4", note: "Packing validation", icon: "clock", tone: "orange" },
  ],
  barcodes: [
    { label: "Assigned barcodes", value: "3,214", note: "SKU coverage", icon: "app-grid", tone: "blue" },
    { label: "Missing codes", value: "46", note: "Action needed", icon: "clock", tone: "mint" },
    { label: "Printed today", value: "1,840", note: "Labels issued", icon: "document", tone: "violet" },
    { label: "Scan success", value: "99.8%", note: "Last 30 days", icon: "check", tone: "orange" },
  ],
  qrcodes: [
    { label: "QR-enabled SKUs", value: "1,126", note: "Digital traceability", icon: "app-grid", tone: "blue" },
    { label: "Scans this month", value: "28.4K", note: "Across channels", icon: "check", tone: "mint" },
    { label: "Active links", value: "1,118", note: "Published", icon: "document", tone: "violet" },
    { label: "Expired", value: "8", note: "Need renewal", icon: "clock", tone: "orange" },
  ],
  pricing: [
    { label: "Priced products", value: "1,284", note: "All catalog", icon: "app-grid", tone: "blue" },
    { label: "Price lists", value: "6", note: "Sales channels", icon: "document", tone: "mint" },
    { label: "Updates pending", value: "12", note: "Awaiting approval", icon: "clock", tone: "violet" },
    { label: "Gross margin", value: "23.6%", note: "Average", icon: "check", tone: "orange" },
  ],
  customerPricing: [
    { label: "Price agreements", value: "184", note: "Active contracts", icon: "app-grid", tone: "blue" },
    { label: "Customers", value: "42", note: "Negotiated rates", icon: "people", tone: "mint" },
    { label: "Expiring soon", value: "8", note: "Next 30 days", icon: "clock", tone: "violet" },
    { label: "Approved", value: "176", note: "Current", icon: "check", tone: "orange" },
  ],
  suppliers: [
    { label: "Supplier mappings", value: "324", note: "Product links", icon: "app-grid", tone: "blue" },
    { label: "Suppliers", value: "68", note: "Approved", icon: "people", tone: "mint" },
    { label: "Preferred", value: "48", note: "Primary source", icon: "check", tone: "violet" },
    { label: "Review due", value: "7", note: "Qualification", icon: "clock", tone: "orange" },
  ],
  batches: [
    { label: "Open batches", value: "126", note: "In inventory", icon: "app-grid", tone: "blue" },
    { label: "Released", value: "108", note: "QA approved", icon: "check", tone: "mint" },
    { label: "Under review", value: "14", note: "Awaiting QC", icon: "clock", tone: "violet" },
    { label: "Blocked", value: "4", note: "Hold stock", icon: "shield", tone: "orange" },
  ],
  lots: [
    { label: "Tracked lots", value: "486", note: "Current inventory", icon: "app-grid", tone: "blue" },
    { label: "Available", value: "412", note: "Released stock", icon: "check", tone: "mint" },
    { label: "Reserved", value: "58", note: "Sales allocation", icon: "document", tone: "violet" },
    { label: "Quarantine", value: "16", note: "Quality hold", icon: "shield", tone: "orange" },
  ],
  status: [
    { label: "Active", value: "1,231", note: "Available for trade", icon: "check", tone: "blue" },
    { label: "Draft", value: "41", note: "In preparation", icon: "document", tone: "mint" },
    { label: "Under review", value: "12", note: "Approval queue", icon: "clock", tone: "violet" },
    { label: "Archived", value: "28", note: "Historical records", icon: "app-grid", tone: "orange" },
  ],
  imports: [
    { label: "Imported items", value: "146", note: "Catalog products", icon: "app-grid", tone: "blue" },
    { label: "Shipments open", value: "8", note: "Inbound", icon: "document", tone: "mint" },
    { label: "HS codes mapped", value: "142", note: "97% coverage", icon: "check", tone: "violet" },
    { label: "Customs review", value: "4", note: "Classification check", icon: "clock", tone: "orange" },
  ],
  upload: [
    { label: "Rows in file", value: "250", note: "Current upload", icon: "document", tone: "blue" },
    { label: "Validated", value: "238", note: "Ready to import", icon: "check", tone: "mint" },
    { label: "Warnings", value: "9", note: "Need review", icon: "clock", tone: "violet" },
    { label: "Errors", value: "3", note: "Must fix", icon: "shield", tone: "orange" },
  ],
  history: [
    { label: "Changes today", value: "68", note: "All product updates", icon: "clock", tone: "blue" },
    { label: "Price revisions", value: "12", note: "Last 7 days", icon: "document", tone: "mint" },
    { label: "Specification edits", value: "7", note: "Approval tracked", icon: "shield", tone: "violet" },
    { label: "Approved changes", value: "61", note: "Published", icon: "check", tone: "orange" },
  ],
};

export const subcategories = [
  ["Beverage Bottles", "PET Bottles", "SUB-001", "108", "Active"],
  ["Edible Oil Bottles", "PET Bottles", "SUB-002", "46", "Active"],
  ["Chemical Cans", "Industrial Containers", "SUB-003", "68", "Active"],
  ["Food Containers", "Food Packaging", "SUB-004", "132", "Active"],
  ["Woven Sacks", "Woven Packaging", "SUB-005", "96", "Active"],
  ["Stretch Film", "Flexible Films", "SUB-006", "74", "Active"],
  ["Film Rolls", "Flexible Films", "SUB-007", "98", "Active"],
  ["Pipe Fittings", "Pipe & Fittings", "SUB-008", "42", "Review"],
];

export const units = [
  ["Pieces", "pcs", "Count", "pcs", "1", "Active"], ["Carton", "ctn", "Count", "pcs", "100 pcs", "Active"],
  ["Kilogram", "kg", "Weight", "kg", "1", "Active"], ["Gram", "g", "Weight", "kg", "0.001 kg", "Active"],
  ["Liter", "L", "Volume", "L", "1", "Active"], ["Milliliter", "ml", "Volume", "L", "0.001 L", "Active"],
  ["Roll", "roll", "Packaging", "roll", "1", "Active"], ["Pallet", "pallet", "Logistics", "pcs", "2,400 pcs", "Review"],
];

export const grades = [
  ["Food Grade A", "GRD-001", "PET / PP", "Food contact certified", "318", "Active"],
  ["Industrial A", "GRD-002", "HDPE / PP", "Premium industrial", "246", "Active"],
  ["Export Premium", "GRD-003", "PET / HDPE", "Export tolerance", "174", "Active"],
  ["Recycled Grade", "GRD-004", "rPET / rHDPE", "Post-consumer blend", "116", "Active"],
  ["Utility Grade", "GRD-005", "PP / PE", "Standard utility", "208", "Active"],
  ["Medical Contact", "GRD-006", "PP", "Controlled specification", "42", "Review"],
];

export const sizes = [
  ["500 ml", "500 milliliters", "PET Bottles", "Pieces", "108", "Active"], ["1 L", "1 liter", "Food Packaging", "Pieces", "94", "Active"],
  ["5 L", "5 liters", "Chemical Cans", "Pieces", "68", "Active"], ["25 kg", "25 kilograms", "Woven Sacks", "Sack", "96", "Active"],
  ["28 mm", "28 millimeters", "Closures & Caps", "Pieces", "66", "Active"], ["60 L", "60 liters", "Storage Crates", "Pieces", "32", "Active"],
  ["200 L", "200 liters", "Industrial Drums", "Pieces", "18", "Active"],
];

export const colors = [
  ["Transparent", "CLR-001 · 612 SKUs", "#eef5f8"], ["Royal Blue", "BLU-014 · 384 SKUs", "#0668d7"],
  ["Natural White", "WHT-003 · 328 SKUs", "#f5f4ef"], ["Amber", "AMB-002 · 246 SKUs", "#ba6626"],
  ["Jet Black", "BLK-001 · 224 SKUs", "#202b3a"], ["Leaf Green", "GRN-009 · 196 SKUs", "#2eb86c"],
  ["Signal Red", "RED-004 · 142 SKUs", "#dc3d4d"], ["Lemon Yellow", "YLW-006 · 86 SKUs", "#f7cc32"],
];

export const productAttributes = [
  ["Material", "PET · PP · HDPE · LDPE · PVC", "Select field"], ["Capacity", "250 ml · 500 ml · 1 L · 5 L", "Numeric field"],
  ["Color", "Clear · Amber · Blue · White", "Select field"], ["Neck finish", "28 mm PCO · 38 mm", "Select field"],
  ["Food grade", "Approved · Not applicable", "Boolean field"], ["Wall thickness", "0.8 mm · 1.2 mm · Custom", "Numeric field"],
];

export const brands = [
  ["Delta Polymer", "Company brand", "416 products · Active", "/products/pet-bottle.png"],
  ["Bengal Flexipack", "Company brand", "228 products · Active", "/products/woven-sack.png"],
  ["Prime PET", "Company brand", "186 products · Active", "/products/pet-preform.png"],
  ["FreshPack", "Customer brand", "74 products · Active", "/products/food-container.png"],
  ["IndusCan", "Customer brand", "56 products · Active", "/products/chemical-can.png"],
  ["PolyHome", "Customer brand", "48 products · Active", "/products/molded-chair.png"],
];
