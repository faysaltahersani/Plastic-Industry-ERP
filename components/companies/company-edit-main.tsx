"use client";

import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { CompanyEditAside } from "./company-edit-aside";
import { CompanyEditForm } from "./company-edit-form";

export function CompanyEditMain({ code, notify }: { code: string; notify: Notify }) {
  return (
    <main className="main-content company-create-main company-edit-main" id="main-content">
      <div className="page-heading-row company-create-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">Organization / Companies / {code}</p>
          <h1>Edit company</h1>
          <p>Update company identity and contact information.</p>
        </div>
        <div className="company-heading-actions">
          <PageFilters onAction={notify} />
          <button type="submit" form="company-edit-form" className="primary-button save-company-button"><Icon name="check" size={17} />Save changes</button>
        </div>
      </div>
      <div className="company-create-layout">
        <CompanyEditForm code={code} notify={notify} />
        <CompanyEditAside />
      </div>
    </main>
  );
}
