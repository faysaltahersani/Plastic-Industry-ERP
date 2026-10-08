import type { IconName } from "@/components/icons";

export const userAccessMetrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
  { label: "Total users", value: "94", note: "86 active users", icon: "people", tone: "blue" },
  { label: "Active roles", value: "12", note: "Across 26 modules", icon: "app-grid", tone: "mint" },
  { label: "Pending invites", value: "5", note: "Awaiting activation", icon: "app-grid", tone: "violet" },
  { label: "Online sessions", value: "27", note: "Signed in now", icon: "app-grid", tone: "orange" },
  { label: "Access alerts", value: "3", note: "Require review", icon: "shield", tone: "rose" },
];

export const loginActivity = [
  { day: "Thu", value: 51 }, { day: "Fri", value: 68 }, { day: "Sat", value: 55 }, { day: "Sun", value: 86 },
  { day: "Mon", value: 75 }, { day: "Tue", value: 98 }, { day: "Wed", value: 89 },
];

export const roleGroups = [
  { label: "Operations", value: 38, tone: "blue" },
  { label: "Finance", value: 19, tone: "mint" },
  { label: "Admin", value: 12, tone: "violet" },
  { label: "Other", value: 17, tone: "orange" },
];

export const accessQuickActions: Array<{ label: string; icon: IconName; tone: string }> = [
  { label: "Add user", icon: "user-plus", tone: "blue" },
  { label: "Create role", icon: "key", tone: "mint" },
  { label: "Permissions", icon: "lock", tone: "violet" },
  { label: "Audit log", icon: "shield", tone: "orange" },
  { label: "Send invite", icon: "mail", tone: "rose" },
  { label: "Sessions", icon: "monitor", tone: "sky" },
];

export interface UserActivity {
  id: number;
  initials: string;
  name: string;
  email: string;
  event: string;
  module: string;
  time: string;
  result: "Success" | "Review";
}

export const recentUserActivity: UserActivity[] = [
  { id: 1, initials: "SA", name: "Sadia Rahman", email: "sadia.rahman@deltapolymer.com.bd", event: "Role permission updated", module: "Access Control", time: "07 Oct · 10:42", result: "Success" },
  { id: 2, initials: "AC", name: "Arif Chowdhury", email: "arif.chowdhury@deltapolymer.com.bd", event: "Signed in with MFA", module: "Authentication", time: "07 Oct · 09:18", result: "Success" },
  { id: 3, initials: "MR", name: "Mahmud Rahman", email: "mahmud.rahman@deltapolymer.com.bd", event: "Factory access granted", module: "Organization", time: "07 Oct · 08:56", result: "Success" },
  { id: 4, initials: "NJ", name: "Nusrat Jahan", email: "nusrat.jahan@deltapolymer.com.bd", event: "Session ended remotely", module: "Session Control", time: "06 Oct · 17:24", result: "Review" },
  { id: 5, initials: "FI", name: "Farhana Islam", email: "farhana.islam@deltapolymer.com.bd", event: "User invitation accepted", module: "User Management", time: "06 Oct · 15:09", result: "Success" },
];
