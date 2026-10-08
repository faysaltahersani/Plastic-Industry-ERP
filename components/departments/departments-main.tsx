"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { addedDepartmentsKey, initialDepartments, type Department } from "./departments-data";
import { DepartmentInsights, DepartmentSummary } from "./department-summary";
import { DepartmentsTable } from "./departments-table";

export function DepartmentsMain({ notify }: { notify: Notify }) {
  const [departments, setDepartments] = useState(initialDepartments);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(addedDepartmentsKey) ?? "[]") as Department[];
      if (Array.isArray(saved) && saved.length) setDepartments([...initialDepartments, ...saved]);
    } catch {
      window.localStorage.removeItem(addedDepartmentsKey);
    }
  }, []);

  const deactivateDepartment = (id: number) => {
    setDepartments((current) => current.map((department) => department.id === id ? { ...department, status: "Inactive" } : department));
    notify("Department deactivated");
  };

  return (
    <main className="main-content departments-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading"><p className="breadcrumb">Organization / Departments</p><h1>Departments</h1><p>Manage functional teams and reporting ownership.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><Link href="/departments/new" className="primary-button add-department-button"><Icon name="plus" size={18} />Add department</Link></div>
      </div>
      <DepartmentSummary departments={departments} />
      <DepartmentsTable departments={departments} notify={notify} onDeactivate={deactivateDepartment} />
      <DepartmentInsights />
    </main>
  );
}
