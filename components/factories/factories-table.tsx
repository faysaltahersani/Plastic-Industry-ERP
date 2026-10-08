"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import type { Factory } from "./factories-data";

function FactoryStatus({ status }: { status: Factory["status"] }) {
  return <span className={`company-status status-${status.toLowerCase()}`}><i />{status}</span>;
}

function pageSlices(length: number) {
  if (length <= 7) return [[0, length]];
  if (length <= 9) return [[0, 7], [7, length]];
  const secondEnd = Math.min(9, length);
  return [[0, 7], [7, secondEnd], [secondEnd, length]];
}

export function FactoriesTable({ factories, notify, onDeactivate }: { factories: Factory[]; notify: Notify; onDeactivate: (id: number) => void }) {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("All companies");
  const [process, setProcess] = useState("All processes");
  const [sortDirection, setSortDirection] = useState<"none" | "ascending" | "descending">("none");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const companies = useMemo(() => Array.from(new Set(factories.map((factory) => factory.company))), [factories]);
  const processes = useMemo(() => Array.from(new Set(factories.map((factory) => factory.process))), [factories]);
  const filteredFactories = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = factories
      .filter((factory) => !normalized || factory.name.toLowerCase().includes(normalized) || factory.code.toLowerCase().includes(normalized))
      .filter((factory) => company === "All companies" || factory.company === company)
      .filter((factory) => process === "All processes" || factory.process === process);
    if (sortDirection === "none") return filtered;
    return [...filtered].sort((left, right) => sortDirection === "ascending" ? left.name.localeCompare(right.name) : right.name.localeCompare(left.name));
  }, [company, factories, process, query, sortDirection]);

  const slices = pageSlices(filteredFactories.length);
  const pageCount = slices.length;
  const [start, end] = slices[Math.min(page - 1, pageCount - 1)];
  const visibleFactories = filteredFactories.slice(start, end);
  const rangeStart = filteredFactories.length ? start + 1 : 0;
  const rangeEnd = end;

  useEffect(() => setPage(1), [company, process, query, sortDirection]);
  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);

  const cycleSort = () => setSortDirection((current) => current === "none" ? "ascending" : current === "ascending" ? "descending" : "none");

  const exportFactories = () => {
    const headings = ["Factory", "Code", "Company", "Process", "Location", "Capacity", "Utilization", "Status"];
    const rows = filteredFactories.map((factory) => [factory.name, factory.code, factory.company, factory.process, factory.location, factory.capacity, `${factory.utilization}%`, factory.status]);
    const csv = [headings, ...rows].map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "plasticpro-factories.csv";
    link.click();
    URL.revokeObjectURL(url);
    notify(`${filteredFactories.length} factories exported`);
  };

  return (
    <section className="company-directory-panel factory-directory-panel" aria-label="Factory directory">
      <div className="company-table-toolbar">
        <label className="company-search"><span className="sr-only">Search factories by name or code</span><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search factories by name or code" /></label>
        <div className="company-view-controls">
          <span className="view-label">View</span>
          <label><span className="sr-only">Filter by company</span><select value={company} onChange={(event) => setCompany(event.target.value)}><option>All companies</option>{companies.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span className="sr-only">Filter by process</span><select value={process} onChange={(event) => setProcess(event.target.value)}><option>All processes</option>{processes.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button type="button" className={`square-filter-button ${sortDirection !== "none" ? "is-active" : ""}`} onClick={cycleSort} aria-label={`Factory sort: ${sortDirection}`}><Icon name="filter" size={17} /></button>
          <button type="button" className="export-button" onClick={exportFactories}><Icon name="download" size={17} />Export</button>
        </div>
      </div>

      <div className="company-table-scroll">
        <table className="company-table factory-table">
          <thead><tr><th scope="col">Factory</th><th scope="col">Code</th><th scope="col">Process</th><th scope="col">Location</th><th scope="col">Capacity</th><th scope="col">Utilization</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>
            {visibleFactories.length ? visibleFactories.map((factory) => (
              <tr key={factory.id}>
                <td data-label="Factory"><Link href={`/factories/${encodeURIComponent(factory.code)}`} className="company-identity factory-identity company-profile-link"><span>{factory.initials}</span><div><strong>{factory.name}</strong><small>{factory.process}</small></div></Link></td>
                <td data-label="Code"><strong className="company-code">{factory.code}</strong></td>
                <td data-label="Process">{factory.process}</td>
                <td data-label="Location">{factory.location}</td>
                <td data-label="Capacity">{factory.capacity}</td>
                <td data-label="Utilization"><div className="factory-utilization"><span>{factory.utilization}%</span><i><b style={{ width: `${factory.utilization}%` }} /></i></div></td>
                <td data-label="Status"><FactoryStatus status={factory.status} /></td>
                <td data-label="Actions"><div className="company-actions"><button type="button" className="row-more-button" aria-label={`Actions for ${factory.name}`} aria-expanded={openMenu === factory.id} onClick={() => setOpenMenu((current) => current === factory.id ? null : factory.id)}><Icon name="more" size={18} /></button>{openMenu === factory.id && <div className="row-action-menu"><Link href={`/factories/${encodeURIComponent(factory.code)}`} onClick={() => setOpenMenu(null)}>View factory</Link><button type="button" onClick={() => { notify(`${factory.name} edit selected`); setOpenMenu(null); }}>Edit factory</button><button type="button" disabled={factory.status === "Inactive"} onClick={() => { onDeactivate(factory.id); setOpenMenu(null); }}>Deactivate</button></div>}</div></td>
              </tr>
            )) : <tr className="company-empty-row"><td colSpan={8}><Icon name="search" size={24} /><strong>No factories found</strong><span>Try changing the search or filters.</span></td></tr>}
          </tbody>
        </table>
      </div>

      <footer className="company-table-footer">
        <span>Showing {rangeStart}&ndash;{rangeEnd} of {filteredFactories.length} factories</span>
        <nav aria-label="Factory table pagination"><button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} aria-label="Previous page">&lsaquo;</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button type="button" key={number} className={page === number ? "is-current" : ""} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>)}<button type="button" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)} aria-label="Next page">&rsaquo;</button></nav>
      </footer>
    </section>
  );
}
