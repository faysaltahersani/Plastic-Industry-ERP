"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import type { Designation } from "./designations-data";

function DesignationStatus({ status }: { status: Designation["status"] }) {
  return <span className={`company-status status-${status.toLowerCase()}`}><i />{status}</span>;
}

function pageSlices(length: number) {
  if (length <= 7) return [[0, length]];
  if (length <= 16) return [[0, 7], [7, length]];
  const secondEnd = Math.ceil((length + 7) / 2);
  return [[0, 7], [7, secondEnd], [secondEnd, length]];
}

export function DesignationsTable({ designations, notify, onDeactivate }: { designations: Designation[]; notify: Notify; onDeactivate: (id: number) => void }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [level, setLevel] = useState("All job levels");
  const [sortDirection, setSortDirection] = useState<"none" | "ascending" | "descending">("none");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const departments = useMemo(() => Array.from(new Set(designations.map((designation) => designation.department))), [designations]);
  const levels = useMemo(() => Array.from(new Set(designations.map((designation) => designation.level))), [designations]);
  const filteredDesignations = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = designations
      .filter((designation) => !normalized || designation.title.toLowerCase().includes(normalized) || designation.code.toLowerCase().includes(normalized))
      .filter((designation) => department === "All departments" || designation.department === department)
      .filter((designation) => level === "All job levels" || designation.level === level);
    if (sortDirection === "none") return filtered;
    return [...filtered].sort((left, right) => sortDirection === "ascending" ? left.title.localeCompare(right.title) : right.title.localeCompare(left.title));
  }, [department, designations, level, query, sortDirection]);

  const slices = pageSlices(filteredDesignations.length);
  const pageCount = slices.length;
  const [start, end] = slices[Math.min(page - 1, pageCount - 1)];
  const visibleDesignations = filteredDesignations.slice(start, end);
  const rangeStart = filteredDesignations.length ? start + 1 : 0;

  useEffect(() => setPage(1), [department, level, query, sortDirection]);
  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);

  const cycleSort = () => setSortDirection((current) => current === "none" ? "ascending" : current === "ascending" ? "descending" : "none");
  const exportDesignations = () => {
    const headings = ["Designation", "Code", "Department", "Level", "People", "Access group", "Status"];
    const rows = filteredDesignations.map((designation) => [designation.title, designation.code, designation.department, designation.level, String(designation.people), designation.accessGroup, designation.status]);
    const csv = [headings, ...rows].map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "plasticpro-designations.csv";
    link.click();
    URL.revokeObjectURL(url);
    notify(`${filteredDesignations.length} designations exported`);
  };

  return (
    <section className="company-directory-panel designation-directory-panel" aria-label="Designation directory">
      <div className="company-table-toolbar">
        <label className="company-search"><span className="sr-only">Search designations by title or code</span><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search designations by title or code" /></label>
        <div className="company-view-controls"><span className="view-label">View</span><label><span className="sr-only">Filter by department</span><select value={department} onChange={(event) => setDepartment(event.target.value)}><option>All departments</option>{departments.map((item) => <option key={item}>{item}</option>)}</select></label><label><span className="sr-only">Filter by job level</span><select value={level} onChange={(event) => setLevel(event.target.value)}><option>All job levels</option>{levels.map((item) => <option key={item}>{item}</option>)}</select></label><button type="button" className={`square-filter-button ${sortDirection !== "none" ? "is-active" : ""}`} onClick={cycleSort} aria-label={`Designation sort: ${sortDirection}`}><Icon name="filter" size={17} /></button><button type="button" className="export-button" onClick={exportDesignations}><Icon name="download" size={17} />Export</button></div>
      </div>

      <div className="company-table-scroll">
        <table className="company-table designation-table">
          <thead><tr><th scope="col">Designation</th><th scope="col">Code</th><th scope="col">Department</th><th scope="col">Level</th><th scope="col">People</th><th scope="col">Access group</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>{visibleDesignations.length ? visibleDesignations.map((designation) => <tr key={designation.id}><td data-label="Designation"><div className="company-identity designation-identity"><span>{designation.initials}</span><div><strong>{designation.title}</strong><small>{designation.department}</small></div></div></td><td data-label="Code"><strong className="company-code">{designation.code}</strong></td><td data-label="Department">{designation.department}</td><td data-label="Level">{designation.level}</td><td data-label="People">{designation.people}</td><td data-label="Access group">{designation.accessGroup}</td><td data-label="Status"><DesignationStatus status={designation.status} /></td><td data-label="Actions"><div className="company-actions"><button type="button" className="row-more-button" aria-label={`Actions for ${designation.title}`} aria-expanded={openMenu === designation.id} onClick={() => setOpenMenu((current) => current === designation.id ? null : designation.id)}><Icon name="more" size={18} /></button>{openMenu === designation.id && <div className="row-action-menu"><button type="button" onClick={() => { notify(`${designation.title} selected`); setOpenMenu(null); }}>View designation</button><button type="button" onClick={() => { notify(`${designation.title} edit selected`); setOpenMenu(null); }}>Edit designation</button><button type="button" disabled={designation.status === "Inactive"} onClick={() => { onDeactivate(designation.id); setOpenMenu(null); }}>Deactivate</button></div>}</div></td></tr>) : <tr className="company-empty-row"><td colSpan={8}><Icon name="search" size={24} /><strong>No designations found</strong><span>Try changing the search or filters.</span></td></tr>}</tbody>
        </table>
      </div>

      <footer className="company-table-footer"><span>Showing {rangeStart}&ndash;{end} of {filteredDesignations.length} designations</span><nav aria-label="Designation table pagination"><button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} aria-label="Previous page">&lsaquo;</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button type="button" key={number} className={page === number ? "is-current" : ""} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>)}<button type="button" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)} aria-label="Next page">&rsaquo;</button></nav></footer>
    </section>
  );
}
