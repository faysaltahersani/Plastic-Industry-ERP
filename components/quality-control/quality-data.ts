import type { IconName } from "@/components/icons";

export type QualityScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30;
export type QualityTone = "blue" | "mint" | "violet" | "orange";

export interface QualityMetric { label: string; value: string; note: string; tone: QualityTone; }
export interface QualityHeader { title: string; breadcrumb: string; description: string; action: string; icon?: IconName; }

export const qualityHeaders: Record<QualityScreen, QualityHeader> = {
  1: { title: "QC dashboard", breadcrumb: "QUALITY CONTROL (QA) / OVERVIEW", description: "Monitor inspections, product yield, test backlog and release decisions across plants.", action: "Open inspection queue", icon: "arrow-right" },
  2: { title: "Quality master", breadcrumb: "QUALITY CONTROL (QA) / STANDARDS", description: "Control product and material specifications, revisions and ownership.", action: "Add specification" },
  3: { title: "Test parameter", breadcrumb: "QUALITY CONTROL (QA) / STANDARDS", description: "Define test methods, units and acceptance limits for every quality plan.", action: "Add parameter" },
  4: { title: "Inspection plan", breadcrumb: "QUALITY CONTROL (QA) / PLANNING", description: "Plan quality checkpoints, sample sizes and ownership for production lots.", action: "Create inspection plan" },
  5: { title: "Incoming inspection", breadcrumb: "QUALITY CONTROL (QA) / INCOMING QC", description: "Inspect received material, record evidence and hold stock until laboratory release.", action: "Open lab sample" },
  6: { title: "Raw material QC", breadcrumb: "QUALITY CONTROL (QA) / INCOMING QC", description: "Review incoming resin, additive and masterbatch test decisions.", action: "Export material QC", icon: "download" },
  7: { title: "Sample collection", breadcrumb: "QUALITY CONTROL (QA) / SAMPLES", description: "Create a traceable sample from a receipt, batch or production lot.", action: "Save sample", icon: "check" },
  8: { title: "Sample details", breadcrumb: "QUALITY CONTROL (QA) / SAMPLES", description: "Review sample identity, custody, requested tests and laboratory progress.", action: "View test results", icon: "arrow-right" },
  9: { title: "Lab test", breadcrumb: "QUALITY CONTROL (QA) / LABORATORY", description: "Record instrument runs, calculations and analyst observations for a controlled sample.", action: "Submit lab run", icon: "check" },
  10: { title: "Test result", breadcrumb: "QUALITY CONTROL (QA) / LABORATORY", description: "Review measured results against the approved material specification.", action: "Send for approval", icon: "arrow-right" },
  11: { title: "Production QC", breadcrumb: "QUALITY CONTROL (QA) / PRODUCTION CHECKS", description: "Monitor live process checks, line alerts and first-pass quality across plants.", action: "Open line inspection", icon: "arrow-right" },
  12: { title: "In-process inspection", breadcrumb: "QUALITY CONTROL (QA) / PRODUCTION CHECKS", description: "Capture critical-to-quality measurements and decide whether production can continue.", action: "Save inspection", icon: "check" },
  13: { title: "Finished goods QC", breadcrumb: "QUALITY CONTROL (QA) / FINISHED GOODS", description: "Manage final inspection queues and release-ready finished-goods lots.", action: "Open FG inspection", icon: "arrow-right" },
  14: { title: "Final inspection", breadcrumb: "QUALITY CONTROL (QA) / FINISHED GOODS", description: "Complete AQL checks and approve the final finished-goods lot.", action: "Approve final lot", icon: "check" },
  15: { title: "QC approval", breadcrumb: "QUALITY CONTROL (QA) / DISPOSITION", description: "Review completed test packs and authorize material or product disposition.", action: "Review approvals", icon: "arrow-right" },
  16: { title: "QC rejection", breadcrumb: "QUALITY CONTROL (QA) / DISPOSITION", description: "Record failed batches and route stock to return, rework or scrap.", action: "Create rejection" },
  17: { title: "QC hold", breadcrumb: "QUALITY CONTROL (QA) / DISPOSITION", description: "Isolate uncertain batches while evidence, retest or corrective action is pending.", action: "Create hold" },
  18: { title: "QC release", breadcrumb: "QUALITY CONTROL (QA) / DISPOSITION", description: "Confirm a passing test pack and return stock to available warehouse balance.", action: "Post QC release" },
  19: { title: "Defect management", breadcrumb: "QUALITY CONTROL (QA) / DEFECTS", description: "Classify observed defects, severity, source and corrective action across products.", action: "Log defect" },
  20: { title: "Defect category", breadcrumb: "QUALITY CONTROL (QA) / DEFECTS", description: "Define plastic product defect taxonomy and severity rules for consistent reporting.", action: "Add defect category" },
  21: { title: "Rework management", breadcrumb: "QUALITY CONTROL (QA) / CORRECTIVE ACTION", description: "Recover nonconforming goods under a controlled routing and verification plan.", action: "Update rework" },
  22: { title: "Quality complaint", breadcrumb: "QUALITY CONTROL (QA) / COMPLAINTS", description: "Register internal quality concerns from production, warehouse and customer service.", action: "Log complaint" },
  23: { title: "Customer complaint", breadcrumb: "QUALITY CONTROL (QA) / COMPLAINTS", description: "Investigate a reported field defect with lot genealogy and customer response.", action: "Open CAPA" },
  24: { title: "Supplier quality", breadcrumb: "QUALITY CONTROL (QA) / SUPPLIER MANAGEMENT", description: "Score supplier batches on incoming acceptance, defects and response time.", action: "Export supplier score", icon: "download" },
  25: { title: "Supplier rejection", breadcrumb: "QUALITY CONTROL (QA) / SUPPLIER MANAGEMENT", description: "Prepare material return and claim evidence for a failed incoming batch.", action: "Issue supplier claim" },
  26: { title: "Quality certificate", breadcrumb: "QUALITY CONTROL (QA) / CERTIFICATES", description: "Issue a traceable release certificate for tested finished-goods lots.", action: "Download certificate", icon: "download" },
  27: { title: "COA", breadcrumb: "QUALITY CONTROL (QA) / CERTIFICATES", description: "Produce a certificate of analysis with measured resin characteristics and supplier trace.", action: "Download COA", icon: "download" },
  28: { title: "Quality history", breadcrumb: "QUALITY CONTROL (QA) / HISTORY", description: "Review inspection, hold, release and defect events for a product or batch.", action: "Export history", icon: "download" },
  29: { title: "Quality trend", breadcrumb: "QUALITY CONTROL (QA) / ANALYTICS", description: "Compare pass yield, defect rates and first-article performance over time.", action: "Export trend", icon: "download" },
  30: { title: "QC analytics", breadcrumb: "QUALITY CONTROL (QA) / ANALYTICS", description: "Bring together inspection yield, supplier quality, holds and corrective action.", action: "Export QA analytics", icon: "download" },
};

const m = (a: QualityMetric, b: QualityMetric, c: QualityMetric, d: QualityMetric) => [a, b, c, d];
const q = (label: string, value: string, note: string, tone: QualityTone): QualityMetric => ({ label, value, note, tone });

export const qualityMetrics: Record<QualityScreen, QualityMetric[]> = {
  1: m(q("Inspections this month", "1,284", "Raw, process and final", "blue"), q("First-pass yield", "97.9%", "Across released lots", "mint"), q("Open QC holds", "12", "Awaiting action", "violet"), q("CAPA cases", "6", "Two due this week", "orange")),
  2: m(q("Controlled specs", "186", "Active revisions", "blue"), q("Product families", "24", "Raw and finished", "mint"), q("Pending review", "8", "Engineering approval", "violet"), q("Last audit", "02 Oct", "All plants", "orange")),
  3: m(q("Active parameters", "314", "Controlled catalog", "blue"), q("Lab methods", "42", "Validated", "mint"), q("Tight limits", "18", "Critical CTQs", "violet"), q("Review due", "6", "This month", "orange")),
  4: m(q("Active plans", "48", "Across product families", "blue"), q("Today inspections", "82", "Three plants", "mint"), q("Overdue", "4", "Escalation required", "violet"), q("AQL rule", "1.5%", "Default final plan", "orange")),
  5: m(q("Inspection", "IQC-2026-0418", "PET resin receipt", "blue"), q("Received", "28,000 kg", "GRN-2026-0418", "mint"), q("Samples taken", "3", "Composite prepared", "violet"), q("Decision", "Pending", "Laboratory release", "orange")),
  6: m(q("Raw batches today", "12", "Across suppliers", "blue"), q("Passed", "9", "Released to stock", "mint"), q("Testing", "2", "Laboratory active", "violet"), q("Rejected", "1", "Blue masterbatch", "orange")),
  7: m(q("Sample ID", "QC-S-0418", "PET resin receipt", "blue"), q("Draw points", "3", "Across 28 pallets", "mint"), q("Sample mass", "1.5 kg", "Composite sample", "violet"), q("Seal status", "Pending", "Custody control", "orange")),
  8: m(q("Sample", "QC-S-0418", "PET-261007", "blue"), q("Material", "PET resin", "Bottle grade", "mint"), q("Tests ordered", "3", "MFI, moisture, IV", "violet"), q("Lab status", "In progress", "ETA 14:00", "orange")),
  9: m(q("Test run", "LAB-2026-0386", "QC-S-0418", "blue"), q("Instrument", "MFI-03", "Calibration current", "mint"), q("Methods", "3", "Rev 4 package", "violet"), q("Completion", "67%", "One retest open", "orange")),
  10: m(q("Result set", "TR-2026-0386", "PET-261007", "blue"), q("Tests passed", "3 / 3", "Within limits", "mint"), q("Variance", "None", "No deviation", "violet"), q("Decision", "Pass", "Ready for approval", "orange")),
  11: m(q("Lines monitored", "14", "Three plants", "blue"), q("Checks today", "86", "Live inspections", "mint"), q("Process yield", "97.8%", "First-pass", "violet"), q("Open line alerts", "3", "Require attention", "orange")),
  12: m(q("Inspection", "IPC-2026-0189", "BM-04", "blue"), q("Sample size", "30", "Cavity set", "mint"), q("Accepted", "29", "One minor defect", "violet"), q("Decision", "Continue", "Next check 14:00", "orange")),
  13: m(q("FG queue", "18", "Awaiting decision", "blue"), q("Released", "12", "Today", "mint"), q("Held", "4", "Evidence pending", "violet"), q("FG pass", "98.1%", "Rolling month", "orange")),
  14: m(q("Final inspection", "FIN-2026-0214", "PET bottle", "blue"), q("Lot quantity", "84,000 pcs", "FG-PET-1006-A", "mint"), q("AQL sample", "200", "Level II", "violet"), q("Defects found", "2 minor", "Within acceptance", "orange")),
  15: m(q("Pending approvals", "8", "Across stages", "blue"), q("High priority", "2", "Release blockers", "mint"), q("Approved today", "14", "Signed decisions", "violet"), q("SLA", "96%", "On-time review", "orange")),
  16: m(q("Rejected batches", "15", "This month", "blue"), q("Rejected material", "2.14 t", "Supplier return", "mint"), q("Supplier claims", "4", "Evidence ready", "violet"), q("Closed cases", "11", "Disposition complete", "orange")),
  17: m(q("Open holds", "12", "Three plants", "orange"), q("Held value", "৳ 3.8M", "Inventory blocked", "blue"), q("Over 48 hours", "2", "Escalation due", "violet"), q("Release candidates", "4", "Tests complete", "mint")),
  18: m(q("Release document", "REL-2026-0116", "PET resin batch", "blue"), q("Quantity", "28,000 kg", "Incoming shipment", "mint"), q("Tests passed", "3 / 3", "Approved 07 Oct", "violet"), q("Stock action", "Release", "QC-RM-02 → RM-B1", "orange")),
  19: m(q("Defects this month", "186", "All plants", "blue"), q("Critical", "6", "Immediate containment", "orange"), q("Major", "42", "CAPA assessment", "violet"), q("Closed", "138", "Corrected or accepted", "mint")),
  20: m(q("Defect categories", "32", "Controlled catalog", "blue"), q("Critical rules", "6", "Stop and isolate", "orange"), q("Visual categories", "14", "Cosmetic review", "mint"), q("Process categories", "12", "Machine and mold", "violet")),
  21: m(q("Open rework jobs", "11", "Three plants", "blue"), q("Units in rework", "3,480", "FG and WIP", "orange"), q("Recovered this month", "9,240", "QC re-released", "mint"), q("Recovery yield", "91.6%", "Rolling 30 days", "violet")),
  22: m(q("Open complaints", "18", "All sources", "blue"), q("Under investigation", "7", "Root cause pending", "orange"), q("Closed in SLA", "92%", "Rolling quarter", "mint"), q("Repeat issues", "3", "CAPA candidate", "violet")),
  23: m(q("Case", "CC-2026-0042", "Export customer", "blue"), q("Product", "PET bottle", "500 ml", "mint"), q("Affected lot", "0925-B", "1,200 units traced", "orange"), q("Response due", "09 Oct", "Customer SLA", "violet")),
  24: m(q("Approved suppliers", "42", "Material + packaging", "blue"), q("First-pass acceptance", "96.8%", "Rolling 90 days", "mint"), q("Open SCAR", "5", "Corrective requests", "orange"), q("On-time response", "88%", "Supplier target 95%", "violet")),
  25: m(q("Rejection", "SR-2026-0029", "Blue masterbatch", "blue"), q("Rejected qty", "2,140 kg", "Batch MB-261004", "orange"), q("Color variance", "ΔE 3.1", "Limit ≤ 2.0", "violet"), q("Claim value", "৳ 642,000", "Supplier return", "mint")),
  26: m(q("Certificate", "QC-FG-2026-0214", "PET bottle lot", "blue"), q("Lot quantity", "84,000 pcs", "FG-PET-1006-A", "mint"), q("Tests passed", "4 / 4", "AQL 1.5", "violet"), q("Validity", "Current lot", "Digital signature", "orange")),
  27: m(q("COA", "COA-2026-0116", "PET resin", "blue"), q("Batch", "PET-261007", "28,000 kg", "mint"), q("Lab result", "Pass", "3 of 3 parameters", "violet"), q("Issue date", "07 Oct", "Material QA", "orange")),
  28: m(q("Timeline records", "611", "PET bottle family", "blue"), q("QC releases", "42", "Current year", "mint"), q("Defect reviews", "18", "Tooling linked", "violet"), q("Open action", "1", "Neck gauge due", "orange")),
  29: m(q("Pass yield", "97.9%", "October to date", "blue"), q("Trend", "+1.2 pt", "Versus April", "mint"), q("Defect rate", "2.1%", "All lines", "orange"), q("CAPA effectiveness", "83%", "Repeat risk reduced", "violet")),
  30: m(q("Monthly inspections", "1,284", "All plants", "blue"), q("First-pass yield", "97.9%", "Target 98%", "mint"), q("Held inventory", "৳ 3.8M", "12 open holds", "orange"), q("Supplier acceptance", "96.8%", "Rolling 90 days", "violet")),
};
