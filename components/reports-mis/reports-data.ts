import { makeEnterprisePage, type EnterprisePageSpec } from "@/components/enterprise-module/enterprise-factory";

type ReportSeed = [string, string, string, string, string, string, string, string];

const seeds: ReportSeed[] = [
  ["dashboard", "", "Report Dashboard", "Access operational, commercial and statutory reports with controlled reporting periods.", "Reports available", "126", "Scheduled", "18"],
  ["production", "production", "Production Report", "Review output, plan attainment, shift production and line performance.", "Production output", "8.42M pcs", "Plan attainment", "96.4%"],
  ["production-efficiency", "production/efficiency", "Production Efficiency Report", "Compare machine, line and shift efficiency with planned capacity.", "Efficiency", "89.6%", "OEE", "82.6%"],
  ["production-wastage", "production/wastage", "Production Wastage Report", "Analyze production loss by product, machine, shift and reason.", "Waste rate", "2.8%", "Waste quantity", "84.6 t"],
  ["material-consumption", "materials/consumption", "Raw Material Consumption Report", "Measure actual polymer, additive and color consumption against output.", "Material consumed", "4,286 t", "Yield", "97.2%"],
  ["material-variance", "materials/variance", "Material Variance Report", "Compare standard and actual material usage, value and cause.", "Net variance", "+1.6%", "Value impact", "৳ 2.84M"],
  ["stock", "stock", "Stock Report", "Review on-hand, available, reserved and in-transit stock by location.", "Stock value", "৳ 248.6M", "Available items", "1,842"],
  ["stock-valuation", "stock/valuation", "Stock Valuation Report", "Value inventory by category, warehouse and selected costing method.", "Inventory value", "৳ 248.6M", "Valuation method", "Weighted avg."],
  ["inventory-aging", "inventory/aging", "Inventory Aging Report", "Analyze inventory age, slow-moving stock and dead-stock exposure.", "Over 180 days", "৳ 8.6M", "Dead stock", "৳ 3.8M"],
  ["purchase", "purchase", "Purchase Report", "Review requisitions, purchase orders, receipts, value and lead time.", "Purchase value", "৳ 72.8M", "Purchase orders", "126"],
  ["supplier-performance", "suppliers/performance", "Supplier Performance Report", "Compare supplier quality, OTIF, price variance and responsiveness.", "Active suppliers", "148", "Average OTIF", "91.8%"],
  ["sales", "sales", "Sales Report", "Analyze sales bookings, invoices, quantities, channels and growth.", "Net sales", "৳ 186.4M", "Invoices", "328"],
  ["customer-sales", "sales/customers", "Customer Sales Report", "Compare customer revenue, product mix, margin and collections.", "Active customers", "286", "Top-20 share", "68.4%"],
  ["sales-return", "sales/returns", "Sales Return Report", "Track returns by customer, product, defect, value and disposition.", "Return value", "৳ 2.18M", "Return rate", "1.17%"],
  ["import", "import", "Import Report", "Review import requests, LCs, shipments, countries and suppliers.", "Import value", "USD 1.24M", "Shipments", "24"],
  ["import-cost", "import/cost", "Import Cost Report", "Analyze goods, freight, duty, clearing and finance cost for imports.", "Import cost", "৳ 168.4M", "Cost variance", "+1.8%"],
  ["landed-cost", "landed-cost", "Landed Cost Report", "Compare landed cost by shipment, item, supplier and allocation driver.", "Landed value", "৳ 186.8M", "Duty and charges", "৳ 28.4M"],
  ["export", "export", "Export Report", "Analyze export orders, buyers, destinations, products and collections.", "Export sales", "USD 1.08M", "Buyers", "42"],
  ["export-shipment", "export/shipments", "Export Shipment Report", "Review container, carrier, port, dispatch and delivery performance.", "Shipments", "14", "On-time dispatch", "94.2%"],
  ["export-profit", "export/profit", "Export Profit Report", "Measure export margin after freight, banking and market-specific charges.", "Export profit", "USD 248k", "Net margin", "22.9%"],
  ["quality", "quality", "QC Report", "Review inspections, pass rate, holds, releases, rejects and defects.", "Inspections", "1,286", "First-pass yield", "98.2%"],
  ["scrap", "scrap", "Scrap Report", "Analyze scrap generation, reason, grade, value, location and disposition.", "Scrap generated", "84.6 t", "Scrap value", "৳ 8.4M"],
  ["recycling", "recycling", "Recycling Report", "Review recycling intake, output, yield, reuse and cost savings.", "Processed", "68.2 t", "Recovery yield", "86.4%"],
  ["machine-performance", "machines/performance", "Machine Performance Report", "Compare utilization, OEE, runtime, downtime and output by machine.", "Plant OEE", "82.6%", "Utilization", "86.4%"],
  ["maintenance", "maintenance", "Maintenance Report", "Review preventive compliance, work orders, downtime, MTBF and cost.", "PM compliance", "94.8%", "Open work orders", "18"],
  ["costing", "costing", "Costing Report", "Analyze standard, actual and estimated product cost with variance.", "Average variance", "+2.4%", "Below standard", "18 SKUs"],
  ["financial", "finance", "Financial Report", "Review revenue, profit, assets, liabilities, cash flow and budget position.", "Net revenue", "৳ 186.4M", "Net profit", "৳ 24.8M"],
  ["management-mis", "management-mis", "Management MIS Report", "Consolidated management reporting for commercial, operations, finance and risk.", "Revenue attainment", "103.2%", "EBITDA margin", "17.0%"],
];

const mix: Array<[string, string, number]> = [["Current period", "October 2026", 100], ["Previous period", "September 2026", 84], ["Budget / plan", "Approved baseline", 92], ["Prior year", "October 2025", 78]];

export const reportSpecs: EnterprisePageSpec[] = seeds.map(([key, path, title, description, metricOne, valueOne, metricTwo, valueTwo], index) => ({
  key, path, section: title.replace(" Report", ""), title, description, action: "Export report", kind: "report",
  metrics: index === 0 ? [["Reports available", "28", "Cross-module catalogue"], ["Generated today", "46", "PDF + spreadsheet"], ["Scheduled runs", "12", "Next at 18:00"], ["Exceptions", "6", "Owner follow-up"]] : [[metricOne, valueOne, "Selected reporting period"], [metricTwo, valueTwo, "October 2026"], ["Report status", "Current", "Latest posted data"], ["Data quality", "99.8%", "Validated sources"]],
  panelTitle: index === 0 ? "Reporting activity" : `${title.replace(" Report", "")} trend and comparison`,
  bars: mix,
  chart: { labels: ["APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT"], values: [48 + (index % 4) * 3, 57, 64 + (index % 5), 69, 74, 81, 88 - (index % 3)], display: [48, 57, 64, 69, 74, 81, 88] },
  facts: [["Reporting period", "01–08 Oct 2026"], ["Company", "Delta Polymer Industries"], ["Plant scope", "All plants"], ["Prepared by", "ERP reporting engine"], ["Last refresh", "08 Oct · 10:30"], ["Approval", "Validated"]],
  bottom: [["Source coverage", "100%", "All modules reconciled"], ["Scheduled delivery", "08:00", "Daily management pack"], ["Open exceptions", `${2 + index % 7}`, "Assigned to data owners"]],
}));

export const reportPages = Object.fromEntries(reportSpecs.map((spec) => [spec.key, makeEnterprisePage("Reports & MIS", spec)]));
export const reportPathToKey = Object.fromEntries(reportSpecs.map((spec) => [spec.path, spec.key]));
