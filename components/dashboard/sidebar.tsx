"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons";
import { navigationGroups } from "./dashboard-data";

interface SidebarProps {
  section?: "products" | "materials" | "bom" | "procurement" | "imports" | "production" | "planning" | "machines" | "molds" | "warehouse" | "quality" | "scrap" | "crm" | "sales" | "exports" | "costing" | "maintenance" | "logistics" | "finance" | "hr" | "documents" | "approvals" | "bi" | "reports";
  mobileOpen: boolean;
  onClose: () => void;
  onAction: (message: string) => void;
}

const userAccessChildPaths: Record<string, string> = {
  Users: "/user-access/users",
  Roles: "/user-access/roles",
  "Permission Matrix": "/user-access/permission-matrix",
  "Module Permissions": "/user-access/module-permissions",
  "Session History": "/user-access/session-history",
  "Activity Log": "/user-access/activity-log",
};

const productChildPaths: Record<string, string> = {
  Overview: "/product-master",
  Products: "/products",
  Categories: "/product-categories",
  "Sub-categories": "/sub-categories",
  Brands: "/brands",
  "Product variants": "/product-variants",
  SKUs: "/skus",
  Units: "/units",
  "Product attributes": "/product-attributes",
  "Product grades": "/product-grades",
  "Product colors": "/product-colors",
  "Product sizes": "/product-sizes",
  "Product specification": "/product-specification",
  Packaging: "/packaging",
  Barcodes: "/barcodes",
  "QR codes": "/qr-codes",
  "Price lists": "/price-lists",
  "Customer pricing": "/customer-pricing",
  "Supplier mapping": "/product-supplier-mapping",
  "Cost history": "/product-cost-history",
  "Product batches": "/product-batches",
  "Product lots": "/product-lots",
  "Product status": "/product-status",
  "Product import": "/product-import",
  "Bulk upload": "/product-import/bulk",
  "Product history": "/product-history",
};

const productRoutePrefixes = [
  "/product-master",
  "/products",
  "/product-categories",
  "/sub-categories",
  "/brands",
  "/product-variants",
  "/skus",
  "/units",
  "/product-attributes",
  "/product-grades",
  "/product-colors",
  "/product-sizes",
  "/product-specification",
  "/packaging",
  "/barcodes",
  "/qr-codes",
  "/price-lists",
  "/customer-pricing",
  "/product-supplier-mapping",
  "/product-cost-history",
  "/product-batches",
  "/product-lots",
  "/product-status",
  "/product-import",
  "/product-history",
];

const rawMaterialChildPaths: Record<string, string> = {
  Overview: "/raw-materials",
  "Raw materials": "/raw-materials/materials",
  "Polymer management": "/raw-materials/polymers",
  "PP material": "/raw-materials/polymers/pp",
  "PE material": "/raw-materials/polymers/pe",
  "PET material": "/raw-materials/polymers/pet",
  "PVC material": "/raw-materials/polymers/pvc",
  "ABS material": "/raw-materials/polymers/abs",
  Masterbatch: "/raw-materials/masterbatch",
  Additives: "/raw-materials/additives",
  "Recycled material": "/raw-materials/recycled",
  "Material grade": "/raw-materials/grades",
  "Material specification": "/raw-materials/specifications",
  "Material batch": "/raw-materials/batches",
  "Material lot": "/raw-materials/lots",
  "Material supplier mapping": "/raw-materials/supplier-mapping",
  "Material price history": "/raw-materials/price-history",
  "Raw material consumption analysis": "/raw-materials/consumption-analysis",
};

const bomChildPaths: Record<string, string> = {
  Overview: "/bom-recipes",
  BOMs: "/bom-recipes/boms",
  Version: "/bom-recipes/versions",
  "BOM Approval": "/bom-recipes/approvals",
  Recipes: "/bom-recipes/recipes",
  Material: "/bom-recipes/material-ratios",
  "Additive Formula": "/bom-recipes/additive-formula",
  "Color Formula": "/bom-recipes/color-formula",
  "Packaging & By-products": "/bom-recipes/packaging",
  "By-product configuration": "/bom-recipes/by-products",
  Scrap: "/bom-recipes/wastage",
  "BOM cost calculation": "/bom-recipes/costing",
  History: "/bom-recipes/history",
};

const bomModuleChildPaths: Record<string, string> = {
  "BOM Dashboard": "/bom-recipes",
  "BOM List": "/bom-recipes/boms",
  "Create BOM": "/bom-recipes/boms/new",
  "BOM Versions": "/bom-recipes/versions",
  "BOM Approval": "/bom-recipes/approvals",
  "Production Recipes": "/bom-recipes/recipes",
  "Material Ratios": "/bom-recipes/material-ratios",
  "Additive Formula": "/bom-recipes/additive-formula",
  "Color Formula": "/bom-recipes/color-formula",
  "Packaging BOM": "/bom-recipes/packaging",
  "By-products": "/bom-recipes/by-products",
  "Wastage Standards": "/bom-recipes/wastage",
  "Cost Calculation": "/bom-recipes/costing",
  "BOM History": "/bom-recipes/history",
};

const procurementChildPaths: Record<string, string> = {
  Overview: "/procurement",
  Suppliers: "/procurement/suppliers",
  "Supplier Documents": "/procurement/supplier-documents",
  Requisitions: "/procurement/requisitions",
  "RFQ & Quotations": "/procurement/rfqs",
  Approvals: "/procurement/approvals",
  "Purchase Orders": "/procurement/purchase-orders",
  "Goods Receive": "/procurement/goods-receipts/new",
  "GRN Details": "/procurement/goods-receipts/GRN-2026-0184",
  "Purchase Returns": "/procurement/returns",
  "Supplier Bill": "/procurement/bills",
  "Supplier Payment": "/procurement/payments",
  Analytics: "/procurement/analytics",
};

const procurementModuleChildPaths: Record<string, string> = {
  "Procurement Dashboard": "/procurement",
  Overview: "/procurement",
  Suppliers: "/procurement/suppliers",
  "Supplier Evaluation": "/procurement/suppliers/SUP-001/evaluation",
  "Supplier Documents": "/procurement/supplier-documents",
  "Purchase Requisition": "/procurement/requisitions",
  Requisitions: "/procurement/requisitions",
  RFQ: "/procurement/rfqs",
  "RFQ & Quotations": "/procurement/rfqs",
  "Supplier Quotations": "/procurement/quotations",
  "Quotation Comparison": "/procurement/rfqs/RFQ-2026-0058/comparison",
  "Purchase Orders": "/procurement/purchase-orders",
  "PO Approval": "/procurement/approvals",
  Approvals: "/procurement/approvals",
  "Goods Receive / GRN": "/procurement/goods-receipts/new",
  "Goods Receive": "/procurement/goods-receipts/new",
  "GRN Details": "/procurement/goods-receipts/GRN-2026-0184",
  "Purchase Returns": "/procurement/returns",
  "Supplier Bills": "/procurement/bills",
  "Supplier Bill": "/procurement/bills",
  "Supplier Payments": "/procurement/payments",
  "Supplier Payment": "/procurement/payments",
  "Purchase Analytics": "/procurement/analytics",
  Analytics: "/procurement/analytics",
};

const importChildPaths: Record<string, string> = {
  Overview: "/imports",
  "Import requests": "/imports/requests",
  "Import suppliers": "/imports/suppliers",
  "Proforma invoices": "/imports/proforma-invoices",
  "Letters of credit": "/imports/letters-of-credit",
  "LC approval": "/imports/letters-of-credit/LC-2026-0042/approval",
  "Shipment list": "/imports/shipments",
  "Container list": "/imports/containers",
  "Bill of lading": "/imports/documents/bill-of-lading",
  "Commercial invoice": "/imports/documents/commercial-invoice",
  "Packing list": "/imports/documents/packing-list",
  "Certificate of origin": "/imports/documents/certificate-of-origin",
  "Insurance certificate": "/imports/documents/insurance-certificate",
  "Freight management": "/imports/freight",
  "C&F agents": "/imports/agents",
  "Customs declaration": "/imports/customs/declaration",
  "Customs duty": "/imports/customs/duty",
  "VAT & tax": "/imports/customs/tax",
  "Port charges": "/imports/charges/port",
  "Clearing charges": "/imports/charges/clearing",
  "Import expense": "/imports/expenses",
  "Landed cost calculation": "/imports/landed-cost",
  "Landed cost allocation": "/imports/landed-cost/allocation",
  "Document center": "/imports/documents",
  "Import payment": "/imports/payments",
  "Import analytics": "/imports/analytics",
};

// The dashboard uses the original module labels while Import Management uses
// the reference-screen labels above. Keep both sets wired to the same routes.
const importModuleChildPaths: Record<string, string> = {
  "Import Dashboard": "/imports",
  "Import Requests": "/imports/requests",
  "Import Suppliers": "/imports/suppliers",
  "Proforma Invoices": "/imports/proforma-invoices",
  "Letters of Credit": "/imports/letters-of-credit",
  "LC Amendments": "/imports/letters-of-credit/LC-2026-0042/amendment",
  Shipments: "/imports/shipments",
  Containers: "/imports/containers",
  "Bill of Lading": "/imports/documents/bill-of-lading",
  "Commercial Invoices": "/imports/documents/commercial-invoice",
  "Packing Lists": "/imports/documents/packing-list",
  "Certificate of Origin": "/imports/documents/certificate-of-origin",
  Insurance: "/imports/documents/insurance-certificate",
  Freight: "/imports/freight",
  "C&F Agents": "/imports/agents",
  Customs: "/imports/customs/declaration",
  "Duties & Taxes": "/imports/customs/duty",
  "Port Charges": "/imports/charges/port",
  "Clearing Charges": "/imports/charges/clearing",
  "Import Expenses": "/imports/expenses",
  "Landed Cost": "/imports/landed-cost",
  "Cost Allocation": "/imports/landed-cost/allocation",
  "Import Payments": "/imports/payments",
  "Import Documents": "/imports/documents",
};

const productionChildPaths: Record<string, string> = {
  Overview: "/production",
  "Production Orders": "/production/orders",
  "Schedule & Calendar": "/production/schedule",
  Materials: "/production/materials",
  "Batches & Entry": "/production/batches",
  "Progress & WIP": "/production/progress",
  "Finished Goods": "/production/finished-goods",
  "Scrap & Rework": "/production/scrap",
  "Quality Control": "/production/qc",
  Costing: "/production/costing",
  "Reports & Analytics": "/production/analytics",
};

const planningChildPaths: Record<string, string> = {
  "Planning Overview": "/planning",
  "Demand & Forecast": "/planning/forecast",
  "Material requirement": "/planning/materials",
  "Material shortage": "/planning/shortages",
  "MRP & Materials": "/planning/mrp",
  Recommendations: "/planning/recommendations/purchase",
  "Capacity Planning": "/planning/capacity",
  "Workforce capacity": "/planning/capacity/workforce",
  "Calendar & Schedule": "/planning/calendar",
  Schedule: "/planning/schedule",
  "Shifts & Allocation": "/planning/shifts",
  "Machine allocation": "/planning/allocation",
  "Priority & Approval": "/planning/priority",
  "Planning approval": "/planning/approval",
  "Scenarios & Variance": "/planning/scenarios",
  "Forecast vs actual": "/planning/reports/accuracy",
  "Material planning": "/planning/material-planning",
  "Planning variance": "/planning/variance",
  Reports: "/planning/reports",
};

const machineChildPaths: Record<string, string> = {
  Overview: "/machines",
  "Machine Master": "/machines/list",
  "Machine Category": "/machines/categories",
  "Capacity & Allocation": "/machines/capacity",
  "Machine Allocation": "/machines/allocation",
  "Runtime & Utilization": "/machines/runtime",
  "Machine Utilization": "/machines/utilization",
  "Downtime & Breakdown": "/machines/downtime",
  "Breakdown List": "/machines/breakdowns",
  "Breakdown Details": "/machines/breakdowns/BD-2026-0188",
  Maintenance: "/machines/maintenance",
  "Maintenance Schedule": "/machines/maintenance/schedule",
  "Cost & OEE": "/machines/cost",
  "Machine OEE": "/machines/oee",
  "Performance & History": "/machines/performance",
  "Machine History": "/machines/history",
  Analytics: "/machines/analytics",
};

const machineModuleChildPaths: Record<string, string> = {
  "Machine Dashboard": "/machines",
  Machines: "/machines/list",
  "Machine Category": "/machines/categories",
  "Machine Capacity": "/machines/capacity",
  "Machine Allocation": "/machines/allocation",
  Runtime: "/machines/runtime",
  "Machine Utilization": "/machines/utilization",
  Downtime: "/machines/downtime",
  "Breakdown List": "/machines/breakdowns",
  "Breakdown Details": "/machines/breakdowns/BD-2026-0188",
  Maintenance: "/machines/maintenance",
  "Maintenance Schedule": "/machines/maintenance/schedule",
  "Machine Cost": "/machines/cost",
  "Machine OEE": "/machines/oee",
  Performance: "/machines/performance",
  "Machine History": "/machines/history",
};

const moldChildPaths: Record<string, string> = {
  Overview: "/molds",
  "Mold master": "/molds/list",
  Classification: "/molds/types",
  Cavities: "/molds/cavities",
  Allocation: "/molds/allocation",
  Usage: "/molds/usage",
  Lifecycle: "/molds/lifecycle",
  Maintenance: "/molds/maintenance",
  Repair: "/molds/repair",
  Cost: "/molds/cost",
  History: "/molds/history",
  Performance: "/molds/performance",
  Analytics: "/molds/analytics",
};

const moldModuleChildPaths: Record<string, string> = {
  "Mold Dashboard": "/molds",
  Molds: "/molds/list",
  "Mold Types": "/molds/types",
  Cavities: "/molds/cavities",
  "Mold Allocation": "/molds/allocation",
  "Mold Usage": "/molds/usage",
  "Mold Life": "/molds/lifecycle",
  "Mold Maintenance": "/molds/maintenance",
  "Mold Repair": "/molds/repair",
  "Mold Cost": "/molds/cost",
  "Mold History": "/molds/history",
  "Mold Performance": "/molds/performance",
  Analytics: "/molds/analytics",
};

const warehouseChildPaths: Record<string, string> = {
  Overview: "/warehouse",
  "Warehouse master": "/warehouse/list",
  Locations: "/warehouse/zones",
  "Stock position": "/warehouse/stock",
  "Stock families": "/warehouse/stock/raw-material",
  Movements: "/warehouse/movements/receive",
  Counts: "/warehouse/counts/cycle",
  Traceability: "/warehouse/traceability/batches/PET-260930",
  Transactions: "/warehouse/transactions",
  Finance: "/warehouse/finance/valuation",
  Replenishment: "/warehouse/replenishment/reorder",
  Analytics: "/warehouse/analytics",
};

const warehouseModuleChildPaths: Record<string, string> = {
  "Inventory Dashboard": "/warehouse",
  Warehouses: "/warehouse/list",
  Zones: "/warehouse/zones",
  Bins: "/warehouse/bins",
  "Stock Overview": "/warehouse/stock",
  "Raw Material Stock": "/warehouse/stock/raw-material",
  "WIP Stock": "/warehouse/stock/wip",
  "Finished Goods": "/warehouse/stock/finished-goods",
  "Packaging Stock": "/warehouse/stock/packaging",
  "Spare Parts": "/warehouse/stock/spares",
  "Scrap Stock": "/warehouse/stock/scrap",
  "Stock Receive": "/warehouse/movements/receive",
  "Stock Issue": "/warehouse/movements/issue",
  "Stock Transfer": "/warehouse/movements/transfer/new",
  "Stock Adjustment": "/warehouse/movements/adjustment",
  "Stock Count": "/warehouse/counts/cycle",
  "Physical Inventory": "/warehouse/counts/physical",
  "Batch Tracking": "/warehouse/traceability/batches/PET-260930",
  "Lot Tracking": "/warehouse/traceability/lots/FG-PET-1006-A",
  "Serial Tracking": "/warehouse/traceability/serials",
  "Stock Ledger": "/warehouse/transactions",
  "Stock Valuation": "/warehouse/finance/valuation",
  "Reorder Levels": "/warehouse/replenishment/reorder",
  "Low Stock": "/warehouse/replenishment/low-stock",
  "Dead Stock": "/warehouse/replenishment/dead-stock",
  "Inventory Aging": "/warehouse/analytics/aging",
  "Inventory Analytics": "/warehouse/analytics",
};

const qualityChildPaths: Record<string, string> = {
  Overview: "/quality-control",
  Standards: "/quality-control/standards",
  "Test parameter": "/quality-control/parameters",
  Planning: "/quality-control/planning",
  "Incoming QC": "/quality-control/incoming",
  "Raw material QC": "/quality-control/incoming/material",
  Samples: "/quality-control/samples/QC-S-0418",
  "Sample collection": "/quality-control/samples/new",
  Laboratory: "/quality-control/laboratory",
  "Production checks": "/quality-control/production",
  "Finished goods": "/quality-control/finished-goods",
  Disposition: "/quality-control/approvals",
  "QC rejection": "/quality-control/rejections",
  "QC hold": "/quality-control/holds",
  "QC release": "/quality-control/releases/REL-2026-0116",
  Defects: "/quality-control/defects",
  "Defect category": "/quality-control/defects/categories",
  "Corrective action": "/quality-control/rework",
  Complaints: "/quality-control/complaints",
  "Supplier management": "/quality-control/suppliers",
  Certificates: "/quality-control/certificates",
  COA: "/quality-control/certificates/COA-2026-0116",
  History: "/quality-control/history",
  "Quality trend": "/quality-control/analytics/trend",
  Analytics: "/quality-control/analytics",
};

const scrapChildPaths: Record<string, string> = {
  Overview: "/scrap-recycling",
  "Scrap register": "/scrap-recycling/scrap",
  Capture: "/scrap-recycling/scrap/new",
  Classification: "/scrap-recycling/categories",
  Storage: "/scrap-recycling/warehouse",
  Movements: "/scrap-recycling/transfers/ST-2026-0064",
  Sales: "/scrap-recycling/sales",
  "Material master": "/scrap-recycling/materials",
  "Batch register": "/scrap-recycling/batches",
  Operations: "/scrap-recycling/production",
  Inventory: "/scrap-recycling/stock",
  "Reuse planning": "/scrap-recycling/reuse",
  Costing: "/scrap-recycling/costing",
  Analytics: "/scrap-recycling/analytics/loss",
  "Recycling efficiency": "/scrap-recycling/analytics/efficiency",
  Reports: "/scrap-recycling/reports",
};

const crmChildPaths: Record<string, string> = {
  Overview: "/crm",
  Accounts: "/crm/accounts",
  "New account": "/crm/new-account",
  "Customer 360": "/crm/customers/CUST-0012",
  People: "/crm/people",
  Segmentation: "/crm/segmentation",
  "Credit control": "/crm/credit-control",
  Pricing: "/crm/pricing",
  "Sales history": "/crm/sales-history",
  Payments: "/crm/payments",
  "Follow-ups": "/crm/follow-ups",
  Leads: "/crm/leads",
  Pipeline: "/crm/pipeline",
  "Service cases": "/crm/complaints",
  Communication: "/crm/communication",
  Documents: "/crm/documents",
  Profitability: "/crm/profitability",
  Analytics: "/crm/analytics",
};

const salesChildPaths: Record<string, string> = {
  Overview: "/sales",
  Quotations: "/sales/quotations",
  "Quote approval": "/sales/quotations/Q-2026-0927/approval",
  Orders: "/sales/orders",
  "Order approval": "/sales/orders/SO-2026-0891/approval",
  "Delivery plan": "/sales/delivery-plan",
  Challans: "/sales/challans",
  "Delivery details": "/sales/deliveries/DC-2026-0518",
  Invoices: "/sales/invoices",
  Returns: "/sales/returns",
  "Customer credits": "/sales/credits",
  Receipts: "/sales/receipts",
  Receivables: "/sales/receivables",
  Commission: "/sales/commission",
  Targets: "/sales/targets",
  Achievement: "/sales/achievement",
  Profitability: "/sales/profitability",
  Analytics: "/sales/analytics",
};

const exportChildPaths: Record<string, string> = {
  Overview: "/exports",
  Inquiries: "/exports/inquiries",
  Quotations: "/exports/quotations",
  Orders: "/exports/orders",
  "Order details": "/exports/orders/EO-2026-0074",
  Buyers: "/exports/buyers",
  "Buyer profile": "/exports/buyers/BUY-0042",
  Contract: "/exports/contract",
  Proforma: "/exports/proforma",
  "PI approval": "/exports/pi-approval",
  "Letters of credit": "/exports/letters-of-credit",
  "LC details": "/exports/letters-of-credit/LC-2026-0348",
  "EXP forms": "/exports/exp-forms",
  "Commercial invoice": "/exports/commercial-invoice",
  Packing: "/exports/packing",
  "Origin certificate": "/exports/origin-certificate",
  "Cargo coverage": "/exports/insurance",
  Shipments: "/exports/shipments",
  "Shipment details": "/exports/shipments/SHP-2026-0074",
  Containers: "/exports/containers",
  "Container details": "/exports/containers/CAXU-742183-4",
  "Ocean transport document": "/exports/bill-of-lading",
  Freight: "/exports/freight",
  "Freight details": "/exports/freight/BOOK-2026-118",
  "Customs documents": "/exports/customs-documents",
  Clearance: "/exports/clearance",
  "Port operations": "/exports/port-operations",
  Expenses: "/exports/expenses",
  Costing: "/exports/costing",
  Profitability: "/exports/profitability",
  Tracking: "/exports/tracking",
  Receivables: "/exports/receivables",
  "Document library": "/exports/documents",
  "Buyer receipts": "/exports/receipts",
  Analytics: "/exports/analytics",
};

const costingChildPaths: Record<string, string> = {
  Overview: "/costing",
  Standard: "/costing/standard",
  Actual: "/costing/actual",
  "Raw material": "/costing/raw-material",
  Machine: "/costing/machine",
  Labor: "/costing/labor",
  Overhead: "/costing/overhead",
  Packaging: "/costing/packaging",
  "Import landed": "/costing/import-landed",
  Export: "/costing/export",
  Batch: "/costing/batch",
  Products: "/costing/products",
  "Cost sheet": "/costing/cost-sheet",
  Comparison: "/costing/comparison",
  Variance: "/costing/variance",
  History: "/costing/history",
  Margins: "/costing/margins",
  "Product profit": "/costing/product-profit",
  Customers: "/costing/customers",
  Analytics: "/costing/analytics",
};

const maintenanceChildPaths: Record<string, string> = {
  Overview: "/maintenance",
  Assets: "/maintenance/assets",
  "Asset profile": "/maintenance/assets/IM-07",
  Requests: "/maintenance/requests",
  "Work orders": "/maintenance/work-orders",
  Preventive: "/maintenance/preventive",
  Corrective: "/maintenance/corrective",
  Breakdowns: "/maintenance/breakdowns",
  Technicians: "/maintenance/technicians",
  Schedule: "/maintenance/schedule",
  "Spare parts": "/maintenance/spare-parts",
  "Parts issue": "/maintenance/parts-issue",
  "Cost ledger": "/maintenance/cost-ledger",
  History: "/maintenance/history",
  Downtime: "/maintenance/downtime",
  MTBF: "/maintenance/mtbf",
  MTTR: "/maintenance/mttr",
  Analytics: "/maintenance/analytics",
};

const logisticsChildPaths: Record<string, string> = {
  Overview: "/logistics",
  Vehicles: "/logistics/vehicles",
  "Vehicle profile": "/logistics/vehicles/VH-2026-0042",
  Drivers: "/logistics/drivers",
  Assignment: "/logistics/assignment",
  Schedule: "/logistics/schedule",
  Routes: "/logistics/routes",
  Tracking: "/logistics/tracking",
  Status: "/logistics/status",
  POD: "/logistics/pod",
  "Transport cost": "/logistics/transport-cost",
  "Vehicle expense": "/logistics/vehicle-expense",
  History: "/logistics/history",
  Performance: "/logistics/performance",
  Analytics: "/logistics/analytics",
};

const financeChildPaths: Record<string, string> = {
  Overview: "/finance",
  "Chart of accounts": "/finance/chart-of-accounts",
  "Account details": "/finance/chart-of-accounts/1102",
  "Journal entry": "/finance/journals/new",
  "Journal details": "/finance/journals/JE-2026-0118",
  "Cash accounts": "/finance/cash/accounts",
  "Cash transactions": "/finance/cash/transactions/EXP-2026-0112",
  "Bank accounts": "/finance/banks/accounts",
  "Bank transactions": "/finance/banks/transactions/TRX-2026-0098",
  "Bank reconciliation": "/finance/banks/reconciliation",
  Receivables: "/finance/receivables",
  "Customer ledger": "/finance/receivables/customers/CUST-0012",
  "Customer payment": "/finance/receivables/payments/RCPT-2026-0214",
  Payables: "/finance/payables",
  "Supplier ledger": "/finance/payables/suppliers/SUP-001",
  "Supplier payment": "/finance/payables/payments/PAY-2026-0171",
  Expenses: "/finance/expenses",
  Income: "/finance/income",
  "Expense categories": "/finance/expense-categories",
  "Cost centers": "/finance/cost-centers",
  Budgets: "/finance/budgets",
  "Budget vs actual": "/finance/budgets/variance",
  VAT: "/finance/vat",
  "VAT transactions": "/finance/vat/transactions/VAT-2026-1008",
  Tax: "/finance/tax",
  "Tax transactions": "/finance/tax/transactions/TAX-2026-1008",
  "Fixed assets": "/finance/assets",
  Depreciation: "/finance/assets/FA-2026-0184/depreciation",
  "Trial balance": "/finance/trial-balance",
  "Profit & loss": "/finance/profit-loss",
  "Balance sheet": "/finance/balance-sheet",
  "Cash flow": "/finance/cash-flow",
  "General ledger": "/finance/general-ledger",
  Closing: "/finance/closing",
  Analytics: "/finance/analytics",
};

const hrChildPaths: Record<string, string> = {
  Overview: "/hr-payroll",
  Employees: "/hr-payroll/employees",
  "Add employee": "/hr-payroll/employees/new",
  "Employee details": "/hr-payroll/employees/EMP-0142",
  Departments: "/hr-payroll/departments",
  Designations: "/hr-payroll/designations",
  Attendance: "/hr-payroll/attendance",
  "Attendance details": "/hr-payroll/attendance/EMP-0142",
  Shifts: "/hr-payroll/shifts",
  Leave: "/hr-payroll/leave",
  "Leave approval": "/hr-payroll/leave/LV-2026-0394/approval",
  Overtime: "/hr-payroll/overtime",
  "Salary structure": "/hr-payroll/salary-structure",
  Payroll: "/hr-payroll/payroll",
  "Payroll details": "/hr-payroll/payroll/EMP-0142",
  Bonus: "/hr-payroll/bonus",
  "Employee loans": "/hr-payroll/loans",
  Performance: "/hr-payroll/performance",
  Documents: "/hr-payroll/documents",
  Analytics: "/hr-payroll/analytics",
};

const documentChildPaths: Record<string, string> = {
  Overview: "/documents",
  "Document list": "/documents/all",
  "Upload document": "/documents/upload",
  "Document details": "/documents/documents/DOC-2026-2487",
  Categories: "/documents/categories",
  Approval: "/documents/approvals/PI-2026-0074",
  Versions: "/documents/versions/PI-2026-0074",
  Expiry: "/documents/expiry",
  Search: "/documents/search",
  History: "/documents/history/PI-2026-0074",
};

const approvalChildPaths: Record<string, string> = {
  Overview: "/approvals",
  "Pending approvals": "/approvals/pending",
  "Approval details": "/approvals/details/PI-2026-0074",
  "Approval history": "/approvals/history",
  "Notification center": "/approvals/notifications",
  "Notification details": "/approvals/notifications/NTF-2026-0814",
  "Alert configuration": "/approvals/alerts",
  "Workflow configuration": "/approvals/workflows",
};

const biChildPaths: Record<string, string> = {
  Overview: "/bi",
  "Business overview": "/bi/overview",
  Sales: "/bi/sales",
  Purchase: "/bi/purchase",
  Production: "/bi/production",
  Inventory: "/bi/inventory",
  Import: "/bi/import",
  Export: "/bi/export",
  Finance: "/bi/finance",
  Profitability: "/bi/profitability",
  "Machine / OEE": "/bi/machine-oee",
  QC: "/bi/quality",
  Wastage: "/bi/wastage",
  Recycling: "/bi/recycling",
  Customer: "/bi/customers",
  Supplier: "/bi/suppliers",
  "Cash flow": "/bi/cash-flow",
  KPIs: "/bi/kpis",
};

const reportChildPaths: Record<string, string> = {
  Overview: "/reports",
  "Production report": "/reports/production",
  "Production efficiency": "/reports/production/efficiency",
  "Production wastage": "/reports/production/wastage",
  "Material consumption": "/reports/materials/consumption",
  "Material variance": "/reports/materials/variance",
  "Stock report": "/reports/stock",
  "Stock valuation": "/reports/stock/valuation",
  "Inventory aging": "/reports/inventory/aging",
  "Purchase report": "/reports/purchase",
  "Supplier performance": "/reports/suppliers/performance",
  "Sales report": "/reports/sales",
  "Customer sales": "/reports/sales/customers",
  "Sales return": "/reports/sales/returns",
  "Import report": "/reports/import",
  "Import cost": "/reports/import/cost",
  "Landed cost": "/reports/landed-cost",
  "Export report": "/reports/export",
  "Export shipment": "/reports/export/shipments",
  "Export profit": "/reports/export/profit",
  "QC report": "/reports/quality",
  "Scrap report": "/reports/scrap",
  "Recycling report": "/reports/recycling",
  "Machine performance": "/reports/machines/performance",
  "Maintenance report": "/reports/maintenance",
  "Costing report": "/reports/costing",
  "Financial report": "/reports/finance",
  "Management MIS": "/reports/management-mis",
};


function isImportChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/imports";
  if (label === "Import requests") return pathname === "/imports/requests";
  if (label === "Proforma invoices") return pathname === "/imports/proforma-invoices";
  if (label === "Letters of credit") return pathname === "/imports/letters-of-credit";
  if (label === "LC approval") return pathname.endsWith("/approval");
  if (label === "Shipment list") return pathname === "/imports/shipments";
  if (label === "Container list") return pathname === "/imports/containers";
  return pathname === (importChildPaths[label]?.split("?")[0]);
}

function isProductionChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/production";
  if (label === "Production Orders") return pathname.startsWith("/production/orders");
  if (label === "Schedule & Calendar") return pathname === "/production/schedule" || pathname === "/production/calendar";
  if (label === "Materials") return pathname.startsWith("/production/materials");
  if (label === "Batches & Entry") return pathname.startsWith("/production/batches") || pathname.startsWith("/production/entries");
  if (label === "Progress & WIP") return pathname === "/production/progress" || pathname.startsWith("/production/wip");
  if (label === "Finished Goods") return pathname === "/production/finished-goods" || pathname === "/production/by-products";
  if (label === "Scrap & Rework") return pathname === "/production/scrap" || pathname === "/production/rework";
  if (label === "Quality Control") return pathname === "/production/qc" || pathname === "/production/rejections" || pathname.startsWith("/production/adjustments");
  if (label === "Costing") return pathname.startsWith("/production/costing");
  if (label === "Reports & Analytics") return pathname.startsWith("/production/reports") || pathname === "/production/history" || pathname === "/production/closing" || pathname === "/production/analytics";
  return pathname === productionChildPaths[label];
}

function isPlanningChildActive(label: string, pathname: string) {
  if (label === "Planning Overview") return pathname === "/planning";
  if (label === "Demand & Forecast") return pathname === "/planning/forecast" || pathname === "/planning/demand" || pathname.startsWith("/planning/requirements");
  if (label === "Material requirement") return pathname === "/planning/materials";
  if (label === "Material shortage") return pathname === "/planning/shortages";
  if (label === "MRP & Materials") return pathname === "/planning/mrp" || pathname.startsWith("/planning/mrp/");
  if (label === "Recommendations") return pathname.startsWith("/planning/recommendations/");
  if (label === "Capacity Planning") return pathname === "/planning/capacity" || pathname === "/planning/capacity/machines" || pathname === "/planning/reports/utilization";
  if (label === "Workforce capacity") return pathname === "/planning/capacity/workforce";
  if (label === "Calendar & Schedule") return pathname === "/planning/calendar";
  if (label === "Schedule") return pathname === "/planning/schedule";
  if (label === "Shifts & Allocation") return pathname === "/planning/shifts";
  if (label === "Machine allocation") return pathname === "/planning/allocation";
  if (label === "Priority & Approval") return pathname === "/planning/priority";
  if (label === "Planning approval") return pathname === "/planning/approval";
  if (label === "Scenarios & Variance") return pathname === "/planning/scenarios";
  if (label === "Forecast vs actual") return pathname === "/planning/reports/accuracy";
  if (label === "Material planning") return pathname === "/planning/material-planning";
  if (label === "Planning variance") return pathname === "/planning/variance";
  if (label === "Reports") return pathname === "/planning/reports";
  return pathname === planningChildPaths[label];
}

function isMachineChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/machines";
  if (label === "Machine Master") return pathname === "/machines/list" || pathname === "/machines/new" || (/^\/machines\/[^/]+(?:\/edit)?$/.test(pathname) && !["capacity", "allocation", "runtime", "utilization", "downtime", "breakdowns", "maintenance", "cost", "oee", "performance", "history", "analytics", "categories"].includes(pathname.split("/")[2] ?? ""));
  if (label === "Machine Category") return pathname === "/machines/categories";
  if (label === "Capacity & Allocation") return pathname === "/machines/capacity";
  if (label === "Machine Allocation") return pathname === "/machines/allocation";
  if (label === "Runtime & Utilization") return pathname === "/machines/runtime";
  if (label === "Machine Utilization") return pathname === "/machines/utilization";
  if (label === "Downtime & Breakdown") return pathname === "/machines/downtime";
  if (label === "Breakdown List") return pathname === "/machines/breakdowns";
  if (label === "Breakdown Details") return pathname.startsWith("/machines/breakdowns/");
  if (label === "Maintenance") return pathname === "/machines/maintenance";
  if (label === "Maintenance Schedule") return pathname === "/machines/maintenance/schedule";
  if (label === "Cost & OEE") return pathname === "/machines/cost";
  if (label === "Machine OEE") return pathname === "/machines/oee";
  if (label === "Performance & History") return pathname === "/machines/performance";
  if (label === "Machine History") return pathname === "/machines/history";
  if (label === "Analytics") return pathname === "/machines/analytics";
  return pathname === machineChildPaths[label];
}

function isMoldChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/molds";
  if (label === "Mold master") return pathname === "/molds/list" || pathname === "/molds/new" || (/^\/molds\/[^/]+(?:\/edit)?$/.test(pathname) && !["types", "cavities", "allocation", "usage", "lifecycle", "maintenance", "repair", "cost", "history", "performance", "analytics"].includes(pathname.split("/")[2] ?? ""));
  return pathname === moldChildPaths[label];
}

function isWarehouseChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/warehouse";
  if (label === "Warehouse master") {
    return pathname === "/warehouse/list" || pathname === "/warehouse/new" || /^\/warehouse\/WH-[^/]+(?:\/edit)?$/.test(pathname);
  }
  if (label === "Locations") return pathname === "/warehouse/zones" || pathname === "/warehouse/bins";
  if (label === "Stock position") return pathname === "/warehouse/stock";
  if (label === "Stock families") return pathname.startsWith("/warehouse/stock/");
  if (label === "Movements") return pathname.startsWith("/warehouse/movements/");
  if (label === "Counts") return pathname.startsWith("/warehouse/counts/");
  if (label === "Traceability") return pathname.startsWith("/warehouse/traceability/");
  if (label === "Transactions") return pathname === "/warehouse/transactions";
  if (label === "Finance") return pathname.startsWith("/warehouse/finance/");
  if (label === "Replenishment") return pathname.startsWith("/warehouse/replenishment/");
  if (label === "Analytics") return pathname.startsWith("/warehouse/analytics");
  return pathname === warehouseChildPaths[label];
}

function isQualityChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/quality-control";
  if (label === "Standards") return pathname.startsWith("/quality-control/standards");
  if (label === "Test parameter") return pathname.startsWith("/quality-control/parameters");
  if (label === "Planning") return pathname.startsWith("/quality-control/planning");
  if (label === "Incoming QC") return pathname.startsWith("/quality-control/incoming") && !pathname.startsWith("/quality-control/incoming/material");
  if (label === "Raw material QC") return pathname.startsWith("/quality-control/incoming/material");
  if (label === "Samples") return pathname.startsWith("/quality-control/samples") && !pathname.startsWith("/quality-control/samples/new");
  if (label === "Sample collection") return pathname.startsWith("/quality-control/samples/new");
  if (label === "Laboratory") return pathname.startsWith("/quality-control/laboratory");
  if (label === "Production checks") return pathname.startsWith("/quality-control/production");
  if (label === "Finished goods") return pathname.startsWith("/quality-control/finished-goods");
  if (label === "Disposition") return pathname.startsWith("/quality-control/approvals");
  if (label === "QC rejection") return pathname.startsWith("/quality-control/rejections");
  if (label === "QC hold") return pathname.startsWith("/quality-control/holds");
  if (label === "QC release") return pathname.startsWith("/quality-control/releases");
  if (label === "Defects") return pathname.startsWith("/quality-control/defects") && !pathname.startsWith("/quality-control/defects/categories");
  if (label === "Defect category") return pathname.startsWith("/quality-control/defects/categories");
  if (label === "Corrective action") return pathname.startsWith("/quality-control/rework");
  if (label === "Complaints") return pathname.startsWith("/quality-control/complaints");
  if (label === "Supplier management") return pathname.startsWith("/quality-control/suppliers");
  if (label === "Certificates") return pathname.startsWith("/quality-control/certificates") && !pathname.startsWith("/quality-control/certificates/COA");
  if (label === "COA") return pathname.startsWith("/quality-control/certificates/COA");
  if (label === "History") return pathname.startsWith("/quality-control/history");
  if (label === "Quality trend") return pathname.startsWith("/quality-control/analytics/trend");
  if (label === "Analytics") return pathname === "/quality-control/analytics";
  return pathname === qualityChildPaths[label];
}

function isScrapChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/scrap-recycling";
  if (label === "Scrap register") return pathname.startsWith("/scrap-recycling/scrap") && pathname !== "/scrap-recycling/scrap/new";
  if (label === "Capture") return pathname === "/scrap-recycling/scrap/new";
  if (label === "Classification") return pathname.startsWith("/scrap-recycling/categories");
  if (label === "Storage") return pathname.startsWith("/scrap-recycling/warehouse");
  if (label === "Movements") return pathname.startsWith("/scrap-recycling/transfers");
  if (label === "Sales") return pathname.startsWith("/scrap-recycling/sales");
  if (label === "Material master") return pathname.startsWith("/scrap-recycling/materials");
  if (label === "Batch register") return pathname.startsWith("/scrap-recycling/batches");
  if (label === "Operations") return pathname.startsWith("/scrap-recycling/production");
  if (label === "Inventory") return pathname.startsWith("/scrap-recycling/stock");
  if (label === "Reuse planning") return pathname.startsWith("/scrap-recycling/reuse");
  if (label === "Costing") return pathname.startsWith("/scrap-recycling/costing");
  if (label === "Analytics") return pathname.startsWith("/scrap-recycling/analytics/loss");
  if (label === "Recycling efficiency") return pathname.startsWith("/scrap-recycling/analytics/efficiency");
  if (label === "Reports") return pathname.startsWith("/scrap-recycling/reports");
  return pathname === scrapChildPaths[label];
}

function isCrmChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/crm";
  if (label === "Accounts") return pathname === "/crm/accounts";
  if (label === "Customer 360") return pathname.startsWith("/crm/customers/");
  return pathname === crmChildPaths[label];
}

function isSalesChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/sales";
  if (label === "Quotations") return pathname === "/sales/quotations" || pathname === "/sales/quotations/new" || /^\/sales\/quotations\/[^/]+$/.test(pathname);
  if (label === "Quote approval") return pathname.startsWith("/sales/quotations/") && pathname.endsWith("/approval");
  if (label === "Orders") return pathname === "/sales/orders" || pathname === "/sales/orders/new" || /^\/sales\/orders\/[^/]+$/.test(pathname);
  if (label === "Order approval") return pathname.startsWith("/sales/orders/") && pathname.endsWith("/approval");
  if (label === "Delivery details") return pathname.startsWith("/sales/deliveries/") || /^\/sales\/challans\/[^/]+$/.test(pathname);
  if (label === "Invoices") return pathname === "/sales/invoices" || /^\/sales\/invoices\/[^/]+$/.test(pathname);
  if (label === "Returns") return pathname === "/sales/returns" || /^\/sales\/returns\/[^/]+$/.test(pathname);
  if (label === "Receipts") return pathname === "/sales/receipts" || /^\/sales\/receipts\/[^/]+$/.test(pathname);
  return pathname === salesChildPaths[label];
}

function isFinanceChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/finance";
  if (label === "Chart of accounts") return pathname === "/finance/chart-of-accounts";
  if (label === "Account details") return /^\/finance\/chart-of-accounts\/[^/]+$/.test(pathname);
  if (label === "Journal details") return /^\/finance\/journals\/(?!new$)[^/]+$/.test(pathname);
  if (label === "Cash transactions") return /^\/finance\/cash\/transactions\/[^/]+$/.test(pathname);
  if (label === "Bank transactions") return /^\/finance\/banks\/transactions\/[^/]+$/.test(pathname);
  if (label === "Customer ledger") return /^\/finance\/receivables\/customers\/[^/]+$/.test(pathname);
  if (label === "Customer payment") return /^\/finance\/receivables\/payments\/[^/]+$/.test(pathname);
  if (label === "Supplier ledger") return /^\/finance\/payables\/suppliers\/[^/]+$/.test(pathname);
  if (label === "Supplier payment") return /^\/finance\/payables\/payments\/[^/]+$/.test(pathname);
  if (label === "VAT transactions") return /^\/finance\/vat\/transactions\/[^/]+$/.test(pathname);
  if (label === "Tax transactions") return /^\/finance\/tax\/transactions\/[^/]+$/.test(pathname);
  if (label === "Depreciation") return /^\/finance\/assets\/[^/]+\/depreciation$/.test(pathname);
  return pathname === financeChildPaths[label];
}

function isHrChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/hr-payroll";
  if (label === "Employees") return pathname === "/hr-payroll/employees";
  if (label === "Employee details") return /^\/hr-payroll\/employees\/(?!new$)[^/]+$/.test(pathname);
  if (label === "Attendance") return pathname === "/hr-payroll/attendance";
  if (label === "Attendance details") return /^\/hr-payroll\/attendance\/[^/]+$/.test(pathname);
  if (label === "Leave") return pathname === "/hr-payroll/leave";
  if (label === "Leave approval") return /^\/hr-payroll\/leave\/[^/]+\/approval$/.test(pathname);
  if (label === "Payroll") return pathname === "/hr-payroll/payroll";
  if (label === "Payroll details") return /^\/hr-payroll\/payroll\/[^/]+$/.test(pathname);
  return pathname === hrChildPaths[label];
}

function isDocumentChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/documents";
  if (label === "Document details") return /^\/documents\/documents\/[^/]+$/.test(pathname);
  if (label === "Approval") return /^\/documents\/approvals\/[^/]+$/.test(pathname);
  if (label === "Versions") return /^\/documents\/versions\/[^/]+$/.test(pathname);
  if (label === "History") return /^\/documents\/history\/[^/]+$/.test(pathname);
  return pathname === documentChildPaths[label];
}

function isApprovalChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/approvals";
  if (label === "Pending approvals") return pathname === "/approvals/pending";
  if (label === "Approval details") return /^\/approvals\/details\/[^/]+$/.test(pathname);
  if (label === "Notification center") return pathname === "/approvals/notifications";
  if (label === "Notification details") return /^\/approvals\/notifications\/[^/]+$/.test(pathname);
  return pathname === approvalChildPaths[label];
}

function isBiChildActive(label: string, pathname: string) {
  return pathname === biChildPaths[label];
}

function isReportChildActive(label: string, pathname: string) {
  return pathname === reportChildPaths[label];
}

function isExportChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/exports";
  if (label === "Orders") return pathname === "/exports/orders";
  if (label === "Order details") return /^\/exports\/orders\/[^/]+$/.test(pathname);
  if (label === "Buyers") return pathname === "/exports/buyers";
  if (label === "Buyer profile") return /^\/exports\/buyers\/[^/]+$/.test(pathname);
  if (label === "Letters of credit") return pathname === "/exports/letters-of-credit";
  if (label === "LC details") return /^\/exports\/letters-of-credit\/[^/]+$/.test(pathname);
  if (label === "Shipments") return pathname === "/exports/shipments";
  if (label === "Shipment details") return /^\/exports\/shipments\/[^/]+$/.test(pathname);
  if (label === "Containers") return pathname === "/exports/containers";
  if (label === "Container details") return /^\/exports\/containers\/[^/]+$/.test(pathname);
  if (label === "Freight") return pathname === "/exports/freight";
  if (label === "Freight details") return /^\/exports\/freight\/[^/]+$/.test(pathname);
  return pathname === exportChildPaths[label];
}

function isCostingChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/costing";
  if (label === "Products") return pathname === "/costing/products" || /^\/costing\/products\/[^/]+$/.test(pathname);
  return pathname === costingChildPaths[label];
}

function isMaintenanceChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/maintenance";
  if (label === "Assets") return pathname === "/maintenance/assets";
  if (label === "Asset profile") return /^\/maintenance\/assets\/[^/]+$/.test(pathname);
  if (label === "Work orders") return pathname === "/maintenance/work-orders" || /^\/maintenance\/work-orders\/[^/]+$/.test(pathname);
  return pathname === maintenanceChildPaths[label];
}

function isLogisticsChildActive(label: string, pathname: string) {
  if (label === "Overview") return pathname === "/logistics";
  if (label === "Vehicles") return pathname === "/logistics/vehicles";
  if (label === "Vehicle profile") return /^\/logistics\/vehicles\/[^/]+$/.test(pathname);
  if (label === "Tracking") return pathname === "/logistics/tracking" || /^\/logistics\/tracking\/[^/]+$/.test(pathname);
  return pathname === logisticsChildPaths[label];
}

function isProcurementChildActive(label: string, pathname: string) {
  if (label === "Overview" || label === "Procurement Dashboard") return pathname === "/procurement";
  if (label === "Suppliers") return pathname.startsWith("/procurement/suppliers") && !pathname.includes("/evaluation");
  if (label === "Supplier Evaluation") return pathname.includes("/evaluation");
  if (label === "Supplier Documents") return pathname === "/procurement/supplier-documents";
  if (label === "Requisitions" || label === "Purchase Requisition") return pathname.startsWith("/procurement/requisitions");
  if (label === "RFQ & Quotations" || label === "RFQ") return (pathname.startsWith("/procurement/rfqs") && !pathname.includes("/comparison")) || pathname === "/procurement/quotations";
  if (label === "Supplier Quotations") return pathname.startsWith("/procurement/quotations");
  if (label === "Quotation Comparison") return pathname.includes("/comparison");
  if (label === "Purchase Orders") return pathname.startsWith("/procurement/purchase-orders") && !pathname.endsWith("/approval");
  if (label === "Approvals" || label === "PO Approval") return pathname === "/procurement/approvals" || pathname.endsWith("/approval");
  if (label === "Goods Receive" || label === "Goods Receive / GRN") return pathname === "/procurement/goods-receipts/new" || pathname === "/procurement/goods-receipts";
  if (label === "GRN Details") return pathname.startsWith("/procurement/goods-receipts/") && pathname !== "/procurement/goods-receipts/new";
  if (label === "Purchase Returns") return pathname.startsWith("/procurement/returns");
  if (label === "Supplier Bill" || label === "Supplier Bills") return pathname.startsWith("/procurement/bills");
  if (label === "Supplier Payment" || label === "Supplier Payments") return pathname.startsWith("/procurement/payments");
  if (label === "Analytics" || label === "Purchase Analytics") return pathname === "/procurement/analytics";
  return pathname === (procurementChildPaths[label] || procurementModuleChildPaths[label]);
}

function isBomChildActive(label: string, pathname: string) {
  if (label === "BOMs") return pathname.startsWith("/bom-recipes/boms");
  if (label === "Recipes") return pathname.startsWith("/bom-recipes/recipes");
  return pathname === bomChildPaths[label];
}

function isRawMaterialChildActive(label: string, pathname: string) {
  if (label === "Raw materials") {
    return pathname === "/raw-materials/materials" || pathname.startsWith("/raw-materials/materials/");
  }
  return pathname === rawMaterialChildPaths[label];
}

function isProductChildActive(label: string, pathname: string) {
  if (label === "Products") {
    return pathname === "/products" || pathname.startsWith("/products/");
  }
  if (label === "Categories") {
    return pathname === "/product-categories" || pathname.startsWith("/product-categories/");
  }
  return pathname === productChildPaths[label];
}

function Brand() {
  return (
    <div className="brand" aria-label="PlasticPro home">
      <span className="brand-mark" aria-hidden="true">P</span>
      <span className="brand-name">Plastic<span>Pro</span></span>
      <span className="brand-subtitle">INDUSTRY ERP</span>
    </div>
  );
}

export function Sidebar({ section, mobileOpen, onClose, onAction }: SidebarProps) {
  const pathname = usePathname();
  const isCompaniesPage = pathname.startsWith("/companies");
  const isBranchesPage = pathname.startsWith("/branches");
  const isFactoriesPage = pathname.startsWith("/factories");
  const isDepartmentsPage = pathname.startsWith("/departments");
  const isDesignationsPage = pathname.startsWith("/designations");
  const isFiscalYearsPage = pathname.startsWith("/fiscal-years");
  const isFinancialPeriodsPage = pathname.startsWith("/financial-periods");
  const isSystemSettingsPage = pathname.startsWith("/system-settings");
  const isAuditLogPage = pathname.startsWith("/audit-log");
  const isUserAccessPage = pathname.startsWith("/user-access");
  const isProductMasterPage = section === "products" || productRoutePrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  const isRawMaterialPage = section === "materials" || pathname === "/raw-materials" || pathname.startsWith("/raw-materials/");
  const isBomPage = section === "bom" || pathname === "/bom-recipes" || pathname.startsWith("/bom-recipes/");
  const isProcurementPage = section === "procurement" || pathname === "/procurement" || pathname.startsWith("/procurement/");
  const isImportPage = section === "imports" || pathname === "/imports" || pathname.startsWith("/imports/");
  const isProductionPage = section === "production" || pathname === "/production" || pathname.startsWith("/production/");
  const isPlanningPage = section === "planning" || pathname === "/planning" || pathname.startsWith("/planning/");
  const isMachinePage = section === "machines" || pathname === "/machines" || pathname.startsWith("/machines/");
  const isMoldPage = section === "molds" || pathname === "/molds" || pathname.startsWith("/molds/");
  const isWarehousePage = section === "warehouse" || pathname === "/warehouse" || pathname.startsWith("/warehouse/");
  const isQualityPage = section === "quality" || pathname === "/quality-control" || pathname.startsWith("/quality-control/");
  const isScrapPage = section === "scrap" || pathname === "/scrap-recycling" || pathname.startsWith("/scrap-recycling/");
  const isCrmPage = section === "crm" || pathname === "/crm" || pathname.startsWith("/crm/");
  const isSalesPage = section === "sales" || pathname === "/sales" || pathname.startsWith("/sales/");
  const isExportPage = section === "exports" || pathname === "/exports" || pathname.startsWith("/exports/");
  const isCostingPage = section === "costing" || pathname === "/costing" || pathname.startsWith("/costing/");
  const isMaintenancePage = section === "maintenance" || pathname === "/maintenance" || pathname.startsWith("/maintenance/");
  const isLogisticsPage = section === "logistics" || pathname === "/logistics" || pathname.startsWith("/logistics/");
  const isFinancePage = section === "finance" || pathname === "/finance" || pathname.startsWith("/finance/");
  const isHrPage = section === "hr" || pathname === "/hr-payroll" || pathname.startsWith("/hr-payroll/");
  const isDocumentsPage = section === "documents" || pathname === "/documents" || pathname.startsWith("/documents/");
  const isApprovalsPage = section === "approvals" || pathname === "/approvals" || pathname.startsWith("/approvals/");
  const isBiPage = section === "bi" || pathname === "/bi" || pathname.startsWith("/bi/");
  const isReportsPage = section === "reports" || pathname === "/reports" || pathname.startsWith("/reports/");
  const isOrganizationReferencePage = pathname === "/" || isCompaniesPage || isBranchesPage || isFactoriesPage || isDepartmentsPage || isDesignationsPage || isFiscalYearsPage || isFinancialPeriodsPage || isSystemSettingsPage || isAuditLogPage;
  const [expandedGroup, setExpandedGroup] = useState<string | null>(isReportsPage ? "Reports & MIS" : isBiPage ? "Business Intelligence" : isApprovalsPage ? "Approvals & Notifications" : isDocumentsPage ? "Documents" : isHrPage ? "HR & Payroll" : isFinancePage ? "Accounting & Finance" : isLogisticsPage ? "Logistics" : isMaintenancePage ? "Maintenance" : isCostingPage ? "Costing" : isExportPage ? "Export" : isSalesPage ? "Sales" : isCrmPage ? "CRM & Customers" : isScrapPage ? "Scrap & Recycling" : isQualityPage ? "Quality Control" : isWarehousePage ? "Warehouse & Inventory" : isMoldPage ? "Molds" : isMachinePage ? "Machines" : isPlanningPage ? "Planning & MRP" : isProductionPage ? "Production" : isImportPage ? "Import" : isProcurementPage ? "Procurement" : isBomPage ? "BOM & Recipes" : isRawMaterialPage ? "Raw Materials" : isProductMasterPage ? "Products & Master Data" : isUserAccessPage ? "Users & Access" : "Organization");
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const referenceGroups = [
    "Organization",
    "Users & Access",
    "Products & Master Data",
    "Raw Materials",
    "BOM & Recipes",
    "Procurement",
    "Import",
    "Production",
    "Planning & MRP",
    "Machines",
    "Molds",
    "Warehouse & Inventory",
    "Quality Control",
    "Scrap & Recycling",
    "CRM & Customers",
    "Sales",
    "Export",
    "Accounting & Finance",
    "HR & Payroll",
    "Documents",
    "Approvals & Notifications",
    "Business Intelligence",
    "Reports & MIS",
  ];
  const userAccessGroups = ["Users & Access", "Organization", "Products & Master Data", "Raw Materials", "BOM & Recipes", "Procurement", "Import", "Production", "Planning & MRP", "Warehouse & Inventory", "Accounting & Finance"];
  const productMasterGroups = ["Products & Master Data", "Organization", "Users & Access", "Raw Materials", "BOM & Recipes", "Procurement", "Import", "Production", "Planning & MRP", "Warehouse & Inventory", "Accounting & Finance"];
  const rawMaterialGroups = ["Raw Materials", "Organization", "Users & Access", "Products & Master Data", "BOM & Recipes", "Procurement", "Import", "Production", "Planning & MRP", "Warehouse & Inventory", "Accounting & Finance"];
  const bomGroups = ["BOM & Recipes", "Organization", "Users & Access", "Products & Master Data", "Raw Materials", "Procurement", "Import", "Production", "Planning & MRP", "Warehouse & Inventory", "Accounting & Finance"];
  const procurementGroups = ["Procurement", "Organization", "Users & Access", "Products & Master Data", "Raw Materials", "BOM & Recipes", "Import", "Production", "Planning & MRP", "Warehouse & Inventory", "Accounting & Finance"];
  const importGroups = ["Import", "Organization", "Users & Access", "Products & Master Data", "Raw Materials", "BOM & Recipes", "Procurement", "Production", "Planning & MRP", "Warehouse & Inventory", "Accounting & Finance"];
  const productionGroups = ["Production", "Organization", "Users & Access", "Products & Master Data", "Raw Materials", "BOM & Recipes", "Procurement", "Import", "Planning & MRP", "Warehouse & Inventory", "Accounting & Finance"];
  const planningGroups = ["Planning & MRP", "Organization", "Users & Access", "Products & Master Data", "Raw Materials", "BOM & Recipes", "Procurement", "Import", "Production", "Machines", "Warehouse & Inventory", "Accounting & Finance"];
  const machineGroups = ["Machines", "Organization", "Users & Access", "Products & Master Data", "Raw Materials", "BOM & Recipes", "Procurement", "Import", "Production", "Planning & MRP", "Molds", "Warehouse & Inventory", "Accounting & Finance"];
  const moldGroups = ["Molds", "Organization", "Products & Master Data", "Raw Materials", "Production", "Machines"];
  const warehouseGroups = ["Warehouse & Inventory", "Organization", "Products & Master Data", "Production", "Machines", "Molds", "Quality Control"];
  const qualityGroups = ["Quality Control", "Organization", "Products & Master Data", "Production", "Machines", "Molds", "Warehouse & Inventory"];
  const scrapGroups = ["Scrap & Recycling", "Production", "Quality Control", "Raw Materials", "BOM & Recipes", "Warehouse & Inventory", "Accounting & Finance"];
  const crmGroups = ["CRM & Customers", "Products & Master Data", "Production", "Sales", "Export", "Quality Control", "Accounting & Finance"];
  const salesGroups = ["Sales", "CRM & Customers", "Products & Master Data", "Production", "Warehouse & Inventory", "Export", "Accounting & Finance"];
  const exportGroups = ["Export", "CRM & Customers", "Sales", "Products & Master Data", "Production", "Warehouse & Inventory", "Accounting & Finance"];
  const costingGroups = ["Costing", "Products & Master Data", "Production", "Raw Materials", "Accounting & Finance"];
  const maintenanceGroups = ["Maintenance", "Machines", "Production", "Warehouse & Inventory", "Costing"];
  const logisticsGroups = ["Logistics", "Sales", "Warehouse & Inventory", "CRM & Customers", "Accounting & Finance"];
  const financeGroups = ["Accounting & Finance", "Sales", "Procurement", "Export", "Costing", "HR & Payroll", "Documents", "Approvals & Notifications", "Business Intelligence", "Reports & MIS"];
  const hrGroups = ["HR & Payroll", "Accounting & Finance", "Documents", "Approvals & Notifications", "Business Intelligence", "Reports & MIS"];
  const documentGroups = ["Documents", "Approvals & Notifications", "Accounting & Finance", "HR & Payroll", "Business Intelligence", "Reports & MIS"];
  const approvalGroups = ["Approvals & Notifications", "Documents", "Accounting & Finance", "HR & Payroll", "Business Intelligence", "Reports & MIS"];
  const biGroups = ["Business Intelligence", "Accounting & Finance", "Sales", "Production", "Warehouse & Inventory", "Quality Control", "Reports & MIS"];
  const reportGroups = ["Reports & MIS", "Business Intelligence", "Accounting & Finance", "Production", "Sales", "Warehouse & Inventory", "Quality Control"];
  const visibleGroups = isReportsPage
    ? reportGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isBiPage
    ? biGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isApprovalsPage
    ? approvalGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isDocumentsPage
    ? documentGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isHrPage
    ? hrGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isFinancePage
    ? financeGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isLogisticsPage
    ? logisticsGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isMaintenancePage
    ? maintenanceGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isCostingPage
    ? costingGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isExportPage
    ? exportGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isSalesPage
    ? salesGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isCrmPage
    ? crmGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isScrapPage
    ? scrapGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isQualityPage
    ? qualityGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isWarehousePage
    ? warehouseGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isMoldPage
    ? moldGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isMachinePage
    ? machineGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isPlanningPage
    ? planningGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isProductionPage
    ? productionGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isImportPage
    ? importGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isProcurementPage
    ? procurementGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isBomPage
    ? bomGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isRawMaterialPage
    ? rawMaterialGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isProductMasterPage
    ? productMasterGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isUserAccessPage
    ? userAccessGroups.flatMap((label) => {
        const group = navigationGroups.find((item) => item.label === label);
        return group ? [group] : [];
      })
    : isOrganizationReferencePage
      ? navigationGroups.filter((group) => referenceGroups.includes(group.label))
      : navigationGroups;
  const referenceLabels: Record<string, string> = {
    Organization: "Organization & Administration",
    "Products & Master Data": "Product & Master Data",
    "Raw Materials": "Raw Material Management",
    Procurement: "Supplier & Procurement",
    Production: "Production Management",
    "Users & Access": "User, Role & Permission",
    "BOM & Recipes": "BOM & Recipe Management",
    Import: "Import Management",
    "Planning & MRP": "Production Planning & MRP",
    Machines: "Machine Management",
    Molds: "Mold Management",
    "Warehouse & Inventory": "Warehouse & Inventory",
    "Quality Control": "Quality Control (QA)",
    "Scrap & Recycling": "Scrap & Recycling",
    "CRM & Customers": "Customer & CRM",
    Sales: "Sales Management",
    Export: "Export Management",
    Costing: "Product Costing",
    Maintenance: "Maintenance Management",
    Logistics: "Logistics & Delivery",
    "Accounting & Finance": "Accounting & Finance",
    "HR & Payroll": "HR & Payroll",
    Documents: "Document Management",
    "Approvals & Notifications": "Approval & Notification",
    "Business Intelligence": "BI & Management Dashboard",
    "Reports & MIS": "Reports & MIS",
  };
  const referenceChildLabels: Record<string, string> = {
    "Fiscal Years": "Fiscal years",
    "Financial Periods": "Financial periods",
    "System Configuration": "System settings",
    "Audit Logs": "Audit log",
  };

  const handleNavigation = (group: string, label?: string) => {
    const destination = label ? `${group} / ${label}` : group;
    if (label) setSelectedPath(destination);
    onAction(`${destination} selected`);
    if (window.matchMedia("(max-width: 899px)").matches) onClose();
  };

  return (
    <>
      <button
        type="button"
        className={`sidebar-scrim ${mobileOpen ? "is-visible" : ""}`}
        aria-label="Close navigation"
        onClick={onClose}
      />
      <aside className={`sidebar ${mobileOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        <div className="sidebar-brand-row">
          <Brand />
          <button type="button" className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation">
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-eyebrow">Workspace</p>
          <Link href="/" className="nav-item" onClick={onClose}>
            <Icon name="app-grid" size={17} />
            <span>Dashboard</span>
          </Link>

          {visibleGroups.map((group, index) => {
            const isExpanded = expandedGroup === group.label;
            const isCurrentGroup = isReportsPage ? group.label === "Reports & MIS" : isBiPage ? group.label === "Business Intelligence" : isApprovalsPage ? group.label === "Approvals & Notifications" : isDocumentsPage ? group.label === "Documents" : isHrPage ? group.label === "HR & Payroll" : isFinancePage ? group.label === "Accounting & Finance" : isLogisticsPage ? group.label === "Logistics" : isMaintenancePage ? group.label === "Maintenance" : isCostingPage ? group.label === "Costing" : isExportPage ? group.label === "Export" : isSalesPage ? group.label === "Sales" : isCrmPage ? group.label === "CRM & Customers" : isScrapPage ? group.label === "Scrap & Recycling" : isQualityPage ? group.label === "Quality Control" : isWarehousePage ? group.label === "Warehouse & Inventory" : isMoldPage ? group.label === "Molds" : isMachinePage ? group.label === "Machines" : isPlanningPage ? group.label === "Planning & MRP" : isProductionPage ? group.label === "Production" : isImportPage ? group.label === "Import" : isProcurementPage ? group.label === "Procurement" : isBomPage ? group.label === "BOM & Recipes" : isRawMaterialPage ? group.label === "Raw Materials" : isProductMasterPage ? group.label === "Products & Master Data" : isUserAccessPage ? group.label === "Users & Access" : group.label === "Organization";
            const submenuId = `nav-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            const usesReferenceLabels = isOrganizationReferencePage || isUserAccessPage || isProductMasterPage || isRawMaterialPage || isBomPage || isProcurementPage || isImportPage || isProductionPage || isPlanningPage || isMachinePage || isMoldPage || isWarehousePage || isQualityPage || isScrapPage || isCrmPage || isSalesPage || isExportPage || isCostingPage || isMaintenancePage || isLogisticsPage || isFinancePage || isHrPage || isDocumentsPage || isApprovalsPage || isBiPage || isReportsPage;
            const groupLabel = isRawMaterialPage && group.label === "Procurement"
              ? "Purchase Management"
              : usesReferenceLabels
                ? (referenceLabels[group.label] ?? group.label)
                : group.label;
            const children = group.label === "Reports & MIS" && isReportsPage
              ? Object.keys(reportChildPaths)
              : group.label === "Business Intelligence" && isBiPage
              ? Object.keys(biChildPaths)
              : group.label === "Approvals & Notifications" && isApprovalsPage
              ? Object.keys(approvalChildPaths)
              : group.label === "Documents" && isDocumentsPage
              ? Object.keys(documentChildPaths)
              : group.label === "HR & Payroll" && isHrPage
              ? Object.keys(hrChildPaths)
              : group.label === "Accounting & Finance" && isFinancePage
              ? Object.keys(financeChildPaths)
              : group.label === "Logistics" && isLogisticsPage
              ? Object.keys(logisticsChildPaths)
              : group.label === "Maintenance" && isMaintenancePage
              ? Object.keys(maintenanceChildPaths)
              : group.label === "Costing" && isCostingPage
              ? Object.keys(costingChildPaths)
              : group.label === "Export" && isExportPage
              ? Object.keys(exportChildPaths)
              : group.label === "Sales"
              ? Object.keys(salesChildPaths)
              : group.label === "CRM & Customers"
              ? Object.keys(crmChildPaths)
              : group.label === "Scrap & Recycling"
              ? Object.keys(scrapChildPaths)
              : group.label === "Quality Control"
              ? Object.keys(qualityChildPaths)
              : group.label === "Warehouse & Inventory" && isWarehousePage
              ? Object.keys(warehouseChildPaths)
              : group.label === "Molds" && isMoldPage
              ? Object.keys(moldChildPaths)
              : group.label === "Machines" && isMachinePage
              ? Object.keys(machineChildPaths)
              : group.label === "Planning & MRP"
              ? Object.keys(planningChildPaths)
              : group.label === "Production" && isProductionPage
              ? Object.keys(productionChildPaths)
              : group.label === "Import" && isImportPage
              ? Object.keys(importChildPaths)
              : group.label === "Procurement"
              ? Object.keys(procurementChildPaths)
              : group.label === "BOM & Recipes" && isBomPage
              ? Object.keys(bomChildPaths)
              : group.label === "Raw Materials"
              ? Object.keys(rawMaterialChildPaths)
              : isProductMasterPage && group.label === "Products & Master Data"
              ? Object.keys(productChildPaths)
              : ((isOrganizationReferencePage && group.label === "Organization") || (isUserAccessPage && group.label === "Users & Access"))
              ? ["Overview", ...group.children]
              : group.children;

            return (
              <div className="nav-group" key={group.label}>
                {index === 1 && <p className="nav-eyebrow nav-eyebrow-modules">{usesReferenceLabels ? "Other modules" : "ERP modules"}</p>}
                <button
                  type="button"
                  className={`nav-item nav-item-module nav-item-group ${isCurrentGroup ? "nav-item-primary" : ""} ${isExpanded ? "is-expanded" : ""}`}
                  aria-expanded={isExpanded}
                  aria-controls={submenuId}
                  title={groupLabel}
                  onClick={() => setExpandedGroup((current) => current === group.label ? null : group.label)}
                >
                  <Icon name={group.icon} size={17} />
                  <span>{groupLabel}</span>
                  <Icon name={isExpanded ? "chevron-down" : "chevron-right"} size={14} />
                </button>

                {isExpanded && (
                  <div className="nav-submenu" id={submenuId}>
                    {children.map((label) => {
                      const path = `${group.label} / ${label}`;
                      const childLabel = usesReferenceLabels ? (referenceChildLabels[label] ?? label) : label;
                      const isSelected = selectedPath === path
                        || (isCompaniesPage && label === "Companies")
                        || (isBranchesPage && label === "Branches")
                        || (isFactoriesPage && label === "Factories")
                        || (isDepartmentsPage && label === "Departments")
                        || (isDesignationsPage && label === "Designations")
                        || (isFiscalYearsPage && label === "Fiscal Years")
                        || (isFinancialPeriodsPage && label === "Financial Periods")
                        || (isSystemSettingsPage && label === "System Configuration")
                        || (isAuditLogPage && label === "Audit Logs")
                        || (isUserAccessPage && group.label === "Users & Access" && label === "Overview" && pathname === "/user-access")
                        || (isUserAccessPage && group.label === "Users & Access" && label !== "Overview" && pathname.startsWith(userAccessChildPaths[label] ?? "__none__"))
                        || (isRawMaterialPage && group.label === "Raw Materials" && isRawMaterialChildActive(label, pathname))
                        || (isBomPage && group.label === "BOM & Recipes" && isBomChildActive(label, pathname))
                        || (isProcurementPage && group.label === "Procurement" && isProcurementChildActive(label, pathname))
                        || (isImportPage && group.label === "Import" && isImportChildActive(label, pathname))
                        || (isProductionPage && group.label === "Production" && isProductionChildActive(label, pathname))
                        || (isPlanningPage && group.label === "Planning & MRP" && isPlanningChildActive(label, pathname))
                        || (isMachinePage && group.label === "Machines" && isMachineChildActive(label, pathname))
                        || (isMoldPage && group.label === "Molds" && isMoldChildActive(label, pathname))
                        || (isWarehousePage && group.label === "Warehouse & Inventory" && isWarehouseChildActive(label, pathname))
                        || (isQualityPage && group.label === "Quality Control" && isQualityChildActive(label, pathname))
                        || (isScrapPage && group.label === "Scrap & Recycling" && isScrapChildActive(label, pathname))
                        || (isCrmPage && group.label === "CRM & Customers" && isCrmChildActive(label, pathname))
                        || (isSalesPage && group.label === "Sales" && isSalesChildActive(label, pathname))
                        || (isExportPage && group.label === "Export" && isExportChildActive(label, pathname))
                        || (isCostingPage && group.label === "Costing" && isCostingChildActive(label, pathname))
                        || (isMaintenancePage && group.label === "Maintenance" && isMaintenanceChildActive(label, pathname))
                        || (isLogisticsPage && group.label === "Logistics" && isLogisticsChildActive(label, pathname))
                         || (isFinancePage && group.label === "Accounting & Finance" && isFinanceChildActive(label, pathname))
                         || (isHrPage && group.label === "HR & Payroll" && isHrChildActive(label, pathname))
                         || (isDocumentsPage && group.label === "Documents" && isDocumentChildActive(label, pathname))
                         || (isApprovalsPage && group.label === "Approvals & Notifications" && isApprovalChildActive(label, pathname))
                         || (isBiPage && group.label === "Business Intelligence" && isBiChildActive(label, pathname))
                         || (isReportsPage && group.label === "Reports & MIS" && isReportChildActive(label, pathname))
                        || (isProductMasterPage && group.label === "Products & Master Data" && isProductChildActive(label, pathname));
                      const href = group.label === "Users & Access" && label === "Overview"
                        ? "/user-access"
                        : group.label === "Users & Access" && userAccessChildPaths[label]
                          ? userAccessChildPaths[label]
                        : group.label === "Organization" && label === "Overview"
                        ? "/"
                        : group.label === "Organization" && label === "Companies"
                          ? "/companies"
                          : group.label === "Organization" && label === "Branches"
                            ? "/branches"
                            : group.label === "Organization" && label === "Factories"
                              ? "/factories"
                              : group.label === "Organization" && label === "Departments"
                                ? "/departments"
                                : group.label === "Organization" && label === "Designations"
                                  ? "/designations"
                                : group.label === "Organization" && label === "Fiscal Years"
                                  ? "/fiscal-years"
                                : group.label === "Organization" && label === "Financial Periods"
                                  ? "/financial-periods"
                                : group.label === "Organization" && label === "System Configuration"
                                  ? "/system-settings"
                                : group.label === "Organization" && label === "Audit Logs"
                                  ? "/audit-log"
                                : group.label === "Products & Master Data" && productChildPaths[label]
                                  ? productChildPaths[label]
                                : group.label === "Raw Materials" && rawMaterialChildPaths[label]
                                  ? rawMaterialChildPaths[label]
                                : group.label === "BOM & Recipes" && (bomChildPaths[label] || bomModuleChildPaths[label])
                                  ? (bomChildPaths[label] || bomModuleChildPaths[label])
                                : group.label === "Procurement" && (procurementChildPaths[label] || procurementModuleChildPaths[label])
                                  ? (procurementChildPaths[label] || procurementModuleChildPaths[label])
                                : group.label === "Import" && (importChildPaths[label] || importModuleChildPaths[label])
                                  ? (importChildPaths[label] || importModuleChildPaths[label])
                                : group.label === "Production" && productionChildPaths[label]
                                  ? productionChildPaths[label]
                                : group.label === "Planning & MRP" && planningChildPaths[label]
                                  ? planningChildPaths[label]
                                : group.label === "Machines" && (machineChildPaths[label] || machineModuleChildPaths[label])
                                  ? (machineChildPaths[label] || machineModuleChildPaths[label])
                                : group.label === "Molds" && (moldChildPaths[label] || moldModuleChildPaths[label])
                                  ? (moldChildPaths[label] || moldModuleChildPaths[label])
                                : group.label === "Warehouse & Inventory" && (warehouseChildPaths[label] || warehouseModuleChildPaths[label])
                                  ? (warehouseChildPaths[label] || warehouseModuleChildPaths[label])
                                : group.label === "Quality Control" && qualityChildPaths[label]
                                  ? qualityChildPaths[label]
                                : group.label === "Scrap & Recycling" && scrapChildPaths[label]
                                  ? scrapChildPaths[label]
                                : group.label === "CRM & Customers" && crmChildPaths[label]
                                  ? crmChildPaths[label]
                                : group.label === "Sales" && salesChildPaths[label]
                                  ? salesChildPaths[label]
                                : group.label === "Export" && exportChildPaths[label]
                                  ? exportChildPaths[label]
                                : group.label === "Costing" && costingChildPaths[label]
                                  ? costingChildPaths[label]
                                : group.label === "Maintenance" && maintenanceChildPaths[label]
                                  ? maintenanceChildPaths[label]
                                : group.label === "Logistics" && logisticsChildPaths[label]
                                  ? logisticsChildPaths[label]
                                : group.label === "Accounting & Finance" && financeChildPaths[label]
                                  ? financeChildPaths[label]
                                : group.label === "HR & Payroll" && hrChildPaths[label]
                                  ? hrChildPaths[label]
                                : group.label === "Documents" && documentChildPaths[label]
                                  ? documentChildPaths[label]
                                : group.label === "Approvals & Notifications" && approvalChildPaths[label]
                                  ? approvalChildPaths[label]
                                : group.label === "Business Intelligence" && biChildPaths[label]
                                  ? biChildPaths[label]
                                : group.label === "Reports & MIS" && reportChildPaths[label]
                                  ? reportChildPaths[label]
                            : null;

                      if (href) {
                        return (
                          <Link
                            href={href}
                            key={label}
                            className={`nav-subitem ${isSelected ? "is-active" : ""}`}
                            aria-current={isSelected ? "page" : undefined}
                            onClick={onClose}
                          >
                            <span className="nav-dot" aria-hidden="true" />
                            <span>{childLabel}</span>
                          </Link>
                        );
                      }

                      return (
                        <button
                          type="button"
                          key={label}
                          className={`nav-subitem ${isSelected ? "is-active" : ""}`}
                          aria-current={isSelected ? "page" : undefined}
                          onClick={() => handleNavigation(group.label, label)}
                        >
                          <span className="nav-dot" aria-hidden="true" />
                          <span>{childLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span className="online-dot" aria-hidden="true" />
          <span>System online</span>
          <span className="app-version">v2.4.0</span>
        </div>
      </aside>
    </>
  );
}
