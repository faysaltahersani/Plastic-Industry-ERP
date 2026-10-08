"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import type { Department } from "./departments-data";

function DepartmentStatus({ status }: { status: Department["status"] }) {
  return <span className={`company-status status-${status.toLowerCase()}`}><i />{status}</span>;
}

function pageSlices(length: number) {
  if (length <= 7) return [[0, length]];
  if (length <= 16) return [[0, 7], [7, length]];
  const secondEnd = Math.ceil((length + 7) / 2);
  return [[0, 7], [7, secondEnd], [secondEnd, length]];
}

export function DepartmentsTable({ departments, notify, onDeactivate }: { departments: Department[]; notify: Notify; onDeactivate: (id: number) => void }) {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("All companies");
  const [location, setLocation] = useState("All locations");
  const [sortDirection, setSortDirection] = useState<"none" | "ascending" | "descending">("none");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const companies = useMemo(() => Array.from(new Set(departments.map((department) => department.company).filter((item) => item !== "All companies"))), [departments]);
  const filteredDepartments = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = departments
      .filter((department) => !normalized || department.name.toLowerCase().includes(normalized) || department.code.toLowerCase().includes(normalized))
      .filter((department) => company === "All companies" || department.company === company || department.company === "All companies")
      .filter((department) => location === "All locations" || department.locationType === location);
    if (sortDirection === "none") return filtered;
    return [...filtered].sort((left, right) => sortDirection === "ascending" ? left.name.localeCompare(right.name) : right.name.localeCompare(left.name));
  }, [company, departments, location, query, sortDirection]);

  const slices = pageSlices(filteredDepartments.length);
  const pageCount = slices.length;
  const [start, end] = slices[Math.min(page - 1, pageCount - 1)];
  const visibleDepartments = filteredDepartments.slice(start, end);
  const rangeStart = filteredDepartments.length ? start + 1 : 0;

  useEffect(() => setPage(1), [company, location, query, sortDirection]);
  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);

  const cycleSort = () => setSortDirection((current) => current === "none" ? "ascending" : current === "ascending" ? "descending" : "none");
  const exportDepartments = () => {
    const headings = ["Department", "Code", "Function", "Scope", "Employees", "Head of department", "Status"];
    const rows = filteredDepartments.map((department) => [department.name, department.code, department.functionName, department.scope, String(department.employees), department.head, department.status]);
    const csv = [headings, ...rows].map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "plasticpro-departments.csv";
    link.click();
    URL.revokeObjectURL(url);
    notify(`${filteredDepartments.length} departments exported`);
  };

  return (
    <section className="company-directory-panel department-directory-panel" aria-label="Department directory">
      <div className="company-table-toolbar">
        <label className="company-search"><span className="sr-only">Search departments by name or code</span><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search departments by name or code" /></label>
        <div className="company-view-controls"><span className="view-label">View</span><label><span className="sr-only">Filter by company</span><select value={company} onChange={(event) => setCompany(event.target.value)}><option>All companies</option>{companies.map((item) => <option key={item}>{item}</option>)}</select></label><label><span className="sr-only">Filter by location</span><select value={location} onChange={(event) => setLocation(event.target.value)}><option>All locations</option><option>Site department</option><option>Corporate team</option></select></label><button type="button" className={`square-filter-button ${sortDirection !== "none" ? "is-active" : ""}`} onClick={cycleSort} aria-label={`Department sort: ${sortDirection}`}><Icon name="filter" size={17} /></button><button type="button" className="export-button" onClick={exportDepartments}><Icon name="download" size={17} />Export</button></div>
      </div>

      <div className="company-table-scroll">
        <table className="company-table department-table">
          <thead><tr><th scope="col">Department</th><th scope="col">Code</th><th scope="col">Function</th><th scope="col">Scope</th><th scope="col">Employees</th><th scope="col">Head of dept.</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>{visibleDepartments.length ? visibleDepartments.map((department) => <tr key={department.id}><td data-label="Department"><div className="company-identity department-identity"><span>{department.initials}</span><div><strong>{department.name}</strong><small>{department.description}</small></div></div></td><td data-label="Code"><strong className="company-code">{department.code}</strong></td><td data-label="Function"><span className="department-truncate" title={department.functionName}>{department.functionName}</span></td><td data-label="Scope">{department.scope}</td><td data-label="Employees">{department.employees.toLocaleString("en-US")}</td><td data-label="Head of dept.">{department.head}</td><td data-label="Status"><DepartmentStatus status={department.status} /></td><td data-label="Actions"><div className="company-actions"><button type="button" className="row-more-button" aria-label={`Actions for ${department.name}`} aria-expanded={openMenu === department.id} onClick={() => setOpenMenu((current) => current === department.id ? null : department.id)}><Icon name="more" size={18} /></button>{openMenu === department.id && <div className="row-action-menu"><button type="button" onClick={() => { notify(`${department.name} selected`); setOpenMenu(null); }}>View department</button><button type="button" onClick={() => { notify(`${department.name} edit selected`); setOpenMenu(null); }}>Edit department</button><button type="button" disabled={department.status === "Inactive"} onClick={() => { onDeactivate(department.id); setOpenMenu(null); }}>Deactivate</button></div>}</div></td></tr>) : <tr className="company-empty-row"><td colSpan={8}><Icon name="search" size={24} /><strong>No departments found</strong><span>Try changing the search or filters.</span></td></tr>}</tbody>
        </table>
      </div>

      <footer className="company-table-footer"><span>Showing {rangeStart}&ndash;{end} of {filteredDepartments.length} departments</span><nav aria-label="Department table pagination"><button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} aria-label="Previous page">&lsaquo;</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button type="button" key={number} className={page === number ? "is-current" : ""} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>)}<button type="button" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)} aria-label="Next page">&rsaquo;</button></nav></footer>
    </section>
  );
}
