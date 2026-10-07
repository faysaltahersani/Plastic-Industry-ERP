"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Icon, type IconName } from "@/components/icons";
import { PageFilters } from "./top-bar";
import { branches, chartLocations, metrics, type Branch, type Metric } from "./dashboard-data";

interface DashboardMainProps {
  onAction: (message: string) => void;
}

function MetricCard({ metric }: { metric: Metric }) {
  return (
    <article className={`metric-card metric-${metric.tone}`}>
      <span className="metric-icon"><Icon name={metric.icon} size={22} /></span>
      <div className="metric-content">
        <p>{metric.label}</p>
        <div className="metric-value-row">
          <strong>{metric.value}</strong>
          <span>{metric.note}</span>
        </div>
      </div>
    </article>
  );
}

function CardHeader({ title, subtitle, action }: { title: string; subtitle: string; action?: React.ReactNode }) {
  return (
    <div className="card-header">
      <div><h2>{title}</h2><p>{subtitle}</p></div>
      {action}
    </div>
  );
}

function FootprintChart({ onAction }: DashboardMainProps) {
  const gridLines = ["100%", "75%", "50%", "25%", "0"];
  return (
    <article className="panel footprint-card">
      <CardHeader
        title="Operating footprint"
        subtitle="Sites, production units and headcount by location"
        action={<button type="button" className="text-action" onClick={() => onAction("Analytics view opened")}>View analytics <span aria-hidden="true">→</span></button>}
      />
      <div className="chart-legend" aria-label="Chart legend">
        <span><i className="legend-blue" />Branches</span>
        <span><i className="legend-mint" />Factories</span>
        <span><i className="legend-orange" />Employees</span>
      </div>
      <div className="bar-chart" role="img" aria-label="Grouped bar chart of branches, factories, and employees in four locations">
        <div className="chart-grid" aria-hidden="true">
          {gridLines.map((line) => <div key={line}><span>{line}</span><i /></div>)}
        </div>
        <div className="chart-bars">
          {chartLocations.map((location) => (
            <div className="bar-group" key={location.name}>
              <div className="bars">
                <i className="bar bar-blue" style={{ "--bar-height": `${location.branches}%` } as CSSProperties} title={`${location.name}: ${location.branches}% branches`} />
                <i className="bar bar-mint" style={{ "--bar-height": `${location.factories}%` } as CSSProperties} title={`${location.name}: ${location.factories}% factories`} />
                <i className="bar bar-orange" style={{ "--bar-height": `${location.employees}%` } as CSSProperties} title={`${location.name}: ${location.employees}% employees`} />
              </div>
              <strong>{location.name}</strong>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function EntityDistribution() {
  const items = [
    { label: "Branches", value: 18, tone: "blue" },
    { label: "Factories", value: 11, tone: "mint" },
    { label: "Companies", value: 8, tone: "violet" },
    { label: "Offices", value: 5, tone: "orange" },
  ];
  return (
    <article className="panel distribution-card">
      <CardHeader title="Entity distribution" subtitle="By operating category" />
      <div className="distribution-content">
        <div className="donut-chart" role="img" aria-label="42 managed records: 18 branches, 11 factories, 8 companies, and 5 offices">
          <div><strong>42</strong><span>managed records</span></div>
        </div>
        <dl className="distribution-legend">
          {items.map((item) => (
            <div key={item.label}><dt><i className={`legend-${item.tone}`} />{item.label}</dt><dd>{item.value}</dd></div>
          ))}
        </dl>
      </div>
      <div className="completion-note"><span aria-hidden="true">✓</span> 94% of active units have complete profiles</div>
    </article>
  );
}

const quickActions: Array<{ label: string; icon: IconName; tone: string }> = [
  { label: "Add company", icon: "building", tone: "blue" },
  { label: "Add branch", icon: "hierarchy", tone: "mint" },
  { label: "Add factory", icon: "factory", tone: "violet" },
  { label: "Add department", icon: "department", tone: "orange" },
  { label: "Fiscal periods", icon: "calendar", tone: "rose" },
  { label: "Audit log", icon: "shield", tone: "sky" },
];

function QuickActions({ onAction }: DashboardMainProps) {
  return (
    <article className="panel quick-card">
      <CardHeader title="Quick actions" subtitle="Common administration tasks" />
      <div className="quick-grid">
        {quickActions.map((action) => (
          <button type="button" className={`quick-action quick-${action.tone}`} key={action.label} onClick={() => onAction(`${action.label} opened`)}>
            <Icon name={action.icon} size={22} />
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    </article>
  );
}

function BranchIdentity({ branch }: { branch: Branch }) {
  return (
    <div className="branch-identity">
      <span className={`branch-avatar avatar-${branch.tone}`}>{branch.initials}</span>
      <span><strong>{branch.name}</strong><small>{branch.company}</small></span>
    </div>
  );
}

function BranchTable({ onAction }: DashboardMainProps) {
  const [showAll, setShowAll] = useState(false);
  const displayedBranches = useMemo(() => showAll ? branches : branches.slice(0, 3), [showAll]);

  return (
    <article className="panel branch-card">
      <div className="branch-card-heading">
        <CardHeader title="Branch overview" subtitle="Current operating branches and assigned teams" />
        <button type="button" className="primary-button" onClick={() => setShowAll((value) => !value)}>
          <Icon name="arrow-right" size={17} />
          <span>{showAll ? "Show key branches" : "View all branches"}</span>
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">#</th><th scope="col">Branch name</th><th scope="col">Location</th><th scope="col">Team</th><th scope="col">Type</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead>
          <tbody>
            {displayedBranches.map((branch) => (
              <tr key={branch.id}>
                <td data-label="#">{branch.id}</td>
                <td data-label="Branch name"><BranchIdentity branch={branch} /></td>
                <td data-label="Location">{branch.location}</td>
                <td data-label="Team">{branch.team}</td>
                <td data-label="Type">{branch.type}</td>
                <td data-label="Status"><span className="status-badge"><i />{branch.status}</span></td>
                <td data-label="Actions">
                  <div className="table-actions">
                    <button type="button" title={`View ${branch.name}`} aria-label={`View ${branch.name}`} onClick={() => onAction(`${branch.name} details opened`)}><Icon name="search" size={17} /></button>
                    <button type="button" title={`Configure ${branch.name}`} aria-label={`Configure ${branch.name}`} onClick={() => onAction(`${branch.name} settings opened`)}><Icon name="gear" size={17} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

export function DashboardMain({ onAction }: DashboardMainProps) {
  return (
    <main className="main-content" id="main-content">
      <div className="page-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">Organization / Administration</p>
          <h1>Organization &amp; Administration</h1>
          <p>Manage companies, branches, factories, departments and system settings.</p>
        </div>
        <PageFilters onAction={onAction} />
      </div>

      <section className="metrics-grid" aria-label="Organization summary">
        {metrics.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
      </section>

      <section className="overview-grid" aria-label="Organization analytics and actions">
        <FootprintChart onAction={onAction} />
        <EntityDistribution />
        <QuickActions onAction={onAction} />
      </section>

      <BranchTable onAction={onAction} />
    </main>
  );
}
