"use client";

import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { FactoryCreateAside } from "./factory-create-aside";
import { FactoryCreateForm } from "./factory-create-form";

export function FactoryCreateMain({ notify }: { notify: Notify }) {
  return (
    <main className="main-content company-create-main branch-create-main factory-create-main" id="main-content">
      <div className="page-heading-row company-create-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">Organization / Factories / New</p>
          <h1>Add factory</h1>
          <p>Register a production site and its operating profile.</p>
        </div>
        <div className="company-heading-actions">
          <PageFilters onAction={notify} />
          <button type="submit" form="factory-create-form" className="primary-button save-company-button"><Icon name="check" size={17} />Create factory</button>
        </div>
      </div>
      <div className="company-create-layout">
        <FactoryCreateForm notify={notify} />
        <FactoryCreateAside />
      </div>
    </main>
  );
}
