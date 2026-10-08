import type { IconName } from "@/components/icons";

export type AccessTone = "blue" | "mint" | "violet" | "orange" | "rose";

export interface AccessMetric {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone: AccessTone;
}

export interface AccessUser {
  initials: string;
  name: string;
  email: string;
  employeeId: string;
  role: string;
  branch: string;
  lastLogin: string;
  status: "Active" | "Invited" | "Suspended";
  tone: AccessTone;
}

export const accessUsers: AccessUser[] = [
  { initials: "SA", name: "Sadia Rahman", email: "sadia.rahman@deltapolymer.com.bd", employeeId: "EMP-1001", role: "System Admin", branch: "Head Office", lastLogin: "07 Oct 2026 · 09:42", status: "Active", tone: "blue" },
  { initials: "AC", name: "Arif Chowdhury", email: "arif.chowdhury@deltapolymer.com.bd", employeeId: "EMP-1002", role: "Finance Manager", branch: "Head Office", lastLogin: "07 Oct 2026 · 09:18", status: "Active", tone: "mint" },
  { initials: "MR", name: "Mahmud Rahman", email: "mahmud.rahman@deltapolymer.com.bd", employeeId: "EMP-1003", role: "Factory Manager", branch: "Gazipur Plant", lastLogin: "07 Oct 2026 · 08:56", status: "Active", tone: "violet" },
  { initials: "FI", name: "Farhana Islam", email: "farhana.islam@deltapolymer.com.bd", employeeId: "EMP-1004", role: "Export Executive", branch: "Chattogram Office", lastLogin: "06 Oct 2026 · 17:24", status: "Active", tone: "orange" },
  { initials: "NJ", name: "Nusrat Jahan", email: "nusrat.jahan@deltapolymer.com.bd", employeeId: "EMP-1005", role: "QA Lead", branch: "Gazipur Plant", lastLogin: "06 Oct 2026 · 16:51", status: "Active", tone: "blue" },
  { initials: "TA", name: "Tanvir Ahmed", email: "tanvir.ahmed@deltapolymer.com.bd", employeeId: "EMP-1006", role: "Procurement Officer", branch: "Head Office", lastLogin: "06 Oct 2026 · 15:33", status: "Active", tone: "mint" },
  { initials: "SK", name: "Samia Akter", email: "samia.akter@deltapolymer.com.bd", employeeId: "EMP-1007", role: "HR Manager", branch: "Head Office", lastLogin: "05 Oct 2026 · 11:08", status: "Invited", tone: "violet" },
  { initials: "IH", name: "Imran Hossain", email: "imran.hossain@deltapolymer.com.bd", employeeId: "EMP-1008", role: "Maintenance Supervisor", branch: "Gazipur Plant", lastLogin: "04 Oct 2026 · 10:27", status: "Suspended", tone: "orange" },
];

export interface AccessRole {
  initials: string;
  name: string;
  subtitle: string;
  code: string;
  moduleScope: string;
  accessLevel: string;
  users: number;
  status: "Active" | "System role";
  tone: AccessTone;
}

export const accessRoles: AccessRole[] = [
  { initials: "SA", name: "System Administrator", subtitle: "All modules", code: "ROL-001", moduleScope: "All modules", accessLevel: "Full access", users: 3, status: "System role", tone: "blue" },
  { initials: "FM", name: "Factory Manager", subtitle: "Production + Inventory", code: "ROL-002", moduleScope: "Production + Inventory", accessLevel: "Manager", users: 12, status: "Active", tone: "mint" },
  { initials: "FM", name: "Finance Manager", subtitle: "Finance + Costing", code: "ROL-003", moduleScope: "Finance + Costing", accessLevel: "Manager", users: 5, status: "Active", tone: "violet" },
  { initials: "PO", name: "Procurement Officer", subtitle: "Purchase + Import", code: "ROL-004", moduleScope: "Purchase + Import", accessLevel: "Operator", users: 18, status: "Active", tone: "orange" },
  { initials: "QL", name: "QA Lead", subtitle: "Quality + Production", code: "ROL-005", moduleScope: "Quality + Production", accessLevel: "Approver", users: 8, status: "Active", tone: "blue" },
  { initials: "EE", name: "Export Executive", subtitle: "Export + Sales", code: "ROL-006", moduleScope: "Export + Sales", accessLevel: "Operator", users: 11, status: "Active", tone: "mint" },
  { initials: "HM", name: "HR Manager", subtitle: "HR + Payroll", code: "ROL-007", moduleScope: "HR + Payroll", accessLevel: "Manager", users: 4, status: "Active", tone: "violet" },
  { initials: "RA", name: "Read-only Auditor", subtitle: "All modules", code: "ROL-008", moduleScope: "All modules", accessLevel: "View only", users: 2, status: "Active", tone: "orange" },
];

export const userDirectoryMetrics: AccessMetric[] = [
  { label: "Total users", value: "94", note: "Across 6 companies", icon: "people", tone: "blue" },
  { label: "Active users", value: "86", note: "Currently enabled", icon: "check", tone: "mint" },
  { label: "Pending invites", value: "5", note: "Not yet activated", icon: "app-grid", tone: "violet" },
  { label: "Suspended", value: "3", note: "Access blocked", icon: "app-grid", tone: "orange" },
];

export const roleDirectoryMetrics: AccessMetric[] = [
  { label: "Configured roles", value: "12", note: "Across all companies", icon: "app-grid", tone: "blue" },
  { label: "System roles", value: "2", note: "Protected defaults", icon: "shield", tone: "mint" },
  { label: "Custom roles", value: "10", note: "Business functions", icon: "people", tone: "violet" },
  { label: "Assigned users", value: "86", note: "Active access", icon: "check", tone: "orange" },
];

export const permissionMatrix = [
  ["Organization & Administration", "F", "V", "V", "V", "V", "V"],
  ["User, Role & Permission", "F", "—", "—", "—", "—", "—"],
  ["Production Management", "F", "M", "V", "V", "E", "V"],
  ["Warehouse & Inventory", "F", "M", "V", "E", "V", "V"],
  ["Supplier & Procurement", "F", "V", "V", "M", "V", "—"],
  ["Quality Control (QA)", "F", "E", "—", "V", "M", "V"],
  ["Accounting & Finance", "F", "V", "M", "V", "—", "V"],
  ["Export Management", "F", "V", "V", "V", "V", "M"],
  ["Reports & MIS", "F", "E", "M", "E", "E", "E"],
];

export const sessionRows = [
  ["Sadia Rahman", "Windows · Chrome 129", "103.12.45.18", "Dhaka", "07 Oct · 09:42", "Just now", "Active"],
  ["Arif Chowdhury", "Windows · Edge 129", "103.12.45.22", "Dhaka", "07 Oct · 09:18", "2 min ago", "Active"],
  ["Mahmud Rahman", "Android · Chrome", "103.12.45.42", "Gazipur", "07 Oct · 08:56", "11 min ago", "Active"],
  ["Farhana Islam", "macOS · Safari", "103.12.45.31", "Chattogram", "06 Oct · 17:24", "Yesterday", "Expired"],
  ["Nusrat Jahan", "Windows · Chrome 129", "103.12.45.36", "Gazipur", "06 Oct · 16:51", "Yesterday", "Expired"],
  ["Tanvir Ahmed", "Windows · Edge 129", "103.12.45.25", "Dhaka", "06 Oct · 15:33", "Yesterday", "Expired"],
  ["Unknown user", "Unknown device", "45.83.20.11", "Unknown", "06 Oct · 12:43", "—", "Blocked"],
  ["Samia Akter", "Windows · Chrome 129", "103.12.45.29", "Dhaka", "05 Oct · 11:08", "2 days ago", "Expired"],
];

export const activityRows = [
  ["User invited", "Sadia Rahman", "Samia Akter", "User Management", "07 Oct · 11:24", "103.12.45.18", "Success"],
  ["Role permission changed", "Sadia Rahman", "Factory Manager", "Permission Matrix", "07 Oct · 10:42", "103.12.45.18", "Approved"],
  ["MFA reset requested", "Arif Chowdhury", "Tanvir Ahmed", "Authentication", "07 Oct · 09:56", "103.12.45.22", "Pending"],
  ["User signed in", "Arif Chowdhury", "Arif Chowdhury", "Authentication", "07 Oct · 09:18", "103.12.45.22", "Success"],
  ["Access revoked", "Sadia Rahman", "Imran Hossain", "User Management", "06 Oct · 16:08", "103.12.45.18", "Success"],
  ["Role assigned", "Mahmud Rahman", "Rashed Karim", "Role Management", "06 Oct · 14:17", "103.12.45.42", "Success"],
  ["Sign-in blocked", "Security System", "Unknown user", "Authentication", "06 Oct · 12:43", "45.83.20.11", "Blocked"],
  ["Session terminated", "Sadia Rahman", "Imran Hossain", "Session Control", "05 Oct · 17:22", "103.12.45.18", "Success"],
];
