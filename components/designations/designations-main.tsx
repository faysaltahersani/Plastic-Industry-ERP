"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { DesignationAddModal } from "./designation-add-modal";
import { initialDesignations, type Designation } from "./designations-data";
import { DesignationInsights, DesignationSummary } from "./designation-summary";
import { DesignationsTable } from "./designations-table";

export function DesignationsMain({ notify }: { notify: Notify }) {
  const [designations, setDesignations] = useState(initialDesignations);
  const [addOpen, setAddOpen] = useState(false);

  const createDesignation = (designation: Omit<Designation, "id">) => {
    setDesignations((current) => [...current, { ...designation, id: Math.max(...current.map((item) => item.id), 0) + 1 }]);
    setAddOpen(false);
    notify(`${designation.title} added`);
  };

  const deactivateDesignation = (id: number) => {
    setDesignations((current) => current.map((designation) => designation.id === id ? { ...designation, status: "Inactive" } : designation));
    notify("Designation deactivated");
  };

  return (
    <main className="main-content designations-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading"><p className="breadcrumb">Organization / Designations</p><h1>Designations</h1><p>Define job titles, levels and functional roles.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><button type="button" className="primary-button add-designation-button" onClick={() => setAddOpen(true)}><Icon name="plus" size={18} />Add designation</button></div>
      </div>
      <DesignationSummary />
      <DesignationsTable designations={designations} notify={notify} onDeactivate={deactivateDesignation} />
      <DesignationInsights />
      {addOpen && <DesignationAddModal onClose={() => setAddOpen(false)} onCreate={createDesignation} />}
    </main>
  );
}
