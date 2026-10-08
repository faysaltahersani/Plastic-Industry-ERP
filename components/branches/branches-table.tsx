"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import type { Branch } from "./branches-data";

const pageSize = 7;

function BranchStatus({ status }: { status: Branch["status"] }) {
  return <span className={`company-status status-${status.toLowerCase()}`}><i />{status}</span>;
}

export function BranchesTable({ branches, notify, onDeactivate }: { branches: Branch[]; notify: Notify; onDeactivate: (id: number) => void }) {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("All companies");
  const [branchType, setBranchType] = useState("All branch types");
  const [sortDirection, setSortDirection] = useState<"none" | "ascending" | "descending">("none");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const companies = useMemo(() => Array.from(new Set(branches.map((branch) => branch.company))), [branches]);
  const branchTypes = useMemo(() => Array.from(new Set(branches.map((branch) => branch.type))), [branches]);
  const filteredBranches = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = branches
      .filter((branch) => !normalized || branch.name.toLowerCase().includes(normalized) || branch.code.toLowerCase().includes(normalized) || branch.location.toLowerCase().includes(normalized))
      .filter((branch) => company === "All companies" || branch.company === company)
      .filter((branch) => branchType === "All branch types" || branch.type === branchType);
    if (sortDirection === "none") return filtered;
    return [...filtered].sort((left, right) => sortDirection === "ascending" ? left.name.localeCompare(right.name) : right.name.localeCompare(left.name));
  }, [branchType, branches, company, query, sortDirection]);

  const pageCount = Math.max(1, Math.ceil(filteredBranches.length / pageSize));
  const visibleBranches = filteredBranches.slice((page - 1) * pageSize, page * pageSize);
  const rangeStart = filteredBranches.length ? (page - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min(page * pageSize, filteredBranches.length);

  useEffect(() => setPage(1), [branchType, company, query, sortDirection]);
  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);

  const cycleSort = () => setSortDirection((current) => current === "none" ? "ascending" : current === "ascending" ? "descending" : "none");

  const exportBranches = () => {
    const headings = ["Branch", "Code", "Company", "Location", "Type", "Staff", "Status"];
    const rows = filteredBranches.map((branch) => [branch.name, branch.code, branch.company, branch.location, branch.type, String(branch.staff), branch.status]);
    const csv = [headings, ...rows].map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "plasticpro-branches.csv";
    link.click();
    URL.revokeObjectURL(url);
    notify(`${filteredBranches.length} branches exported`);
  };

  return (
    <section className="company-directory-panel branch-directory-panel" aria-label="Branch directory">
      <div className="company-table-toolbar">
        <label className="company-search">
          <span className="sr-only">Search branches by name, code or city</span><Icon name="search" size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search branches by name, code or city" />
        </label>
        <div className="company-view-controls">
          <span className="view-label">View</span>
          <label><span className="sr-only">Filter by company</span><select value={company} onChange={(event) => setCompany(event.target.value)}><option>All companies</option>{companies.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span className="sr-only">Filter by branch type</span><select value={branchType} onChange={(event) => setBranchType(event.target.value)}><option>All branch types</option>{branchTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button type="button" className={`square-filter-button ${sortDirection !== "none" ? "is-active" : ""}`} onClick={cycleSort} aria-label={`Branch sort: ${sortDirection}`}><Icon name="filter" size={17} /></button>
          <button type="button" className="export-button" onClick={exportBranches}><Icon name="download" size={17} />Export</button>
        </div>
      </div>

      <div className="company-table-scroll">
        <table className="company-table branch-table">
          <thead><tr><th scope="col">Branch</th><th scope="col">Code</th><th scope="col">Company</th><th scope="col">Location</th><th scope="col">Type</th><th scope="col">Staff</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>
            {visibleBranches.length ? visibleBranches.map((branch) => (
              <tr key={branch.id}>
                <td data-label="Branch"><Link href={`/branches/${encodeURIComponent(branch.code)}`} className="company-identity branch-identity company-profile-link"><span>{branch.initials}</span><div><strong>{branch.name}</strong><small>{branch.organization}</small></div></Link></td>
                <td data-label="Code"><strong className="company-code">{branch.code}</strong></td>
                <td data-label="Company"><span className="branch-company-name" title={branch.company}>{branch.company}</span></td>
                <td data-label="Location">{branch.location}</td>
                <td data-label="Type">{branch.type}</td>
                <td data-label="Staff">{branch.staff}</td>
                <td data-label="Status"><BranchStatus status={branch.status} /></td>
                <td data-label="Actions"><div className="company-actions"><button type="button" className="row-more-button" aria-label={`Actions for ${branch.name}`} aria-expanded={openMenu === branch.id} onClick={() => setOpenMenu((current) => current === branch.id ? null : branch.id)}><Icon name="more" size={18} /></button>{openMenu === branch.id && <div className="row-action-menu"><Link href={`/branches/${encodeURIComponent(branch.code)}`} onClick={() => setOpenMenu(null)}>View branch</Link><button type="button" onClick={() => { notify(`${branch.name} edit selected`); setOpenMenu(null); }}>Edit branch</button><button type="button" disabled={branch.status === "Inactive"} onClick={() => { onDeactivate(branch.id); setOpenMenu(null); }}>Deactivate</button></div>}</div></td>
              </tr>
            )) : <tr className="company-empty-row"><td colSpan={8}><Icon name="search" size={24} /><strong>No branches found</strong><span>Try changing the search or filters.</span></td></tr>}
          </tbody>
        </table>
      </div>

      <footer className="company-table-footer">
        <span>Showing {rangeStart}–{rangeEnd} of {filteredBranches.length} branches</span>
        <nav aria-label="Branch table pagination">
          <button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} aria-label="Previous page">‹</button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button type="button" key={number} className={page === number ? "is-current" : ""} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>)}
          <button type="button" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)} aria-label="Next page">›</button>
        </nav>
      </footer>
    </section>
  );
}
