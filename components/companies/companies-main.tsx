"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { CompanyInsights, CompanySummary } from "./company-summary";
import { CompaniesTable } from "./companies-table";
import { initialCompanies, type Company } from "./companies-data";
import { applyCompanyEdit, companyEditsKey, type CompanyEditValues } from "./company-edit-data";

interface CompaniesMainProps {
  notify: Notify;
}

export function CompaniesMain({ notify }: CompaniesMainProps) {
  const [companies, setCompanies] = useState(initialCompanies);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("plasticpro-added-companies") ?? "[]") as Company[];
      const edits = JSON.parse(window.localStorage.getItem(companyEditsKey) ?? "{}") as Record<string, CompanyEditValues>;
      const allCompanies = Array.isArray(saved) ? [...initialCompanies, ...saved] : initialCompanies;
      setCompanies(allCompanies.map((company) => applyCompanyEdit(company, edits[company.code])));
    } catch {
      window.localStorage.removeItem("plasticpro-added-companies");
    }
  }, []);

  const archiveCompany = (id: number) => {
    setCompanies((current) => current.map((company) => company.id === id ? { ...company, status: "Inactive" } : company));
    notify("Company archived");
  };

  return (
    <main className="main-content companies-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">Organization / Companies</p>
          <h1>Companies</h1>
          <p>Manage legal entities, operating scope and company profiles.</p>
        </div>
        <div className="company-heading-actions">
          <PageFilters onAction={notify} />
          <Link href="/companies/new" className="primary-button add-company-button"><Icon name="plus" size={18} />Add company</Link>
        </div>
      </div>

      <CompanySummary companies={companies} />
      <CompaniesTable companies={companies} notify={notify} onArchive={archiveCompany} />
      <CompanyInsights />
    </main>
  );
}
