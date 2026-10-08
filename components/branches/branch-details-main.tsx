"use client";

import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { addedBranchesKey, initialBranches, type Branch } from "./branches-data";

type BranchTab = "Overview" | "Team" | "Transactions" | "Activity";

const defaultBranch = initialBranches.find((branch) => branch.code === "BR-003") ?? initialBranches[0];

function findBranch(code: string, saved: Branch[] = []) {
  return [...initialBranches, ...saved].find((branch) => branch.code.toLowerCase() === code.toLowerCase()) ?? defaultBranch;
}

function BranchMetrics({ branch }: { branch: Branch }) {
  const staff = branch.code === "BR-003" ? 24 : branch.staff;
  const metrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
    { label: "Team members", value: String(staff), note: "Assigned employees", icon: "people", tone: "blue" },
    { label: "Export orders", value: "156", note: "This fiscal year", icon: "document", tone: "mint" },
    { label: "Shipments", value: "38", note: "Completed this year", icon: "factory", tone: "violet" },
    { label: "Documents", value: "12", note: "Verified files", icon: "shield", tone: "orange" },
  ];

  return (
    <section className="company-detail-metrics" aria-label="Branch operating summary">
      {metrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
        </article>
      ))}
    </section>
  );
}

function BranchOverview({ branch }: { branch: Branch }) {
  const isReferenceBranch = branch.code === "BR-003";
  const branchFields = [
    ["Parent company", branch.company],
    ["Branch code", branch.code],
    ["Branch type", branch.type],
    ["Opening date", isReferenceBranch ? "01 April 2018" : "01 October 2026"],
    ["Branch manager", isReferenceBranch ? "Farhana Islam" : "Manager pending"],
    ["Operational status", branch.status],
    ["Phone", isReferenceBranch ? "+880 312 458 990" : "+880 1700 000 000"],
    ["Email", isReferenceBranch ? "ctg.export@deltapolymer.com.bd" : "branch@company.com"],
  ];

  return (
    <div className="company-overview-grid">
      <section className="company-detail-card company-information-card branch-information-card">
        <h2>Branch information</h2>
        <dl className="company-information-list">
          {branchFields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>

      <section className="company-detail-card branch-location-card">
        <h2>Location</h2>
        <div className="branch-location-map">
          <Icon name="hierarchy" size={31} />
          <strong>{branch.location}, Bangladesh</strong>
          <span>{isReferenceBranch ? "Port access and export coordination" : "Regional operating location"}</span>
        </div>
        <p className="branch-location-address">{isReferenceBranch ? "Agrabad Commercial Area, Chattogram 4100" : `${branch.location}, Bangladesh`}</p>
        <p className="profile-verification"><Icon name="shield" size={17} />Location verified 02 Sep 2026</p>
      </section>

      <section className="company-detail-card company-activity-card">
        <header><h2>Recent activity</h2><p>Changes across this record</p></header>
        <ul className="company-activity-list">
          <li><i className="activity-violet" /><div><strong>Profile reviewed by admin</strong><span>Compliance and location details confirmed</span></div><time dateTime="2026-10-02">02 Oct</time></li>
          <li><i className="activity-orange" /><div><strong>Operating data synchronized</strong><span>Linked records updated automatically</span></div><time dateTime="2026-10-06">Yesterday</time></li>
        </ul>
      </section>

      <section className="company-detail-card company-records-card">
        <header><h2>Connected records</h2><p>Information linked across the ERP</p></header>
        <dl>
          <div><dt>Last shipment</dt><dd>EXP-2026-042</dd></div>
          <div><dt>Assigned team</dt><dd>{branch.code === "BR-003" ? 24 : branch.staff} people</dd></div>
          <div><dt>Port access</dt><dd>Chattogram Port</dd></div>
          <div><dt>Office opening</dt><dd>01 Apr 2018</dd></div>
        </dl>
      </section>
    </div>
  );
}

function BranchTabPanel({ tab, branch }: { tab: Exclude<BranchTab, "Overview">; branch: Branch }) {
  const panels = {
    Team: { title: "Branch team", description: `${branch.staff} employees are currently assigned to this branch.`, items: ["Branch manager", "Operations coordinators", "Sales and export team"] },
    Transactions: { title: "Branch transactions", description: "Recent operational records connected to this location.", items: ["Export order EXP-2026-042", "Shipment manifest updated", "Monthly branch closing"] },
    Activity: { title: "Branch activity", description: "Recent profile and synchronization events.", items: ["Profile reviewed by admin · 02 Oct", "Operating data synchronized · Yesterday", "Location verified · 02 Sep"] },
  } as const;
  const panel = panels[tab];
  return <section className="company-tab-panel company-detail-card"><h2>{panel.title}</h2><p>{panel.description}</p><ul>{panel.items.map((item) => <li key={item}><Icon name="check" size={15} />{item}</li>)}</ul></section>;
}

export function BranchDetailsMain({ code, notify }: { code: string; notify: Notify }) {
  const [branch, setBranch] = useState(() => findBranch(code));
  const [activeTab, setActiveTab] = useState<BranchTab>("Overview");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(addedBranchesKey) ?? "[]") as Branch[];
      setBranch(findBranch(code, Array.isArray(saved) ? saved : []));
    } catch {
      window.localStorage.removeItem(addedBranchesKey);
    }
  }, [code]);

  const tabs: BranchTab[] = ["Overview", "Team", "Transactions", "Activity"];

  return (
    <main className="main-content company-details-main branch-details-main" id="main-content">
      <div className="page-heading-row company-details-heading-row">
        <div className="page-heading"><p className="breadcrumb">Organization / Branches / {branch.code}</p><h1>Branch details</h1><p>Location profile, team and associated operations.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><button type="button" className="primary-button edit-company-button" onClick={() => notify(`${branch.name} edit selected`)}><Icon name="gear" size={15} />Edit branch</button></div>
      </div>

      <section className="company-profile-hero" aria-label={`${branch.name} profile`}>
        <span className="company-profile-avatar branch-profile-avatar">{branch.initials}</span>
        <div className="company-profile-copy"><h2>{branch.name}</h2><p>{branch.company}</p><div><span>{branch.code}</span><span>{branch.type}</span><span>{branch.location}</span></div></div>
        <span className={`company-status status-${branch.status.toLowerCase()}`}><i />{branch.status}</span>
      </section>

      <BranchMetrics branch={branch} />

      <div className="company-detail-tabs" role="tablist" aria-label="Branch details sections">
        {tabs.map((tab) => <button key={tab} id={`branch-tab-${tab.toLowerCase()}`} type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "is-active" : ""} onClick={() => setActiveTab(tab)}>{tab}</button>)}
      </div>

      <div role="tabpanel" aria-labelledby={`branch-tab-${activeTab.toLowerCase()}`}>
        {activeTab === "Overview" ? <BranchOverview branch={branch} /> : <BranchTabPanel tab={activeTab} branch={branch} />}
      </div>
    </main>
  );
}
