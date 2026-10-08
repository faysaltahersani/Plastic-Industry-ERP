"use client";

import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { AppShell, type Notify } from "@/components/layout/app-shell";
import { AccessMetricGrid, AccessPageHeader, AccessStatus, InfoCard, SectionTabs } from "./access-shared";
import { accessRoles, accessUsers, type AccessMetric, type AccessRole, type AccessUser } from "./access-pages-data";

function userDepartment(role: string) {
  if (role.includes("Finance")) return "Accounting & Finance";
  if (role.includes("Factory") || role.includes("Maintenance")) return "Production Management";
  if (role.includes("QA")) return "Quality Control";
  if (role.includes("Procurement")) return "Supplier & Procurement";
  if (role.includes("Export")) return "Export Operations";
  if (role.includes("HR")) return "Human Resources";
  return "Organization & Administration";
}

function mobileFor(user: AccessUser) {
  const suffix = Number(user.employeeId.slice(-2)) || 1;
  return `+880 1712 ${String(884205 + suffix * 137).slice(-6).replace(/(\d{3})(\d{3})/, "$1 $2")}`;
}

function UserProfileHero({ user }: { user: AccessUser }) {
  return <section className="company-profile-hero access-profile-hero"><span className="company-profile-avatar access-user-avatar">{user.initials}</span><div className="company-profile-copy"><h2>{user.name}</h2><p>{user.role} · Delta Polymer Industries Ltd.</p><div><span>{user.employeeId}</span><span>{user.branch}</span><span>{user.email}</span></div></div><AccessStatus status={user.status} /></section>;
}

function RoleProfileHero({ role }: { role: AccessRole }) {
  return <section className="company-profile-hero access-profile-hero"><span className="company-profile-avatar access-role-avatar"><Icon name="key" size={23} /></span><div className="company-profile-copy"><h2>{role.name}</h2><p>{role.subtitle} · Delta Polymer Industries Ltd.</p><div><span>{role.code}</span><span>{role.accessLevel} level</span><span>Created 12 Jan 2025</span></div></div><AccessStatus status={role.status} /></section>;
}

function DetailList({ items }: { items: Array<[string, string]> }) { return <dl className="company-information-list access-detail-list">{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>; }

function RecentActivity({ user }: { user: AccessUser }) { return <InfoCard title="Recent activity" subtitle="Changes across this record" className="access-activity-card"><ul className="company-activity-list"><li><i className="activity-violet" /><div><strong>{user.status === "Invited" ? "Invitation sent" : "Successful sign-in"}</strong><span>{user.status === "Invited" ? `Access invitation sent to ${user.email}` : `Chrome on Windows · ${user.branch}`}</span></div><time>{user.lastLogin.split("·").at(-1)?.trim()}</time></li><li><i className="activity-orange" /><div><strong>Permission updated</strong><span>{user.role} role assigned</span></div><time>Yesterday</time></li></ul></InfoCard>; }

function UserDetailsMain({ id, notify }: { id: string; notify: Notify }) {
  const user = accessUsers.find((item) => item.employeeId.toLowerCase() === id.toLowerCase()) ?? accessUsers[0];
  const [lastDate = "07 Oct 2026", lastTime = "09:42"] = user.lastLogin.split(" · ");
  const mfaEnabled = user.status === "Active";
  const metrics: AccessMetric[] = [{ label: "Assigned roles", value: user.role === "System Admin" ? "2" : "1", note: user.role === "System Admin" ? "Primary + delegated" : "Primary role", icon: "app-grid", tone: "blue" }, { label: "Modules", value: user.role === "System Admin" ? "26" : "8", note: "Available to user", icon: "app-grid", tone: "mint" }, { label: "Last sign-in", value: lastTime, note: lastDate, icon: "clock", tone: "violet" }, { label: "MFA status", value: mfaEnabled ? "Enabled" : "Pending", note: mfaEnabled ? "Authenticator app" : "Action required", icon: "shield", tone: "orange" }];
  return <main className="main-content access-module-main" id="main-content"><AccessPageHeader breadcrumb={`User access / Users / ${user.employeeId}`} title="User details" description="Review profile, effective access and recent sign-in activity." notify={notify} action={{ label: "Edit user", href: `/user-access/users/${user.employeeId}/edit`, icon: "app-grid" }} /><UserProfileHero user={user} /><AccessMetricGrid metrics={metrics} /><SectionTabs tabs={["Overview", "Permissions", "Sessions", "Activity"]} /><div className="access-detail-grid"><InfoCard title="Profile & organization" className="access-profile-information"><DetailList items={[["Full name", user.name], ["Employee ID", user.employeeId], ["Work email", user.email], ["Mobile", mobileFor(user)], ["Company", "Delta Polymer Industries Ltd."], ["Branch", user.branch], ["Department", userDepartment(user.role)], ["Designation", user.role]]} /></InfoCard><InfoCard title="Access summary" subtitle="Effective permissions from assigned roles" className="access-summary-card"><ul className="access-role-list"><li><span><Icon name="key" size={14} />{user.role}</span><b>Primary</b></li>{user.role === "System Admin" && <li><span><Icon name="shield" size={14} />Audit Reviewer</span><b className="delegated">Delegated</b></li>}</ul><p className="access-mfa-note"><Icon name="shield" size={18} /><span><strong>{mfaEnabled ? "Multi-factor authentication is active" : "Multi-factor authentication setup pending"}</strong><small>{mfaEnabled ? `Last verified on ${lastDate} at ${lastTime}` : "Complete verification before the next sign-in"}</small></span></p></InfoCard><RecentActivity user={user} /><InfoCard title="Active sessions" subtitle="Devices currently signed in" className="access-sessions-card"><ul className="access-session-list">{user.status === "Active" ? <><li><Icon name="monitor" size={18} /><span><strong>Windows · Chrome 129</strong><small>{user.branch} · Current session</small></span><AccessStatus status="Active" /></li><li><Icon name="monitor" size={18} /><span><strong>Android · Chrome Mobile</strong><small>{user.branch} · 2 hours ago</small></span><AccessStatus status="Active" /></li></> : <li><Icon name="monitor" size={18} /><span><strong>No active sessions</strong><small>{user.status === "Invited" ? "Account activation is pending" : "Account access is suspended"}</small></span><AccessStatus status={user.status} /></li>}</ul></InfoCard></div></main>;
}

function roleModules(role: AccessRole): Array<[IconName, string, string]> {
  if (role.moduleScope === "All modules") return [["building", "Organization & Administration", "Full access"], ["factory", "Production Management", "Full access"], ["building", "Warehouse & Inventory", "Full access"], ["document", "Reports & MIS", "View · Export"]];
  const names = role.moduleScope.split(" + ");
  return [...names.map((name, index) => [index ? "building" : "factory", name.includes("Management") ? name : `${name} Management`, role.accessLevel === "View only" ? "View" : "View · Create · Edit"] as [IconName, string, string]), ["document", "Reports & MIS", "View · Export"]];
}

function RoleDetailsMain({ id, notify }: { id: string; notify: Notify }) {
  const role = accessRoles.find((item) => item.code.toLowerCase() === id.toLowerCase()) ?? accessRoles[0];
  const assigned = accessUsers.filter((user) => user.role.toLowerCase().includes(role.name.split(" ")[0].toLowerCase()));
  const displayedUsers = (assigned.length ? assigned : accessUsers.slice(0, 3)).slice(0, 3);
  const modules = roleModules(role);
  const metrics: AccessMetric[] = [{ label: "Assigned users", value: String(role.users), note: role.moduleScope === "All modules" ? "Across all companies" : "Across operating sites", icon: "people", tone: "blue" }, { label: "Modules", value: role.moduleScope === "All modules" ? "26" : String(Math.max(2, modules.length + 4)), note: "Available modules", icon: "app-grid", tone: "mint" }, { label: "Permission rules", value: String(22 + role.users), note: "Defined actions", icon: "app-grid", tone: "violet" }, { label: "Last reviewed", value: "22 Sep", note: "Security team", icon: "shield", tone: "orange" }];
  return <main className="main-content access-module-main" id="main-content"><AccessPageHeader breadcrumb={`User access / Roles / ${role.code}`} title="Role details" description="View access scope, assigned users and role change history." notify={notify} action={{ label: "Edit role", icon: "app-grid", onClick: () => notify(`${role.name} editor opened`) }} /><RoleProfileHero role={role} /><AccessMetricGrid metrics={metrics} /><SectionTabs tabs={["Overview", "Permissions", "Assigned users", "History"]} /><div className="access-role-detail-grid"><InfoCard title="Module access" subtitle="Permissions included in this role" className="role-module-card"><ul>{modules.map(([icon, label, permission]) => <li key={label}><span><Icon name={icon} size={17} /><strong>{label}</strong></span><b>{permission}</b></li>)}</ul></InfoCard><InfoCard title="Role governance" subtitle="Ownership and control" className="role-governance-card"><DetailList items={[["Role owner", displayedUsers[0]?.name ?? "Security Administrator"], ["Company scope", "Delta Polymer Industries"], ["Data scope", role.moduleScope === "All modules" ? "All locations" : "Assigned locations"], ["Approval level", role.accessLevel], ["Review cycle", "Every 90 days"], ["Next review", "15 Dec 2026"]]} /></InfoCard><InfoCard title="Assigned users" subtitle="People who currently hold this role" className="role-assigned-users"><Link href="/user-access/users">View all →</Link><ul>{displayedUsers.map((user) => <li key={user.employeeId}><span className={`access-avatar access-avatar-${user.tone}`}>{user.initials}</span><span><strong>{user.name}</strong><small>{user.email}</small></span><em>{user.branch}</em><AccessStatus status={user.status} /></li>)}</ul></InfoCard></div></main>;
}

export function UserDetailsScreen({ id }: { id: string }) { return <AppShell>{(notify) => <UserDetailsMain id={id} notify={notify} />}</AppShell>; }
export function RoleDetailsScreen({ id }: { id: string }) { return <AppShell>{(notify) => <RoleDetailsMain id={id} notify={notify} />}</AppShell>; }
