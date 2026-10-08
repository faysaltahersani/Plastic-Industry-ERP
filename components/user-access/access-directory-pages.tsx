"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { AppShell, type Notify } from "@/components/layout/app-shell";
import { accessRoles, accessUsers, roleDirectoryMetrics, userDirectoryMetrics } from "./access-pages-data";
import { AccessIdentity, AccessInsights, AccessMetricGrid, AccessPageHeader, AccessPagination, AccessStatus, AccessToolbar } from "./access-shared";

function UsersMain({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const users = useMemo(() => accessUsers.filter((user) => `${user.name} ${user.email} ${user.employeeId}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <main className="main-content access-module-main" id="main-content">
    <AccessPageHeader breadcrumb="User access / Users" title="Users" description="Manage accounts, assignments and access status across companies." notify={notify} action={{ label: "Add user", href: "/user-access/users/new" }} />
    <AccessMetricGrid metrics={userDirectoryMetrics} />
    <section className="company-directory-panel access-directory-panel" aria-label="User directory">
      <AccessToolbar query={query} setQuery={setQuery} placeholder="Search users by name, email or ID" notify={notify} />
      <div className="company-table-scroll"><table className="company-table access-directory-table"><thead><tr><th>User</th><th>Employee ID</th><th>Role</th><th>Branch</th><th>Last login</th><th>Status</th><th /></tr></thead><tbody>{users.map((user) => <tr key={user.employeeId}><td data-label="User"><AccessIdentity initials={user.initials} name={user.name} subtitle={user.email} tone={user.tone} href={`/user-access/users/${user.employeeId}`} /></td><td data-label="Employee ID" className="company-code">{user.employeeId}</td><td data-label="Role">{user.role}</td><td data-label="Branch">{user.branch}</td><td data-label="Last login">{user.lastLogin}</td><td data-label="Status"><AccessStatus status={user.status} /></td><td data-label="Actions"><button type="button" className="row-more-button" onClick={() => notify(`${user.name} actions opened`)} aria-label={`${user.name} actions`}><Icon name="more" size={16} /></button></td></tr>)}</tbody></table></div>
      <AccessPagination text={`Showing 1–${users.length} of 94 users`} />
    </section>
    <AccessInsights items={[{ icon: "shield", tone: "blue", label: "MFA coverage", note: "78 users protected", value: "83%" }, { icon: "mail", tone: "mint", label: "Invite queue", note: "5 invitations awaiting response", value: "Review →" }, { icon: "clock", tone: "orange", label: "Access review", note: "Next scheduled review", value: "15 Oct" }]} />
  </main>;
}

function RolesMain({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const roles = useMemo(() => accessRoles.filter((role) => `${role.name} ${role.code}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <main className="main-content access-module-main" id="main-content">
    <AccessPageHeader breadcrumb="User access / Roles" title="Roles" description="Define reusable job-based access for each ERP module." notify={notify} action={{ label: "Add role", href: "/user-access/roles/new" }} />
    <AccessMetricGrid metrics={roleDirectoryMetrics} />
    <section className="company-directory-panel access-directory-panel" aria-label="Role directory">
      <AccessToolbar query={query} setQuery={setQuery} placeholder="Search roles by name or code" notify={notify} firstFilter="All access levels" secondFilter="All companies" />
      <div className="company-table-scroll"><table className="company-table access-directory-table"><thead><tr><th>Role</th><th>Code</th><th>Module scope</th><th>Access level</th><th>Users</th><th>Status</th><th /></tr></thead><tbody>{roles.map((role) => <tr key={role.code}><td data-label="Role"><AccessIdentity initials={role.initials} name={role.name} subtitle={role.subtitle} tone={role.tone} href={role.code === "ROL-002" ? "/user-access/roles/ROL-002" : undefined} /></td><td data-label="Code" className="company-code">{role.code}</td><td data-label="Module scope">{role.moduleScope}</td><td data-label="Access level">{role.accessLevel}</td><td data-label="Users">{role.users} users</td><td data-label="Status"><AccessStatus status={role.status} /></td><td data-label="Actions"><button type="button" className="row-more-button" onClick={() => notify(`${role.name} actions opened`)} aria-label={`${role.name} actions`}><Icon name="more" size={16} /></button></td></tr>)}</tbody></table></div>
      <AccessPagination text={`Showing 1–${roles.length} of 12 roles`} />
    </section>
    <AccessInsights items={[{ icon: "shield", tone: "blue", label: "Role policy", note: "Least-privilege policy active", value: "Enabled" }, { icon: "people", tone: "mint", label: "Most assigned", note: "Factory Manager", value: "12 users" }, { icon: "clock", tone: "orange", label: "Next review", note: "Quarterly role audit", value: "15 Oct" }]} />
  </main>;
}

export function UsersScreen() { return <AppShell>{(notify) => <UsersMain notify={notify} />}</AppShell>; }
export function RolesScreen() { return <AppShell>{(notify) => <RolesMain notify={notify} />}</AppShell>; }
