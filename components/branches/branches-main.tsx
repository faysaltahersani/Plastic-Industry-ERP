"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { addedBranchesKey, initialBranches, type Branch } from "./branches-data";
import { BranchInsights, BranchSummary } from "./branch-summary";
import { BranchesTable } from "./branches-table";

export function BranchesMain({ notify }: { notify: Notify }) {
  const [branches, setBranches] = useState(initialBranches);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(addedBranchesKey) ?? "[]") as Branch[];
      if (Array.isArray(saved) && saved.length) setBranches([...initialBranches, ...saved]);
    } catch {
      window.localStorage.removeItem(addedBranchesKey);
    }
  }, []);

  const deactivateBranch = (id: number) => {
    setBranches((current) => current.map((branch) => branch.id === id ? { ...branch, status: "Inactive" } : branch));
    notify("Branch deactivated");
  };

  return (
    <main className="main-content branches-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading"><p className="breadcrumb">Organization / Branches</p><h1>Branches</h1><p>View and manage corporate, factory and sales offices.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><Link href="/branches/new" className="primary-button add-branch-button"><Icon name="plus" size={18} />Add branch</Link></div>
      </div>
      <BranchSummary total={branches.length} />
      <BranchesTable branches={branches} notify={notify} onDeactivate={deactivateBranch} />
      <BranchInsights />
    </main>
  );
}
