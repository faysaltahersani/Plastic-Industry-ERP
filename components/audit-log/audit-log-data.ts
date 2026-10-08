export type AuditEventStatus = "Success" | "Review" | "Blocked";

export interface AuditEvent {
  id: number;
  event: string;
  user: string;
  module: string;
  record: string;
  dateTime: string;
  ipAddress: string;
  status: AuditEventStatus;
  ageHours: number;
}

const primaryEvents: AuditEvent[] = [
  { id: 1, event: "Company profile updated", user: "Sadia Rahman", module: "Organization", record: "DPI-001", dateTime: "06 Oct 2026 · 11:42", ipAddress: "103.12.45.18", status: "Success", ageHours: 20 },
  { id: 2, event: "Financial period closing", user: "Arif Chowdhury", module: "Finance", record: "SEP-2026", dateTime: "06 Oct 2026 · 10:18", ipAddress: "103.12.45.22", status: "Review", ageHours: 21 },
  { id: 3, event: "New branch created", user: "Farhana Islam", module: "Organization", record: "BR-019", dateTime: "06 Oct 2026 · 09:56", ipAddress: "103.12.45.31", status: "Success", ageHours: 22 },
  { id: 4, event: "User permission changed", user: "Admin User", module: "Access control", record: "USR-128", dateTime: "05 Oct 2026 · 17:34", ipAddress: "103.12.45.18", status: "Success", ageHours: 38 },
  { id: 5, event: "Factory address updated", user: "Mahmud Rahman", module: "Organization", record: "FAC-001", dateTime: "05 Oct 2026 · 16:21", ipAddress: "103.12.45.42", status: "Success", ageHours: 39 },
  { id: 6, event: "Document download", user: "Nusrat Jahan", module: "Documents", record: "DOC-842", dateTime: "05 Oct 2026 · 14:08", ipAddress: "103.12.45.36", status: "Success", ageHours: 41 },
  { id: 7, event: "Sign-in attempt blocked", user: "Unknown user", module: "Security", record: "AUTH-091", dateTime: "05 Oct 2026 · 12:43", ipAddress: "45.83.20.11", status: "Blocked", ageHours: 43 },
  { id: 8, event: "Fiscal year created", user: "Arif Chowdhury", module: "Finance", record: "FY-2027", dateTime: "04 Oct 2026 · 15:10", ipAddress: "103.12.45.22", status: "Success", ageHours: 65 },
];

const additionalEvents: Omit<AuditEvent, "id">[] = [
  { event: "Supplier account approved", user: "Tanvir Ahmed", module: "Procurement", record: "SUP-306", dateTime: "04 Oct 2026 · 12:22", ipAddress: "103.12.45.29", status: "Success", ageHours: 68 },
  { event: "Production target revised", user: "Mahmud Rahman", module: "Production", record: "PRO-884", dateTime: "04 Oct 2026 · 10:48", ipAddress: "103.12.45.42", status: "Review", ageHours: 70 },
  { event: "Inventory adjustment posted", user: "Samia Akter", module: "Inventory", record: "ADJ-261", dateTime: "03 Oct 2026 · 16:05", ipAddress: "103.12.45.51", status: "Success", ageHours: 89 },
  { event: "Password policy updated", user: "Admin User", module: "Security", record: "POL-014", dateTime: "03 Oct 2026 · 13:30", ipAddress: "103.12.45.18", status: "Success", ageHours: 92 },
  { event: "Export order released", user: "Farhana Islam", module: "Sales", record: "EXP-421", dateTime: "03 Oct 2026 · 11:18", ipAddress: "103.12.45.31", status: "Success", ageHours: 94 },
  { event: "Failed API authentication", user: "Integration service", module: "Security", record: "API-077", dateTime: "02 Oct 2026 · 18:51", ipAddress: "45.83.20.36", status: "Blocked", ageHours: 111 },
  { event: "Designation access changed", user: "Sadia Rahman", module: "Access control", record: "DSG-003", dateTime: "02 Oct 2026 · 15:42", ipAddress: "103.12.45.18", status: "Review", ageHours: 114 },
  { event: "Goods receipt verified", user: "Nusrat Jahan", module: "Warehouse", record: "GRN-278", dateTime: "02 Oct 2026 · 09:14", ipAddress: "103.12.45.36", status: "Success", ageHours: 120 },
  { event: "Department created", user: "Sadia Rahman", module: "Organization", record: "DEP-025", dateTime: "01 Oct 2026 · 17:46", ipAddress: "103.12.45.18", status: "Success", ageHours: 136 },
  { event: "Invoice posting reopened", user: "Arif Chowdhury", module: "Finance", record: "INV-527", dateTime: "01 Oct 2026 · 14:07", ipAddress: "103.12.45.22", status: "Review", ageHours: 140 },
  { event: "Machine record archived", user: "Mahmud Rahman", module: "Production", record: "MAC-024", dateTime: "01 Oct 2026 · 11:35", ipAddress: "103.12.45.42", status: "Success", ageHours: 142 },
  { event: "Role assignment completed", user: "Admin User", module: "Access control", record: "ROL-042", dateTime: "30 Sep 2026 · 16:40", ipAddress: "103.12.45.18", status: "Success", ageHours: 161 },
  { event: "Backup verification failed", user: "System service", module: "System", record: "BAK-109", dateTime: "30 Sep 2026 · 12:10", ipAddress: "127.0.0.1", status: "Blocked", ageHours: 166 },
  { event: "Purchase order approved", user: "Tanvir Ahmed", module: "Procurement", record: "PO-148", dateTime: "29 Sep 2026 · 15:26", ipAddress: "103.12.45.29", status: "Success", ageHours: 187 },
  { event: "Branch manager reassigned", user: "Sadia Rahman", module: "Organization", record: "BR-003", dateTime: "29 Sep 2026 · 11:12", ipAddress: "103.12.45.18", status: "Review", ageHours: 191 },
  { event: "System settings saved", user: "Admin User", module: "System", record: "CFG-001", dateTime: "28 Sep 2026 · 18:05", ipAddress: "103.12.45.18", status: "Success", ageHours: 208 },
];

export const auditEvents: AuditEvent[] = [
  ...primaryEvents,
  ...additionalEvents.map((event, index) => ({ ...event, id: index + primaryEvents.length + 1 })),
];

export function downloadAuditEvents(events: AuditEvent[], filename = "plasticpro-audit-log.csv") {
  const headings = ["Event", "User", "Module", "Record", "Date & time", "IP address", "Status"];
  const rows = events.map((event) => [event.event, event.user, event.module, event.record, event.dateTime, event.ipAddress, event.status]);
  const csv = [headings, ...rows].map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
