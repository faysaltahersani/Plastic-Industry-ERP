"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { auditEvents, downloadAuditEvents, type AuditEvent, type AuditEventStatus } from "./audit-log-data";

function AuditStatus({ status }: { status: AuditEventStatus }) {
  return <span className={`company-status status-${status.toLowerCase()}`}><i />{status}</span>;
}

export function AuditLogTable({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState("");
  const [eventStatus, setEventStatus] = useState("All events");
  const [timeRange, setTimeRange] = useState("Last 7 days");
  const [sortDirection, setSortDirection] = useState<"descending" | "ascending">("descending");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filteredEvents = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const rangeHours = timeRange === "Last 24 hours" ? 24 : timeRange === "Last 7 days" ? 168 : Number.POSITIVE_INFINITY;
    const filtered = auditEvents
      .filter((event) => !normalized || [event.event, event.user, event.module, event.record, event.ipAddress].some((value) => value.toLowerCase().includes(normalized)))
      .filter((event) => eventStatus === "All events" || event.status === eventStatus)
      .filter((event) => event.ageHours <= rangeHours);
    return sortDirection === "descending" ? filtered : [...filtered].reverse();
  }, [eventStatus, query, sortDirection, timeRange]);

  const isDefaultView = !query.trim() && eventStatus === "All events" && timeRange === "Last 7 days" && sortDirection === "descending";
  const pageCount = Math.max(1, Math.min(3, Math.ceil(filteredEvents.length / pageSize)));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * pageSize;
  const visibleEvents = filteredEvents.slice(start, start + pageSize);
  const total = isDefaultView ? 1284 : filteredEvents.length;
  const rangeStart = visibleEvents.length ? start + 1 : 0;
  const rangeEnd = visibleEvents.length ? start + visibleEvents.length : 0;

  useEffect(() => setPage(1), [eventStatus, query, sortDirection, timeRange]);
  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);

  const exportEvents = () => {
    downloadAuditEvents(filteredEvents);
    notify(`${filteredEvents.length} audit events exported`);
  };

  return (
    <section className="company-directory-panel audit-directory-panel" aria-label="Audit event directory">
      <div className="company-table-toolbar">
        <label className="company-search"><span className="sr-only">Search activity, user or record</span><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search activity, user or record" /></label>
        <div className="company-view-controls">
          <span className="view-label">View</span>
          <label><span className="sr-only">Filter by status</span><select value={eventStatus} onChange={(event) => setEventStatus(event.target.value)}><option>All events</option><option>Success</option><option>Review</option><option>Blocked</option></select></label>
          <label><span className="sr-only">Filter by date range</span><select value={timeRange} onChange={(event) => setTimeRange(event.target.value)}><option>Last 24 hours</option><option>Last 7 days</option><option>All time</option></select></label>
          <button type="button" className={`square-filter-button ${sortDirection === "ascending" ? "is-active" : ""}`} onClick={() => setSortDirection((current) => current === "descending" ? "ascending" : "descending")} aria-label={`Sort events ${sortDirection}`}><Icon name="filter" size={17} /></button>
          <button type="button" className="export-button" onClick={exportEvents}><Icon name="download" size={17} />Export</button>
        </div>
      </div>

      <div className="audit-directory-note"><Icon name="shield" size={16} /><span>All events include a user, timestamp, action and affected record.</span></div>

      <div className="company-table-scroll">
        <table className="company-table audit-log-table">
          <thead><tr><th scope="col">Event</th><th scope="col">User</th><th scope="col">Module</th><th scope="col">Record</th><th scope="col">Date &amp; time</th><th scope="col">IP address</th><th scope="col">Status</th></tr></thead>
          <tbody>
            {visibleEvents.length ? visibleEvents.map((event: AuditEvent) => (
              <tr key={event.id}>
                <td data-label="Event">{event.event}</td><td data-label="User">{event.user}</td><td data-label="Module">{event.module}</td><td data-label="Record">{event.record}</td><td data-label="Date & time">{event.dateTime}</td><td data-label="IP address">{event.ipAddress}</td><td data-label="Status"><AuditStatus status={event.status} /></td>
              </tr>
            )) : (
              <tr className="company-empty-row"><td colSpan={7}><Icon name="search" size={24} /><strong>No audit events found</strong><span>Try changing the search or filters.</span></td></tr>
            )}
          </tbody>
        </table>
      </div>

      <footer className="company-table-footer">
        <span>Showing {rangeStart}&ndash;{rangeEnd} of {total.toLocaleString()} events</span>
        <nav aria-label="Audit log pagination"><button type="button" disabled={safePage === 1} onClick={() => setPage((current) => current - 1)} aria-label="Previous page">&lsaquo;</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button type="button" key={number} className={safePage === number ? "is-current" : ""} aria-current={safePage === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>)}<button type="button" disabled={safePage === pageCount} onClick={() => setPage((current) => current + 1)} aria-label="Next page">&rsaquo;</button></nav>
      </footer>
    </section>
  );
}
