import type { IconName } from "@/components/icons";

export interface NavigationGroup {
  label: string;
  icon: IconName;
  children: string[];
}

export interface Metric {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone: "blue" | "mint" | "violet" | "orange" | "rose";
}

export interface Branch {
  id: number;
  initials: string;
  name: string;
  company: string;
  location: string;
  team: string;
  type: string;
  status: "Active";
  tone: "violet" | "mint" | "lilac";
}

export const navigationGroups: NavigationGroup[] = [
  {
    label: "Organization",
    icon: "building",
    children: [
      "Companies",
      "Branches",
      "Factories",
      "Departments",
      "Designations",
      "Fiscal Years",
      "Financial Periods",
      "System Configuration",
      "Audit Logs",
    ],
  },
  {
    label: "Users & Access",
    icon: "lock",
    children: ["Users", "Roles", "Permission Matrix", "Module Permissions", "Session History", "Activity Log"],
  },
  {
    label: "Products & Master Data",
    icon: "app-grid",
    children: [
      "Products", "Categories", "Sub-Categories", "Brands", "Variants", "SKUs", "Units", "Attributes",
      "Grades", "Colors", "Sizes", "Specifications", "Packaging", "Barcode / QR", "Price Lists",
      "Product Batches", "Product History",
    ],
  },
  {
    label: "Raw Materials",
    icon: "document",
    children: [
      "Raw Material Dashboard", "Raw Materials", "Polymer", "PP", "PE", "HDPE", "LDPE", "PET", "PVC", "ABS",
      "Masterbatch", "Additives", "Recycled Materials", "Material Grades", "Specifications", "Material Batches",
      "Material Lots", "Supplier Mapping", "Consumption Analysis",
    ],
  },
  {
    label: "BOM & Recipes",
    icon: "document",
    children: [
      "BOM Dashboard", "BOM List", "Create BOM", "BOM Versions", "BOM Approval", "Production Recipes",
      "Material Ratios", "Additive Formula", "Color Formula", "Packaging BOM", "By-products", "Wastage Standards",
      "Cost Calculation", "BOM History",
    ],
  },
  {
    label: "Procurement",
    icon: "hierarchy",
    children: [
      "Procurement Dashboard", "Suppliers", "Supplier Evaluation", "Purchase Requisition", "RFQ",
      "Supplier Quotations", "Quotation Comparison", "Purchase Orders", "PO Approval", "Goods Receive / GRN",
      "Purchase Returns", "Supplier Bills", "Supplier Payments", "Purchase Analytics",
    ],
  },
  {
    label: "Import",
    icon: "document",
    children: [
      "Import Dashboard", "Import Requests", "Import Suppliers", "Proforma Invoices", "Letters of Credit",
      "LC Amendments", "Shipments", "Containers", "Bill of Lading", "Commercial Invoices", "Packing Lists",
      "Certificate of Origin", "Insurance", "Freight", "C&F Agents", "Customs", "Duties & Taxes", "Port Charges",
      "Clearing Charges", "Import Expenses", "Landed Cost", "Cost Allocation", "Import Payments", "Import Documents",
    ],
  },
  {
    label: "Production",
    icon: "factory",
    children: [
      "Production Dashboard", "Production Orders", "Production Planning", "Production Schedule", "Production Calendar",
      "Material Requirements", "Material Issue", "Material Return", "Production Batches", "Production Entry",
      "Production Progress", "WIP", "Finished Goods", "By-products", "Scrap", "Rework", "Production QC",
      "Rejection", "Production Cost", "Production Variance", "Production Closing", "Production Analytics",
    ],
  },
  {
    label: "Planning & MRP",
    icon: "sitemap",
    children: [
      "Planning Dashboard", "Demand Forecast", "Sales Demand", "Production Requirements", "MRP", "Material Shortage",
      "Purchase Recommendations", "Production Recommendations", "Capacity Planning", "Machine Capacity",
      "Workforce Capacity", "Production Scheduling", "Shift Planning", "Machine Allocation", "Production Priority",
      "Planning Approval", "Scenarios", "Planning Reports",
    ],
  },
  {
    label: "Machines",
    icon: "gear",
    children: [
      "Machine Dashboard", "Machines", "Machine Category", "Machine Capacity", "Machine Allocation", "Runtime",
      "Machine Utilization", "Downtime", "Breakdown List", "Breakdown Details", "Maintenance", "Maintenance Schedule", "Machine Cost", "Machine OEE",
      "Performance", "Machine History",
    ],
  },
  {
    label: "Molds",
    icon: "gear",
    children: [
      "Mold Dashboard", "Molds", "Mold Types", "Cavities", "Mold Allocation", "Mold Usage", "Mold Life",
      "Mold Maintenance", "Mold Repair", "Mold Cost", "Mold History", "Mold Performance",
    ],
  },
  {
    label: "Warehouse & Inventory",
    icon: "building",
    children: [
      "Inventory Dashboard", "Warehouses", "Zones", "Bins", "Stock Overview", "Raw Material Stock", "WIP Stock",
      "Finished Goods", "Packaging Stock", "Spare Parts", "Scrap Stock", "Stock Receive", "Stock Issue",
      "Stock Transfer", "Stock Adjustment", "Stock Count", "Physical Inventory", "Batch Tracking", "Lot Tracking",
      "Stock Ledger", "Stock Valuation", "Reorder Levels", "Low Stock", "Dead Stock", "Inventory Aging",
    ],
  },
  {
    label: "Quality Control",
    icon: "shield",
    children: [
      "QC Dashboard", "Quality Masters", "Test Parameters", "Inspection Plans", "Incoming Inspection",
      "Raw Material QC", "Sample Management", "Lab Tests", "Test Results", "In-Process QC", "Production QC",
      "Finished Goods QC", "Final Inspection", "QC Approval", "QC Rejection", "QC Hold", "QC Release", "Defects",
      "Rework", "Customer Complaints", "Supplier Quality", "Quality Certificates", "COA", "QC Analytics",
    ],
  },
  {
    label: "Scrap & Recycling",
    icon: "hierarchy",
    children: [
      "Recycling Dashboard", "Scrap", "Scrap Categories", "Scrap Warehouse", "Scrap Transfer", "Scrap Sales",
      "Recycled Materials", "Recycling Batches", "Recycling Production", "Recycled Stock", "Scrap Reuse",
      "Scrap Costing", "Scrap Loss Analysis", "Recycling Reports",
    ],
  },
  {
    label: "CRM & Customers",
    icon: "people",
    children: [
      "CRM Dashboard", "Customers", "Contacts", "Customer Categories", "Credit Limits", "Customer Price Lists",
      "Leads", "Opportunities", "Follow-ups", "Communications", "Complaints", "Customer Documents",
      "Customer Analytics",
    ],
  },
  {
    label: "Sales",
    icon: "document",
    children: [
      "Sales Dashboard", "Quotations", "Sales Orders", "Order Approval", "Delivery Planning", "Delivery Challans",
      "Sales Invoices", "Sales Returns", "Credit Notes", "Customer Payments", "Outstanding", "Sales Commission",
      "Sales Targets", "Sales Achievement", "Sales Profitability", "Sales Analytics",
    ],
  },
  {
    label: "Export",
    icon: "arrow-right",
    children: [
      "Export Dashboard", "Export Inquiries", "Export Quotations", "Export Orders", "Buyers", "Sales Contracts",
      "Proforma Invoices", "Export LC", "EXP", "Commercial Invoices", "Packing Lists", "Certificate of Origin",
      "Insurance", "Shipments", "Containers", "Bill of Lading", "Freight", "Customs", "Port", "Export Expenses",
      "Export Costing", "Profitability", "Shipment Tracking", "Export Receivables", "Export Documents",
    ],
  },
  {
    label: "Costing",
    icon: "document",
    children: [
      "Costing Dashboard", "Standard Cost", "Actual Cost", "Material Cost", "Machine Cost", "Labor Cost",
      "Factory Overhead", "Packaging Cost", "Landed Cost", "Export Cost", "Batch Cost", "Cost Sheets",
      "Cost Comparison", "Cost Variance", "Margin Analysis", "Profitability",
    ],
  },
  {
    label: "Maintenance",
    icon: "gear",
    children: [
      "Maintenance Dashboard", "Assets", "Maintenance Requests", "Work Orders", "Preventive Maintenance",
      "Corrective Maintenance", "Breakdown", "Technician Assignment", "Maintenance Schedule", "Spare Parts",
      "Spare Parts Issue", "Maintenance Cost", "Maintenance History", "MTBF", "MTTR", "Maintenance Analytics",
    ],
  },
  {
    label: "Logistics",
    icon: "hierarchy",
    children: [
      "Logistics Dashboard", "Vehicles", "Drivers", "Delivery Assignment", "Delivery Schedule", "Routes",
      "Shipment Tracking", "Delivery Status", "Proof of Delivery", "Transport Cost", "Logistics Analytics",
    ],
  },
  {
    label: "Accounting & Finance",
    icon: "calendar",
    children: [
      "Finance Dashboard", "Chart of Accounts", "General Ledger", "Journal Entries", "Cash Management",
      "Bank Management", "Bank Reconciliation", "Accounts Receivable", "Customer Ledger", "Accounts Payable",
      "Supplier Ledger", "Expenses", "Income", "Cost Centers", "Budgets", "VAT", "Tax", "Fixed Assets",
      "Depreciation", "Trial Balance", "Profit & Loss", "Balance Sheet", "Cash Flow", "Financial Closing",
      "Finance Analytics",
    ],
  },
  {
    label: "HR & Payroll",
    icon: "people",
    children: [
      "HR Dashboard", "Employees", "Departments", "Designations", "Attendance", "Shifts", "Leave", "Overtime",
      "Salary Structure", "Payroll", "Bonus", "Employee Loans", "Performance", "Employee Documents", "HR Analytics",
    ],
  },
  {
    label: "Documents",
    icon: "document",
    children: [
      "Document Dashboard", "All Documents", "Upload Document", "Categories", "Approvals", "Versions", "Expiry",
      "Search", "History",
    ],
  },
  {
    label: "Approvals & Notifications",
    icon: "bell",
    children: [
      "Approval Dashboard", "Pending Approvals", "Approval History", "Notification Center", "Notification Details",
      "Alerts", "Workflow Configuration",
    ],
  },
  {
    label: "Business Intelligence",
    icon: "app-grid",
    children: [
      "Executive Dashboard", "Sales Analytics", "Purchase Analytics", "Production Analytics", "Inventory Analytics",
      "Import Analytics", "Export Analytics", "Finance Analytics", "Profitability", "OEE Analytics", "QC Analytics",
      "Wastage Analytics", "Recycling Analytics", "Customer Analytics", "Supplier Analytics", "KPI Dashboard",
    ],
  },
  {
    label: "Reports & MIS",
    icon: "document",
    children: [
      "Report Dashboard", "Production Reports", "Material Consumption", "Wastage Reports", "Stock Reports",
      "Inventory Aging", "Purchase Reports", "Supplier Reports", "Sales Reports", "Customer Reports", "Import Reports",
      "Landed Cost Reports", "Export Reports", "Shipment Reports", "QC Reports", "Scrap Reports", "Recycling Reports",
      "Machine Reports", "Maintenance Reports", "Costing Reports", "Financial Reports", "Management MIS",
    ],
  },
];

export const metrics: Metric[] = [
  { label: "Total companies", value: "8", note: "6 active entities", icon: "building", tone: "blue" },
  { label: "Total branches", value: "18", note: "Across 5 regions", icon: "hierarchy", tone: "mint" },
  { label: "Factories", value: "11", note: "9 operational", icon: "factory", tone: "violet" },
  { label: "Departments", value: "24", note: "21 verified", icon: "department", tone: "orange" },
  { label: "Employees", value: "3,421", note: "Across all units", icon: "document", tone: "rose" },
];

export const branches: Branch[] = [
  { id: 1, initials: "HO", name: "Head Office", company: "Delta Polymer Industries", location: "Dhaka", team: "48 employees", type: "Corporate", status: "Active", tone: "violet" },
  { id: 2, initials: "GP", name: "Gazipur Plant Office", company: "Delta Polymer Industries", location: "Gazipur", team: "172 employees", type: "Factory", status: "Active", tone: "mint" },
  { id: 3, initials: "CE", name: "Chattogram Export Office", company: "Delta Polymer Industries", location: "Chattogram", team: "24 employees", type: "Export", status: "Active", tone: "lilac" },
  { id: 4, initials: "NP", name: "Narayanganj Production Unit", company: "Delta Polymer Industries", location: "Narayanganj", team: "116 employees", type: "Factory", status: "Active", tone: "mint" },
  { id: 5, initials: "BO", name: "Bogura Regional Office", company: "Delta Polymer Industries", location: "Bogura", team: "31 employees", type: "Regional", status: "Active", tone: "violet" },
];

export const chartLocations = [
  { name: "Dhaka", branches: 82, factories: 53, employees: 70 },
  { name: "Gazipur", branches: 65, factories: 80, employees: 61 },
  { name: "Chattogram", branches: 56, factories: 44, employees: 66 },
  { name: "Narayanganj", branches: 45, factories: 62, employees: 50 },
];
