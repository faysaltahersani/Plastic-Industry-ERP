"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { BranchAddModal } from "./branch-add-modal";
import { initialBranches, type Branch } from "./branches-data";
import { BranchInsights, BranchSummary } from "./branch-summary";
import { BranchesTable } from "./branches-table";

export function BranchesMain({ notify }: { notify: Notify }) {
  const [branches, setBranches] = useState(initialBranches);
  const [addingBranch, setAddingBranch] = useState(false);

  const addBranch = (branch: Branch) => {
    setBranches((current) => [...current, branch]);
    setAddingBranch(false);
    notify(`${branch.name} added`);
  };

  const deactivateBranch = (id: number) => {
    setBranches((current) => current.map((branch) => branch.id === id ? { ...branch, status: "Inactive" } : branch));
    notify("Branch deactivated");
  };

  return (
    <main className="main-content branches-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading"><p className="breadcrumb">Organization / Branches</p><h1>Branches</h1><p>View and manage corporate, factory and sales offices.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><button type="button" className="primary-button add-branch-button" onClick={() => setAddingBranch(true)}><Icon name="plus" size={18} />Add branch</button></div>
      </div>
      <BranchSummary total={branches.length} />
      <BranchesTable branches={branches} notify={notify} onDeactivate={deactivateBranch} />
      <BranchInsights />
      {addingBranch && <BranchAddModal onClose={() => setAddingBranch(false)} onAdd={addBranch} />}
    </main>
  );
}
