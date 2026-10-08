"use client";

import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { BranchCreateAside } from "./branch-create-aside";
import { BranchCreateForm } from "./branch-create-form";

export function BranchCreateMain({ notify }: { notify: Notify }) {
  return (
    <main className="main-content company-create-main branch-create-main" id="main-content">
      <div className="page-heading-row company-create-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">Organization / Branches / New</p>
          <h1>Add branch</h1>
          <p>Set up a new operating location under an existing company.</p>
        </div>
        <div className="company-heading-actions">
          <PageFilters onAction={notify} />
          <button type="submit" form="branch-create-form" className="primary-button save-company-button"><Icon name="check" size={17} />Create branch</button>
        </div>
      </div>
      <div className="company-create-layout">
        <BranchCreateForm notify={notify} />
        <BranchCreateAside />
      </div>
    </main>
  );
}
