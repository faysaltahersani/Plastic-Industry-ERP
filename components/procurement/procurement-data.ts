import type { IconName } from "@/components/icons";

export type ProcurementScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25;
export type ProcurementTone = "blue" | "mint" | "violet" | "orange";

export type ProcurementHeader = { breadcrumb: string; title: string; description: string; action?: string; href?: string; icon?: IconName; secondary?: boolean };
export type ProcurementMetric = { label: string; value: string; note: string; icon: IconName; tone: ProcurementTone };
export type Supplier = { initials: string; name: string; code: string; region: string; category: string; location: string; rating: string; status: string; tone: ProcurementTone; contact: string; email: string; phone: string; payment: string };
export type Material = { name: string; code: string; quantity: string; unitPrice: string; amount: string };
export type Requisition = { code: string; material: Material; requestedBy: string; neededBy: string; value: string; status: string };
export type Rfq = { code: string; material: Material; source: string; suppliers: string; deadline: string; value: string; status: string };
export type PurchaseOrder = { code: string; material: Material; supplier: string; orderDate: string; due: string; value: string; status: string };

export const procurementHeaders: Record<ProcurementScreen, ProcurementHeader> = {
  1: { breadcrumb: "Supplier & procurement / Overview", title: "Procurement dashboard", description: "Track sourcing requests, purchase orders, receipts and supplier risk.", action: "Create purchase order", href: "/procurement/purchase-orders/new" },
  2: { breadcrumb: "Supplier & procurement / Suppliers", title: "Supplier list", description: "Manage approved vendors, qualification and sourcing categories.", action: "Add supplier", href: "/procurement/suppliers/new" },
  3: { breadcrumb: "Supplier & procurement / Suppliers", title: "Add supplier", description: "Create a vendor master record with tax, banking and category details.", action: "Create supplier", icon: "check" },
  4: { breadcrumb: "Supplier & procurement / Suppliers", title: "Supplier details", description: "Review vendor profile, performance and approved materials.", action: "Edit supplier", icon: "gear" },
  5: { breadcrumb: "Supplier & procurement / Evaluation", title: "Supplier evaluation", description: "Assess quality, delivery, commercial terms and responsiveness.", action: "Submit review", icon: "check" },
  6: { breadcrumb: "Supplier & procurement / Documents", title: "Supplier documents", description: "Track qualification files, tax certificates and expiry dates.", action: "Upload document" },
  7: { breadcrumb: "Supplier & procurement / Requisitions", title: "Purchase requisition", description: "Review material demand raised by factories and planning teams.", action: "Create PR", href: "/procurement/requisitions/new" },
  8: { breadcrumb: "Supplier & procurement / Requisitions", title: "Create PR", description: "Request raw materials against production need and reorder targets.", action: "Submit PR", icon: "check" },
  9: { breadcrumb: "Supplier & procurement / Requisitions", title: "PR details", description: "Review request lines, budget and authorization history.", action: "Create RFQ", href: "/procurement/rfqs/new" },
  10: { breadcrumb: "Supplier & procurement / RFQs", title: "RFQ list", description: "Invite suppliers to quote against approved material requirements.", action: "Create RFQ", href: "/procurement/rfqs/new" },
  11: { breadcrumb: "Supplier & procurement / RFQs", title: "Create RFQ", description: "Send a structured quotation request to qualified suppliers.", action: "Issue RFQ", icon: "check" },
  12: { breadcrumb: "Supplier & procurement / RFQs", title: "RFQ details", description: "Review invited suppliers, response status and technical terms.", action: "Compare quotations", icon: "app-grid" },
  13: { breadcrumb: "Supplier & procurement / Quotation", title: "Supplier quotation", description: "Review a supplier offer with price, lead time and commercial terms.", action: "Compare quotes", icon: "app-grid" },
  14: { breadcrumb: "Supplier & procurement / Comparison", title: "Quotation comparison", description: "Compare compliant offers by price, delivery and supplier performance.", action: "Recommend award", icon: "check" },
  15: { breadcrumb: "Supplier & procurement / Approvals", title: "Purchase approval", description: "Approve sourcing decisions based on budget and policy thresholds.", action: "Approval policy", icon: "gear", secondary: true },
  16: { breadcrumb: "Supplier & procurement / Orders", title: "Purchase order list", description: "Monitor issued orders, delivery schedules and remaining quantities.", action: "Create PO", href: "/procurement/purchase-orders/new" },
  17: { breadcrumb: "Supplier & procurement / Orders", title: "Create PO", description: "Issue an approved purchase order with delivery and payment terms.", action: "Submit PO", icon: "check" },
  18: { breadcrumb: "Supplier & procurement / Orders", title: "PO details", description: "Review purchase commitments, delivery terms and fulfillment.", action: "Download PO", icon: "download", secondary: true },
  19: { breadcrumb: "Supplier & procurement / Orders", title: "PO approval", description: "Complete final order checks before dispatch to the supplier.", action: "Approve PO", icon: "check" },
  20: { breadcrumb: "Supplier & procurement / Receiving", title: "Goods receive", description: "Record delivered materials against purchase orders and QC intake.", action: "Post GRN", icon: "check" },
  21: { breadcrumb: "Supplier & procurement / Receiving", title: "GRN details", description: "Review material receipt, lot creation and quality release.", action: "Download GRN", icon: "download", secondary: true },
  22: { breadcrumb: "Supplier & procurement / Returns", title: "Purchase return", description: "Return rejected or surplus material with supplier authorization.", action: "Create return" },
  23: { breadcrumb: "Supplier & procurement / Bills", title: "Supplier bill", description: "Match invoice, PO and GRN before booking supplier liability.", action: "Record supplier bill" },
  24: { breadcrumb: "Supplier & procurement / Payments", title: "Supplier payment", description: "Schedule and record payment against approved supplier bills.", action: "Schedule payment", icon: "check" },
  25: { breadcrumb: "Supplier & procurement / Analytics", title: "Purchase analytics", description: "Analyze spend, supplier concentration and sourcing performance.", action: "Export report", icon: "download", secondary: true },
};

const metric = (label: string, value: string, note: string, icon: IconName, tone: ProcurementTone): ProcurementMetric => ({ label, value, note, icon, tone });

export const procurementMetrics: Record<string, ProcurementMetric[]> = {
  dashboard: [metric("Open requisitions", "24", "Awaiting sourcing", "document", "blue"), metric("Active POs", "38", "In progress", "check", "mint"), metric("Pending approvals", "7", "Manager action", "clock", "violet"), metric("Month spend", "৳ 42.8M", "Across 6 companies", "app-grid", "orange")],
  suppliers: [metric("Suppliers", "68", "Across all regions", "people", "blue"), metric("Approved", "59", "Available for PO", "check", "mint"), metric("Under review", "6", "Qualification", "clock", "violet"), metric("Inactive", "3", "Archived", "shield", "orange")],
  evaluation: [metric("Overall rating", "4.8 / 5", "Eastern Resin Imports", "check", "blue"), metric("On-time delivery", "98%", "Last 12 months", "clock", "mint"), metric("QC acceptance", "99.1%", "Received lots", "shield", "violet"), metric("Open actions", "1", "Minor improvement", "document", "orange")],
  documents: [metric("Documents", "184", "Supplier records", "document", "blue"), metric("Current", "171", "Verified", "check", "mint"), metric("Expiring soon", "8", "Next 30 days", "clock", "violet"), metric("Expired", "5", "Supplier action", "shield", "orange")],
  requisitions: [metric("Open PRs", "24", "Needs sourcing", "document", "blue"), metric("Approved", "16", "Ready for RFQ", "check", "mint"), metric("Draft", "5", "Being prepared", "app-grid", "violet"), metric("Urgent", "3", "Production risk", "clock", "orange")],
  rfqs: [metric("Open RFQs", "12", "Awaiting quotes", "document", "blue"), metric("Responses", "31", "Supplier offers", "check", "mint"), metric("Due this week", "5", "Follow up", "clock", "violet"), metric("Awarded", "8", "This month", "app-grid", "orange")],
  comparison: [metric("Quotes received", "3", "RFQ-2026-0058", "document", "blue"), metric("Best compliant rate", "৳ 142/kg", "Eastern Resin", "check", "mint"), metric("Fastest delivery", "7 days", "Bengal Polymer", "clock", "violet"), metric("Recommended", "Eastern Resin", "Score 92 / 100", "shield", "orange")],
  approvals: [metric("Pending items", "7", "Needs decision", "clock", "blue"), metric("High value", "3", "Above ৳ 2M", "shield", "mint"), metric("Approved today", "4", "Ready for PO", "check", "violet"), metric("Avg. cycle", "1.2 days", "Last 30 days", "app-grid", "orange")],
  orders: [metric("Open POs", "38", "Awaiting receipt", "document", "blue"), metric("Part received", "11", "Balance outstanding", "clock", "mint"), metric("Received", "42", "This month", "check", "violet"), metric("Order value", "৳ 62.4M", "Open commitment", "app-grid", "orange")],
  poApproval: [metric("PO pending", "5", "Final authorization", "clock", "blue"), metric("This PO", "৳ 3.81M", "Incl. VAT", "app-grid", "mint"), metric("Budget headroom", "৳ 8.4M", "Factory materials", "check", "violet"), metric("Risk status", "Low", "Supplier qualified", "shield", "orange")],
  receiving: [metric("Receipts today", "8", "Across warehouses", "document", "blue"), metric("Delivered weight", "68.2 t", "Total material", "check", "mint"), metric("QC pending", "3", "Inspection queue", "clock", "violet"), metric("Variance", "0.4%", "Against PO", "check", "orange")],
  returns: [metric("Open returns", "6", "Awaiting pickup", "document", "blue"), metric("QC rejects", "3", "Quality reasons", "shield", "mint"), metric("Value at risk", "৳ 0.86M", "Pending credit", "clock", "violet"), metric("Resolved", "18", "This quarter", "check", "orange")],
  bills: [metric("Bills pending", "14", "Awaiting match", "document", "blue"), metric("Matched", "42", "This month", "check", "mint"), metric("Exceptions", "3", "Need resolution", "shield", "violet"), metric("Payables", "৳ 28.4M", "Open balance", "app-grid", "orange")],
  payments: [metric("Payments due", "৳ 8.6M", "Next 7 days", "clock", "blue"), metric("Scheduled", "৳ 5.2M", "This week", "document", "mint"), metric("Paid this month", "৳ 31.4M", "Supplier settlements", "check", "violet"), metric("Overdue bills", "2", "Finance attention", "shield", "orange")],
  analytics: [metric("YTD purchase spend", "৳ 486M", "All companies", "app-grid", "blue"), metric("Savings achieved", "৳ 18.4M", "Vs. budget", "check", "mint"), metric("On-time delivery", "94.6%", "Supplier average", "clock", "violet"), metric("QC acceptance", "98.1%", "Material lots", "shield", "orange")],
};

export const suppliers: Supplier[] = [
  { initials: "ER", name: "Eastern Resin Imports", code: "SUP-001", region: "Dhaka", category: "PET / specialty polymer", location: "Dhaka", rating: "4.8 / 5", status: "Active", tone: "blue", contact: "Imran Haque", email: "procurement@easternresin.com.bd", phone: "+880 1711 820 456", payment: "Net 30 days" },
  { initials: "BP", name: "Bengal Polymer Trading", code: "SUP-002", region: "Dhaka", category: "PP / PE polymers", location: "Dhaka", rating: "4.7 / 5", status: "Active", tone: "mint", contact: "Rafiq Hasan", email: "sales@bengalpolymer.com.bd", phone: "+880 1812 650 440", payment: "Net 15 days" },
  { initials: "GP", name: "Gulf Polymer FZE", code: "SUP-003", region: "UAE", category: "PE resin", location: "UAE", rating: "4.5 / 5", status: "Active", tone: "violet", contact: "Omar Rahman", email: "export@gulfpolymer.ae", phone: "+971 4 555 0188", payment: "Advance 30%" },
  { initials: "CC", name: "ColorChem BD", code: "SUP-004", region: "Gazipur", category: "Masterbatch / pigment", location: "Gazipur", rating: "4.6 / 5", status: "Active", tone: "orange", contact: "Shafiq Alam", email: "orders@colorchem.com.bd", phone: "+880 1715 335 020", payment: "Net 30 days" },
  { initials: "IV", name: "Indo Vinyl Ltd.", code: "SUP-005", region: "India", category: "PVC resin", location: "India", rating: "4.4 / 5", status: "Active", tone: "blue", contact: "Rajiv Kumar", email: "exports@indovinyl.in", phone: "+91 22 4455 8021", payment: "LC at sight" },
  { initials: "SE", name: "Seoul Engineering Resin", code: "SUP-006", region: "South Korea", category: "ABS engineering resin", location: "South Korea", rating: "4.2 / 5", status: "Review", tone: "mint", contact: "Min-jun Park", email: "global@seoulresin.kr", phone: "+82 2 440 8221", payment: "Net 45 days" },
  { initials: "GC", name: "GreenCycle Plastics", code: "SUP-007", region: "Chattogram", category: "Recycled feedstock", location: "Chattogram", rating: "4.3 / 5", status: "Active", tone: "violet", contact: "Nadim Chowdhury", email: "supply@greencycle.com.bd", phone: "+880 1818 420 550", payment: "Net 30 days" },
  { initials: "PA", name: "Prime Additives Ltd.", code: "SUP-008", region: "Narayanganj", category: "Additives / fillers", location: "Narayanganj", rating: "4.1 / 5", status: "Active", tone: "orange", contact: "Maliha Akter", email: "sales@primeadditives.com.bd", phone: "+880 1708 541 210", payment: "Net 30 days" },
];

export const materials: Material[] = [
  { name: "PET Bottle Grade Resin", code: "RM-PET-004", quantity: "25,000 kg", unitPrice: "৳ 145 / kg", amount: "৳ 3,625,000" },
  { name: "PP Homopolymer Resin", code: "RM-PP-001", quantity: "20,000 kg", unitPrice: "৳ 132 / kg", amount: "৳ 2,640,000" },
  { name: "HDPE Blow Grade", code: "RM-PE-003", quantity: "18,000 kg", unitPrice: "৳ 126 / kg", amount: "৳ 2,268,000" },
  { name: "Blue Masterbatch MB-214", code: "RM-MB-007", quantity: "2,400 kg", unitPrice: "৳ 298 / kg", amount: "৳ 715,200" },
  { name: "PVC Suspension Resin K67", code: "RM-PVC-005", quantity: "12,000 kg", unitPrice: "৳ 104 / kg", amount: "৳ 1,248,000" },
  { name: "LDPE Film Grade", code: "RM-PE-002", quantity: "15,000 kg", unitPrice: "৳ 118 / kg", amount: "৳ 1,770,000" },
];

export const requisitions: Requisition[] = materials.map((material, index) => ({ code: `PR-2026-${String(94 + index).padStart(4, "0")}`, material, requestedBy: ["Gazipur Production", "Narayanganj Plant", "Gazipur Production", "Color Lab", "Pipe Factory", "Film Plant"][index], neededBy: ["18 Oct 2026", "20 Oct 2026", "21 Oct 2026", "16 Oct 2026", "25 Oct 2026", "24 Oct 2026"][index], value: material.amount, status: ["Approved", "Approved", "Review", "Urgent", "Draft", "Approved"][index] }));
export const rfqs: Rfq[] = materials.map((material, index) => ({ code: `RFQ-2026-${String(58 + index).padStart(4, "0")}`, material, source: requisitions[index].code, suppliers: `${[3,4,3,2,3,3][index]} invited`, deadline: `${12 + index} Oct 2026`, value: ["৳ 3.63M", "৳ 2.64M", "৳ 2.27M", "৳ 0.72M", "৳ 1.25M", "৳ 1.77M"][index], status: ["Open", "Open", "Responses", "Urgent", "Draft", "Open"][index] }));
export const purchaseOrders: PurchaseOrder[] = materials.map((material, index) => ({ code: `PO-2026-${String(148 + index).padStart(4, "0")}`, material, supplier: ["Eastern Resin Imports", "Bengal Polymer Trading", "Gulf Polymer FZE", "ColorChem BD", "Indo Vinyl Ltd.", "Gulf Polymer FZE"][index], orderDate: `${String(8 - Math.min(index, 4)).padStart(2, "0")} Oct 2026`, due: ["18 Oct 2026", "20 Oct 2026", "25 Oct 2026", "14 Oct 2026", "23 Oct 2026", "19 Oct 2026"][index], value: ["৳ 3,806,250", "৳ 2,772,000", "৳ 2,381,400", "৳ 750,960", "৳ 1,310,400", "৳ 1,858,500"][index], status: ["Issued", "Issued", "Part received", "Issued", "Issued", "Review"][index] }));

export const supplierDocuments = [
  [suppliers[0], "Trade license", "TL-2026-19882", "01 Jan 2026", "31 Dec 2026", "Current"],
  [suppliers[0], "Tax certificate", "TIN-40725833", "01 Jul 2026", "30 Jun 2027", "Current"],
  [suppliers[1], "Trade license", "TL-2026-18810", "01 Jan 2026", "31 Dec 2026", "Current"],
  [suppliers[2], "Import registration", "IRC-33028", "02 Feb 2026", "31 Oct 2026", "Expiring"],
  [suppliers[3], "QA certification", "ISO-9001-CC", "15 Mar 2026", "14 Mar 2027", "Current"],
  [suppliers[4], "Bank verification", "BV-2026-118", "20 Jan 2026", "20 Jan 2027", "Current"],
  [suppliers[5], "Factory audit", "AUD-2025-74", "01 Oct 2025", "30 Sep 2026", "Expired"],
] as const;

export const purchaseReturns = [
  ["PRT-2026-0028", materials[0], "Eastern Resin Imports", "GRN-2026-0184", "100 kg", "QC sample variance", "Credit pending"],
  ["PRT-2026-0029", materials[2], "Gulf Polymer FZE", "GRN-2026-0176", "420 kg", "Damaged bags", "Pickup scheduled"],
  ["PRT-2026-0030", materials[3], "ColorChem BD", "GRN-2026-0171", "75 kg", "Shade deviation", "Under review"],
  ["PRT-2026-0031", materials[4], "Indo Vinyl Ltd.", "GRN-2026-0168", "250 kg", "Moisture above limit", "Credit pending"],
  ["PRT-2026-0032", materials[1], "Bengal Polymer Trading", "GRN-2026-0160", "120 kg", "Surplus", "Closed"],
] as const;
