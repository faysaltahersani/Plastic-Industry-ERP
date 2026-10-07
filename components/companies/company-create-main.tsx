"use client";

import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { CompanyCreateAside } from "./company-create-aside";
import { CompanyCreateForm } from "./company-create-form";

export function CompanyCreateMain({ notify }: { notify: Notify }) {
  return (
    <main className="main-content company-create-main" id="main-content">
      <div className="page-heading-row company-create-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">Organization / Companies / New</p>
          <h1>Add company</h1>
          <p>Create a legal entity and define its primary operating details.</p>
        </div>
        <div className="company-heading-actions">
          <PageFilters onAction={notify} />
          <button type="submit" form="company-create-form" className="primary-button save-company-button"><Icon name="check" size={17} />Save company</button>
        </div>
      </div>
      <div className="company-create-layout">
        <CompanyCreateForm notify={notify} />
        <CompanyCreateAside />
      </div>
    </main>
  );
}
