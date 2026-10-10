import type { IconName } from "@/components/icons";
import { materials, type Material } from "@/components/procurement/procurement-data";

export type ImportScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36;
export type ImportTone = "blue" | "mint" | "violet" | "orange";
export type ImportMetric = { label: string; value: string; note: string; icon: IconName; tone: ImportTone };
export type ImportHeader = { breadcrumb: string; title: string; description: string; action?: string; href?: string; icon?: IconName; secondary?: boolean };
export type ImportRequest = { code: string; material: Material; supplier: string; country: string; needed: string; value: string; status: string };
export type ProformaInvoice = { code: string; request: string; material: Material; supplier: string; issued: string; expires: string; value: string; status: string };
export type LetterOfCredit = { code: string; pi: string; material: Material; bank: string; opened: string; expiry: string; value: string; status: string };
export type Shipment = { code: string; material: Material; origin: string; destination: string; vessel: string; container: string; eta: string; value: string; status: string };
export type ContainerRecord = { code: string; shipment: string; material: Material; size: string; seal: string; weight: string; location: string; status: string };

export const importHeaders: Record<ImportScreen, ImportHeader> = {
  1: { breadcrumb: "Import management / Overview", title: "Import dashboard", description: "Track overseas purchasing, letters of credit, shipments and landed cost.", action: "New import request", href: "/imports/requests/new" },
  2: { breadcrumb: "Import management / Requests", title: "Import request", description: "Plan overseas material requirements and route them for approval.", action: "Create import request", href: "/imports/requests/new" },
  3: { breadcrumb: "Import management / Requests", title: "Import request details", description: "Review demand, budget and sourcing readiness before issuing a PI.", action: "Create PI", icon: "plus" },
  4: { breadcrumb: "Import management / Suppliers", title: "Import supplier", description: "Manage qualified overseas vendors, regions and trade documentation.", action: "Add overseas supplier" },
  5: { breadcrumb: "Import management / Proforma invoices", title: "Import PI list", description: "Monitor supplier offers, validity and approval status.", action: "Create PI", href: "/imports/proforma-invoices/new" },
  6: { breadcrumb: "Import management / Proforma invoices / New", title: "Create proforma invoice", description: "Record supplier commercial terms against an approved import request.", action: "Save proforma invoice", icon: "check" },
  7: { breadcrumb: "Import management / Proforma invoices", title: "PI details", description: "Review commercial terms and prepare the letter of credit.", action: "Open LC", icon: "plus" },
  8: { breadcrumb: "Import management / Letters of credit", title: "Letter of credit list", description: "Track LC exposure, bank processing and document status.", action: "Create LC", href: "/imports/letters-of-credit/new" },
  9: { breadcrumb: "Import management / Letters of credit / New", title: "Create letter of credit", description: "Prepare bank instructions against an approved proforma invoice.", action: "Submit LC for approval", icon: "check" },
  10: { breadcrumb: "Import management / Letters of credit", title: "LC details", description: "Review instrument terms, bank progress and shipping conditions.", action: "Request amendment", icon: "document" },
  11: { breadcrumb: "Import management / LC amendments", title: "LC amendment", description: "Record requested changes and route them through bank approval.", action: "Submit amendment", icon: "check" },
  12: { breadcrumb: "Import management / LC approval", title: "LC approval", description: "Complete compliance and financial checks before bank submission.", action: "Approve LC", icon: "check" },
  13: { breadcrumb: "Import management / Shipments", title: "Shipment list", description: "Monitor import cargo from booking through factory delivery.", action: "Create shipment", href: "/imports/shipments/new" },
  14: { breadcrumb: "Import management / Shipments / New", title: "Create shipment", description: "Register carrier, route, container and cargo information.", action: "Save shipment", icon: "check" },
  15: { breadcrumb: "Import management / Shipments", title: "Shipment details", description: "Track vessel milestones, cargo and import documents.", action: "Track vessel", icon: "search", secondary: true },
  16: { breadcrumb: "Import management / Containers", title: "Container list", description: "Track container position, release and delivery status.", action: "Add container" },
  17: { breadcrumb: "Import management / Containers", title: "Container details", description: "Review movement events, seals and delivery planning.", action: "Download gate pass", icon: "download", secondary: true },
  18: { breadcrumb: "Import management / Documents", title: "Bill of lading", description: "Review the carrier transport document and cargo particulars.", action: "Download PDF", icon: "download", secondary: true },
  19: { breadcrumb: "Import management / Documents", title: "Commercial invoice", description: "Review supplier pricing, invoice totals and banking references.", action: "Download PDF", icon: "download", secondary: true },
  20: { breadcrumb: "Import management / Documents", title: "Packing list", description: "Review package count, gross weight and cargo marks.", action: "Download PDF", icon: "download", secondary: true },
  21: { breadcrumb: "Import management / Documents", title: "Certificate of origin", description: "Verify origin declaration and chamber endorsement.", action: "Download PDF", icon: "download", secondary: true },
  22: { breadcrumb: "Import management / Documents", title: "Insurance certificate", description: "Review insured value, voyage coverage and claims contact.", action: "Download PDF", icon: "download", secondary: true },
  23: { breadcrumb: "Import management / Freight", title: "Freight management", description: "Manage carrier bookings, routes, rates and transit performance.", action: "New freight booking" },
  24: { breadcrumb: "Import management / Agents", title: "C&F agent", description: "Manage clearing agents, port assignments and service performance.", action: "Add C&F agent" },
  25: { breadcrumb: "Import management / Customs", title: "Customs declaration", description: "Prepare bill of entry values, tariff codes and supporting files.", action: "Submit declaration", icon: "check" },
  26: { breadcrumb: "Import management / Customs", title: "Customs duty", description: "Review assessable value, tariff computation and payment status." },
  27: { breadcrumb: "Import management / Tax", title: "VAT & tax", description: "Calculate import VAT, advance tax and settlement amounts." },
  28: { breadcrumb: "Import management / Charges", title: "Port charges", description: "Track terminal, storage and release charges for import containers." },
  29: { breadcrumb: "Import management / Charges", title: "Clearing charges", description: "Review C&F service invoices and clearance-related expenses." },
  30: { breadcrumb: "Import management / Expenses", title: "Import expense", description: "Consolidate duties, taxes, freight, port and bank charges." },
  31: { breadcrumb: "Import management / Landed cost", title: "Landed cost calculation", description: "Build the final received cost from CIF value and local charges." },
  32: { breadcrumb: "Import management / Landed cost", title: "Landed cost allocation", description: "Allocate shipment cost across lots and material receipts.", action: "Post allocation", icon: "check" },
  33: { breadcrumb: "Import management / Documents", title: "Import document center", description: "Control shipment files, verification and missing documents.", action: "Upload document" },
  34: { breadcrumb: "Import management / Payments", title: "Import payment", description: "Track LC margin, bank charges and supplier settlement.", action: "Create payment instruction", icon: "check" },
  35: { breadcrumb: "Import management / Analytics", title: "Import analytics", description: "Analyze spend, clearance performance and landed cost variance.", action: "Export report", icon: "download", secondary: true },
  36: { breadcrumb: "Import management / Requests / New", title: "Create import request", description: "Raise an overseas material requirement and route it for approval.", action: "Submit request", icon: "check" },
};

const metric = (label: string, value: string, note: string, icon: IconName, tone: ImportTone): ImportMetric => ({ label, value, note, icon, tone });

export const importMetrics: Record<string, ImportMetric[]> = {
  dashboard: [metric("Active imports", "24", "Across 6 companies", "document", "blue"), metric("Open LC value", "$1.84M", "11 active LCs", "building", "mint"), metric("Containers in transit", "18", "Across 5 routes", "hierarchy", "violet"), metric("Duty pending", "৳8.6M", "3 assessments", "shield", "orange")],
  requests: [metric("Total requests", "38", "Current cycle", "document", "blue"), metric("Approved", "24", "Ready for PI", "check", "mint"), metric("Under review", "9", "Awaiting approval", "clock", "violet"), metric("Urgent", "5", "Production priority", "shield", "orange")],
  suppliers: [metric("Overseas suppliers", "42", "Across 12 countries", "people", "blue"), metric("Qualified", "36", "Approved to import", "check", "mint"), metric("Under review", "4", "Compliance checks", "clock", "violet"), metric("Docs expiring", "3", "Next 30 days", "document", "orange")],
  pi: [metric("Active PI", "19", "Current cycle", "document", "blue"), metric("Awaiting approval", "4", "Manager review", "clock", "mint"), metric("Total PI value", "$684K", "Open commitments", "app-grid", "violet"), metric("Expiring soon", "2", "Within 7 days", "shield", "orange")],
  lc: [metric("Open LCs", "11", "Bank instruments", "document", "blue"), metric("Total LC value", "$1.84M", "Current exposure", "building", "mint"), metric("Awaiting approval", "2", "Finance action", "clock", "violet"), metric("Expiring in 30d", "3", "Shipment priority", "shield", "orange")],
  lcApproval: [metric("Pending approval", "2", "Compliance queue", "clock", "blue"), metric("LC under review", "$25,500", "LC-2026-0042", "document", "mint"), metric("Cash margin", "$2,550", "10% secured", "building", "violet"), metric("Compliance", "Passed", "Documents checked", "shield", "orange")],
  shipments: [metric("Active shipments", "18", "All routes", "hierarchy", "blue"), metric("On water", "9", "In transit", "clock", "mint"), metric("At port", "5", "Clearance underway", "building", "violet"), metric("Delivered", "4", "This month", "check", "orange")],
  containers: [metric("Containers", "31", "Active records", "app-grid", "blue"), metric("On water", "18", "In transit", "hierarchy", "mint"), metric("At port", "8", "Clearance queue", "clock", "violet"), metric("Released", "5", "Factory delivery", "check", "orange")],
  freight: [metric("Active bookings", "18", "5 trade lanes", "hierarchy", "blue"), metric("Freight booked", "$64,800", "Current quarter", "document", "mint"), metric("Avg transit", "18d", "Port to port", "clock", "violet"), metric("On-time", "94%", "Carrier performance", "check", "orange")],
  agents: [metric("Active agents", "8", "3 ports", "people", "blue"), metric("Open assignments", "16", "In clearance", "document", "mint"), metric("At port", "5", "Priority files", "clock", "violet"), metric("Avg clearance", "3.2d", "Last 90 days", "check", "orange")],
  duty: [metric("CIF assessable", "৳3.336M", "BOE-2026-0184", "document", "blue"), metric("Customs duty", "৳166,800", "5% tariff", "shield", "mint"), metric("YTD duty", "৳42.8M", "All imports", "app-grid", "violet"), metric("Pending", "3", "Assessments", "clock", "orange")],
  tax: [metric("VAT base", "৳3.503M", "CIF plus duty", "document", "blue"), metric("Import VAT", "৳525,420", "15%", "shield", "mint"), metric("Advance tax", "৳70,056", "2%", "clock", "violet"), metric("Tax payable", "৳595,476", "Pending settlement", "app-grid", "orange")],
  port: [metric("Port charges", "৳72,000", "Current shipment", "building", "blue"), metric("Invoices", "4", "Verified", "document", "mint"), metric("Free time", "7d", "2 days remaining", "clock", "violet"), metric("At-port containers", "8", "Across terminals", "app-grid", "orange")],
  clearing: [metric("Clearing cost", "৳58,000", "Current shipment", "document", "blue"), metric("Open files", "16", "With C&F agents", "people", "mint"), metric("Bills pending", "3", "Finance review", "clock", "violet"), metric("Avg / container", "৳54K", "Quarter average", "app-grid", "orange")],
  expenses: [metric("Cost lines", "8", "Current shipment", "document", "blue"), metric("Duty / tax / local", "৳901,276", "Accrued", "app-grid", "mint"), metric("Approved", "5", "Ready to post", "check", "violet"), metric("Pending", "2", "Need documents", "clock", "orange")],
  landed: [metric("CIF value", "৳3,336,000", "Converted at 130.82", "document", "blue"), metric("Duty & tax", "৳762,276", "Statutory cost", "shield", "mint"), metric("Local charges", "৳139,000", "Port, C&F and bank", "app-grid", "violet"), metric("Landed total", "৳4,237,276", "৳169.49 / kg", "check", "orange")],
  documents: [metric("Documents", "126", "Across active imports", "document", "blue"), metric("Verified", "108", "Accepted", "check", "mint"), metric("Pending", "12", "Under review", "clock", "violet"), metric("Missing", "6", "Action required", "shield", "orange")],
  payment: [metric("LC face value", "$25,500", "Bank liability", "document", "blue"), metric("Cash margin", "$2,550", "10% deposited", "building", "mint"), metric("Bank charges", "৳9,000", "Booked", "app-grid", "violet"), metric("Supplier balance", "$25,500", "At sight", "clock", "orange")],
  analytics: [metric("YTD import value", "$8.42M", "All companies", "app-grid", "blue"), metric("Containers", "142", "Received YTD", "hierarchy", "mint"), metric("Avg clearance", "3.2d", "Down 0.6 day", "clock", "violet"), metric("Cost variance", "-1.6%", "Vs standard", "check", "orange")],
};

const suppliers = ["Guangzhou PolyResin", "SinoPolymer Co.", "Gulf Petrochem FZE", "ColorLink Specialties", "IndoVinyl Chemicals", "EuroPack Polymers"];
const countries = ["China", "China", "UAE", "India", "India", "Germany"];

export const importRequests: ImportRequest[] = materials.map((material, index) => ({
  code: `IMP-REQ-2026-${String(72 + index).padStart(4, "0")}`,
  material,
  supplier: suppliers[index],
  country: countries[index],
  needed: ["30 Oct 2026", "04 Nov 2026", "01 Nov 2026", "26 Oct 2026", "10 Nov 2026", "08 Nov 2026"][index],
  value: ["$25,500", "$19,600", "$18,900", "$8,880", "$11,400", "$17,100"][index],
  status: ["Approved", "Review", "Approved", "Urgent", "Draft", "Review"][index],
}));

export const proformaInvoices: ProformaInvoice[] = materials.slice(0, 5).map((material, index) => ({
  code: `PI-2026-${String(38 + index).padStart(4, "0")}`,
  request: importRequests[index].code,
  material,
  supplier: suppliers[index],
  issued: `${String(2 + index).padStart(2, "0")} Oct 2026`,
  expires: `${String(17 + index * 2).padStart(2, "0")} Oct 2026`,
  value: importRequests[index].value,
  status: ["Approved", "Review", "Approved", "Expiring", "Draft"][index],
}));

export const lettersOfCredit: LetterOfCredit[] = proformaInvoices.map((pi, index) => ({
  code: `LC-2026-${String(42 + index).padStart(4, "0")}`,
  pi: pi.code,
  material: pi.material,
  bank: ["Eastern Bank PLC", "City Bank PLC", "BRAC Bank PLC", "Prime Bank PLC", "Eastern Bank PLC"][index],
  opened: `${String(5 + index).padStart(2, "0")} Oct 2026`,
  expiry: `${String(28 - index).padStart(2, "0")} Nov 2026`,
  value: pi.value,
  status: ["Open", "Bank review", "Approved", "Pending", "Open"][index],
}));

export const shipments: Shipment[] = materials.slice(0, 5).map((material, index) => ({
  code: `IMP-SHP-2026-${String(24 + index).padStart(4, "0")}`,
  material,
  origin: ["Shanghai", "Ningbo", "Jebel Ali", "Nhava Sheva", "Mundra"][index],
  destination: "Chattogram",
  vessel: ["Ever Glory / EG-1026E", "COSCO Star / CS-811", "Maersk Nile / MN-74", "MSC Asha / MA-311", "CMA CGM Pearl / CP-92"][index],
  container: ["TCLU 482913-7", "MSKU 771204-1", "TEMU 304812-9", "CAIU 998201-5", "MEDU 519923-2"][index],
  eta: ["22 Oct 2026", "27 Oct 2026", "25 Oct 2026", "19 Oct 2026", "04 Nov 2026"][index],
  value: importRequests[index].value,
  status: ["On water", "Booked", "At port", "Clearing", "On water"][index],
}));

export const containers: ContainerRecord[] = shipments.map((shipment, index) => ({
  code: shipment.container,
  shipment: shipment.code,
  material: shipment.material,
  size: ["40ft High Cube", "40ft Standard", "20ft Standard", "20ft Standard", "40ft High Cube"][index],
  seal: `SL-${String(92044 + index * 117)}`,
  weight: ["25,480 kg", "20,620 kg", "18,540 kg", "2,610 kg", "12,360 kg"][index],
  location: ["Bay of Bengal", "Singapore", "Chattogram Port", "CFS Yard", "Indian Ocean"][index],
  status: shipment.status,
}));

export const getRequest = (code?: string) => importRequests.find((item) => item.code === code) ?? importRequests[0];
export const getPI = (code?: string) => proformaInvoices.find((item) => item.code === code) ?? proformaInvoices[0];
export const getLC = (code?: string) => lettersOfCredit.find((item) => item.code === code) ?? lettersOfCredit[0];
export const getShipment = (code?: string) => shipments.find((item) => item.code === code) ?? shipments[0];
export const getContainer = (code?: string) => containers.find((item) => item.code === code) ?? containers[0];
