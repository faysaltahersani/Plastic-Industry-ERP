"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import type { Company, CompanyStatus } from "./companies-data";

interface CompaniesTableProps {
  companies: Company[];
  notify: Notify;
  onArchive: (id: number) => void;
}

function StatusBadge({ status }: { status: CompanyStatus }) {
  return <span className={`company-status status-${status.toLowerCase()}`}><i />{status}</span>;
}

export function CompaniesTable({ companies, notify, onArchive }: CompaniesTableProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All status");
  const [businessType, setBusinessType] = useState("All business types");
  const [sortDirection, setSortDirection] = useState<"none" | "ascending" | "descending">("none");
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const businessTypes = useMemo(() => Array.from(new Set(companies.map((company) => company.businessType))), [companies]);
  const visibleCompanies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = companies
      .filter((company) => !normalizedQuery || company.name.toLowerCase().includes(normalizedQuery) || company.code.toLowerCase().includes(normalizedQuery))
      .filter((company) => status === "All status" || company.status === status)
      .filter((company) => businessType === "All business types" || company.businessType === businessType);

    if (sortDirection === "none") return filtered;
    return [...filtered].sort((left, right) => sortDirection === "ascending"
      ? left.name.localeCompare(right.name)
      : right.name.localeCompare(left.name));
  }, [businessType, companies, query, sortDirection, status]);

  const cycleSortDirection = () => {
    setSortDirection((current) => current === "none" ? "ascending" : current === "ascending" ? "descending" : "none");
  };

  const exportCompanies = () => {
    const headings = ["Company", "Code", "Business Type", "Location", "Factories", "Employees", "Status"];
    const rows = visibleCompanies.map((company) => [
      company.name,
      company.code,
      company.businessType,
      company.location,
      String(company.factories),
      String(company.employees),
      company.status,
    ]);
    const csv = [headings, ...rows].map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "plasticpro-companies.csv";
    link.click();
    URL.revokeObjectURL(url);
    notify(`${visibleCompanies.length} companies exported`);
  };

  return (
    <section className="company-directory-panel" aria-label="Company directory">
      <div className="company-table-toolbar">
        <label className="company-search">
          <span className="sr-only">Search companies by name or code</span>
          <Icon name="search" size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search companies by name or code" />
        </label>
        <div className="company-view-controls">
          <span className="view-label">View</span>
          <label><span className="sr-only">Filter by status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option>All status</option><option>Active</option><option>Review</option><option>Inactive</option></select></label>
          <label><span className="sr-only">Filter by business type</span><select value={businessType} onChange={(event) => setBusinessType(event.target.value)}><option>All business types</option>{businessTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
          <button type="button" className={`square-filter-button ${sortDirection !== "none" ? "is-active" : ""}`} onClick={cycleSortDirection} aria-label={`Company sort: ${sortDirection}`} title={sortDirection === "none" ? "Sort A to Z" : sortDirection === "ascending" ? "Sort Z to A" : "Clear sorting"}><Icon name="filter" size={17} /></button>
          <button type="button" className="export-button" onClick={exportCompanies}><Icon name="download" size={17} />Export</button>
        </div>
      </div>

      <div className="company-table-scroll">
        <table className="company-table">
          <thead><tr><th scope="col">Company</th><th scope="col">Code</th><th scope="col">Business type</th><th scope="col">Location</th><th scope="col">Factories</th><th scope="col">Employees</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>
            {visibleCompanies.length > 0 ? visibleCompanies.map((company) => (
              <tr key={company.id}>
                <td data-label="Company"><Link href={`/companies/${encodeURIComponent(company.code)}`} className="company-identity company-profile-link"><span>{company.initials}</span><div><strong>{company.name}</strong><small>{company.sector}</small></div></Link></td>
                <td data-label="Code"><strong className="company-code">{company.code}</strong></td>
                <td data-label="Business type">{company.businessType}</td>
                <td data-label="Location">{company.location}</td>
                <td data-label="Factories">{company.factories ? `${company.factories} ${company.factories === 1 ? "factory" : "factories"}` : "—"}</td>
                <td data-label="Employees">{company.employees.toLocaleString("en-US")}</td>
                <td data-label="Status"><StatusBadge status={company.status} /></td>
                <td data-label="Actions">
                  <div className="company-actions">
                    <button type="button" className="row-more-button" aria-label={`Actions for ${company.name}`} aria-expanded={openMenu === company.id} onClick={() => setOpenMenu((current) => current === company.id ? null : company.id)}><Icon name="more" size={18} /></button>
                    {openMenu === company.id && <div className="row-action-menu">
                      <Link href={`/companies/${encodeURIComponent(company.code)}`} onClick={() => setOpenMenu(null)}>View profile</Link>
                      <button type="button" onClick={() => { notify(`${company.name} edit form opened`); setOpenMenu(null); }}>Edit company</button>
                      <button type="button" disabled={company.status === "Inactive"} onClick={() => { onArchive(company.id); setOpenMenu(null); }}>Archive</button>
                    </div>}
                  </div>
                </td>
              </tr>
            )) : (
              <tr className="company-empty-row"><td colSpan={8}><Icon name="search" size={24} /><strong>No companies found</strong><span>Try changing the search or filters.</span></td></tr>
            )}
          </tbody>
        </table>
      </div>

      <footer className="company-table-footer">
        <span>Showing {visibleCompanies.length ? `1–${visibleCompanies.length}` : "0"} of {visibleCompanies.length} companies</span>
        <nav aria-label="Company table pagination"><button type="button" disabled aria-label="Previous page">‹</button><button type="button" className="is-current" aria-current="page">1</button><button type="button" disabled aria-label="Next page">›</button></nav>
      </footer>
    </section>
  );
}
