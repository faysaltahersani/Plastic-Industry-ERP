"use client";

import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { AccessByRoleCard } from "./access-by-role-card";
import { AccessQuickActions } from "./access-quick-actions";
import { LoginActivityCard } from "./login-activity-card";
import { RecentUserActivity } from "./recent-user-activity";
import { UserAccessSummary } from "./user-access-summary";

export function UserAccessMain({ notify }: { notify: Notify }) {
  return (
    <main className="main-content user-access-main" id="main-content">
      <div className="page-heading-row"><div className="page-heading"><p className="breadcrumb">User access / Overview</p><h1>User, Role &amp; Permission</h1><p>Control user accounts, role assignments and secure access across the ERP.</p></div><PageFilters onAction={notify} /></div>
      <UserAccessSummary />
      <section className="user-access-overview-grid" aria-label="User access analytics and actions"><LoginActivityCard notify={notify} /><AccessByRoleCard /><AccessQuickActions notify={notify} /></section>
      <RecentUserActivity />
    </main>
  );
}
