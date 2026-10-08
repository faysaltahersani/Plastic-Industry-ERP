"use client";

import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { addedFactoriesKey, initialFactories, type Factory } from "./factories-data";

type FactoryTab = "Overview" | "Machines" | "Production" | "Maintenance";

const defaultFactory = initialFactories[0];

function findFactory(code: string, saved: Factory[] = []) {
  return [...initialFactories, ...saved].find((factory) => factory.code.toLowerCase() === code.toLowerCase()) ?? defaultFactory;
}

function FactoryMetrics({ factory }: { factory: Factory }) {
  const isReferenceFactory = factory.code === "FAC-001";
  const metrics: Array<{ label: string; value: string; note: string; icon: IconName; tone: string }> = [
    { label: "Machines", value: isReferenceFactory ? "24" : factory.capacity.match(/\d[\d,]*/)?.[0] ?? "0", note: "22 active today", icon: "factory", tone: "blue" },
    { label: "Utilization", value: `${factory.utilization}%`, note: "+5.4% vs last month", icon: "app-grid", tone: "mint" },
    { label: "Employees", value: isReferenceFactory ? "386" : "0", note: "3 operating shifts", icon: "people", tone: "violet" },
    { label: "Production today", value: isReferenceFactory ? "18.4 t" : "0.0 t", note: "Target: 20.0 t", icon: "document", tone: "orange" },
  ];

  return (
    <section className="company-detail-metrics" aria-label="Factory operating summary">
      {metrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
        </article>
      ))}
    </section>
  );
}

function ProductionToday() {
  const shifts = [["Morning shift", "6.8 t"], ["Afternoon shift", "6.3 t"], ["Night shift", "5.3 t"]];
  return (
    <section className="company-detail-card factory-production-card">
      <header><h2>Production today</h2><p>Shift progress</p></header>
      <div className="factory-production-progress">
        <strong>18.4 <small>tonnes</small></strong>
        <span>92% of daily target</span>
        <i><b /></i>
      </div>
      <dl>{shifts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  );
}

function FactoryOverview({ factory }: { factory: Factory }) {
  const isReferenceFactory = factory.code === "FAC-001";
  const fields = [
    ["Factory code", factory.code],
    ["Primary process", factory.process],
    ["Site manager", isReferenceFactory ? "Mahmud Rahman" : "Manager pending"],
    ["Commissioned", isReferenceFactory ? "15 March 2016" : "07 October 2026"],
    ["Facility size", isReferenceFactory ? "120,000 sq. ft." : factory.capacity],
    ["Shift pattern", "3 shifts · 8 hours"],
    ["Address", isReferenceFactory ? "Konabari Industrial Zone, Gazipur" : `${factory.location}, Bangladesh`],
    ["Operational status", factory.status === "Operational" ? "Running" : factory.status],
  ];

  return (
    <div className="company-overview-grid">
      <section className="company-detail-card company-information-card factory-information-card">
        <h2>Factory information</h2>
        <dl className="company-information-list">{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </section>

      <ProductionToday />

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
          <div><dt>Available machines</dt><dd>22 / 24</dd></div>
          <div><dt>Maintenance due</dt><dd>12 Oct 2026</dd></div>
          <div><dt>Output target</dt><dd>20.0 t / day</dd></div>
          <div><dt>Primary material</dt><dd>PP resin</dd></div>
        </dl>
      </section>
    </div>
  );
}

function FactoryTabPanel({ tab, factory }: { tab: Exclude<FactoryTab, "Overview">; factory: Factory }) {
  const panels = {
    Machines: { title: "Factory machines", description: "24 machines are registered to this production site.", items: ["22 machines active today", "2 machines scheduled for service", "Injection line availability: 92%"] },
    Production: { title: "Production records", description: "Current output and recent shift records.", items: ["Morning shift · 6.8 tonnes", "Afternoon shift · 6.3 tonnes", "Night shift · 5.3 tonnes"] },
    Maintenance: { title: "Maintenance plan", description: `Preventive maintenance schedule for ${factory.name}.`, items: ["Next service · 12 Oct 2026", "2 open work orders", "Safety inspection completed"] },
  } as const;
  const panel = panels[tab];
  return <section className="company-tab-panel company-detail-card"><h2>{panel.title}</h2><p>{panel.description}</p><ul>{panel.items.map((item) => <li key={item}><Icon name="check" size={15} />{item}</li>)}</ul></section>;
}

export function FactoryDetailsMain({ code, notify }: { code: string; notify: Notify }) {
  const [factory, setFactory] = useState(() => findFactory(code));
  const [activeTab, setActiveTab] = useState<FactoryTab>("Overview");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(addedFactoriesKey) ?? "[]") as Factory[];
      setFactory(findFactory(code, Array.isArray(saved) ? saved : []));
    } catch {
      window.localStorage.removeItem(addedFactoriesKey);
    }
  }, [code]);

  const tabs: FactoryTab[] = ["Overview", "Machines", "Production", "Maintenance"];

  return (
    <main className="main-content company-details-main factory-details-main" id="main-content">
      <div className="page-heading-row company-details-heading-row">
        <div className="page-heading"><p className="breadcrumb">Organization / Factories / {factory.code}</p><h1>Factory details</h1><p>Production site profile and operating snapshot.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><button type="button" className="primary-button edit-company-button" onClick={() => notify(`${factory.name} edit selected`)}><Icon name="gear" size={15} />Edit factory</button></div>
      </div>

      <section className="company-profile-hero" aria-label={`${factory.name} profile`}>
        <span className="company-profile-avatar factory-profile-avatar">{factory.initials}</span>
        <div className="company-profile-copy"><h2>{factory.name}</h2><p>{factory.company}</p><div><span>{factory.code}</span><span>{factory.process}</span><span>{factory.location}</span></div></div>
        <span className={`company-status status-${factory.status.toLowerCase()}`}><i />{factory.status}</span>
      </section>

      <FactoryMetrics factory={factory} />

      <div className="company-detail-tabs" role="tablist" aria-label="Factory details sections">
        {tabs.map((tab) => <button key={tab} id={`factory-tab-${tab.toLowerCase()}`} type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "is-active" : ""} onClick={() => setActiveTab(tab)}>{tab}</button>)}
      </div>

      <div role="tabpanel" aria-labelledby={`factory-tab-${activeTab.toLowerCase()}`}>
        {activeTab === "Overview" ? <FactoryOverview factory={factory} /> : <FactoryTabPanel tab={activeTab} factory={factory} />}
      </div>
    </main>
  );
}
