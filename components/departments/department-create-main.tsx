"use client";

import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { DepartmentCreateAside } from "./department-create-aside";
import { DepartmentCreateForm } from "./department-create-form";

export function DepartmentCreateMain({ notify }: { notify: Notify }) {
  return (
    <main className="main-content company-create-main branch-create-main department-create-main" id="main-content">
      <div className="page-heading-row company-create-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">Organization / Departments / New</p>
          <h1>Add department</h1>
          <p>Create a functional team and define its reporting line.</p>
        </div>
        <div className="company-heading-actions">
          <PageFilters onAction={notify} />
          <button type="submit" form="department-create-form" className="primary-button save-company-button"><Icon name="check" size={17} />Create department</button>
        </div>
      </div>
      <div className="company-create-layout">
        <DepartmentCreateForm notify={notify} />
        <DepartmentCreateAside />
      </div>
    </main>
  );
}
