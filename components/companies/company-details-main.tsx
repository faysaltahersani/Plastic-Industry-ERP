"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { initialCompanies, type Company } from "./companies-data";
import { applyCompanyEdit, companyEditsKey, getInitialCompanyEdit, type CompanyEditValues } from "./company-edit-data";

type DetailsTab = "Overview" | "Branches & factories" | "Documents" | "Activity";

interface DetailMetric {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone: "blue" | "mint" | "violet" | "orange";
}

const defaultCompany = initialCompanies[0];

function findCompany(code: string, saved: Company[] = []) {
  return [...initialCompanies, ...saved].find((company) => company.code.toLowerCase() === code.toLowerCase()) ?? defaultCompany;
}

function DetailMetrics({ company }: { company: Company }) {
  const metrics: DetailMetric[] = [
    { label: "Branches", value: "3", note: "Operating sites", icon: "hierarchy", tone: "blue" },
    { label: "Factories", value: String(company.factories), note: "Production units", icon: "factory", tone: "mint" },
    { label: "Employees", value: company.employees.toLocaleString("en-US"), note: "Across all sites", icon: "people", tone: "violet" },
    { label: "Documents", value: "24", note: "8 verified", icon: "document", tone: "orange" },
  ];

  return (
    <section className="company-detail-metrics" aria-label="Company operating summary">
      {metrics.map((metric) => (
        <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}>
          <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
          <div>
            <p>{metric.label}</p>
            <div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div>
          </div>
        </article>
      ))}
    </section>
  );
}

function CompanyOverview({ company, profile }: { company: Company; profile: CompanyEditValues }) {
  const companyFields = [
    ["Legal name", profile.legalName],
    ["Trade name", profile.tradeName],
    ["Business type", company.businessType],
    ["Registration no.", profile.registrationNumber],
    ["Tax ID", profile.taxNumber],
    ["Financial year", "July – June"],
    ["Currency", "BDT · Bangladeshi Taka"],
    ["Time zone", "Asia/Dhaka"],
  ];

  return (
    <div className="company-overview-grid">
      <section className="company-detail-card company-information-card">
        <h2>Company information</h2>
        <dl className="company-information-list">
          {companyFields.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="company-detail-card company-contact-card">
        <h2>Primary contact</h2>
        <div className="contact-person">
          <span>SR</span>
          <div><strong>Shafiqur Rahman</strong><small>Managing Director</small></div>
        </div>
        <address>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
          <span>{profile.address}, {profile.city} {profile.postalCode}</span>
        </address>
        <p className="profile-verification"><Icon name="shield" size={17} />Profile verified on 15 Sep 2026</p>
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
          <div><dt>Next compliance review</dt><dd>15 Dec 2026</dd></div>
          <div><dt>Active branches</dt><dd>3 locations</dd></div>
          <div><dt>Production sites</dt><dd>{company.factories} factories</dd></div>
          <div><dt>Primary currency</dt><dd>BDT</dd></div>
        </dl>
      </section>
    </div>
  );
}

function TabPanel({ tab, company }: { tab: Exclude<DetailsTab, "Overview">; company: Company }) {
  const panels = {
    "Branches & factories": {
      title: "Branches & factories",
      description: `${company.name} operates 3 branches and ${company.factories} production facilities.`,
      items: ["Dhaka corporate office", "Gazipur production complex", "Narayanganj distribution branch"],
    },
    Documents: {
      title: "Company documents",
      description: "24 compliance and registration documents are connected to this profile.",
      items: ["Certificate of incorporation", "Tax identification certificate", "Trade licence 2026"],
    },
    Activity: {
      title: "Company activity",
      description: "Recent changes and synchronization events for this legal entity.",
      items: ["Profile reviewed by admin · 02 Oct", "Operating data synchronized · Yesterday", "Company record created · 15 Sep"],
    },
  } as const;
  const panel = panels[tab];

  return (
    <section className="company-tab-panel company-detail-card" aria-label={panel.title}>
      <h2>{panel.title}</h2>
      <p>{panel.description}</p>
      <ul>{panel.items.map((item) => <li key={item}><Icon name="check" size={15} />{item}</li>)}</ul>
    </section>
  );
}

export function CompanyDetailsMain({ code, notify }: { code: string; notify: Notify }) {
  const [company, setCompany] = useState(() => findCompany(code));
  const [profile, setProfile] = useState(() => getInitialCompanyEdit(findCompany(code)));
  const [activeTab, setActiveTab] = useState<DetailsTab>("Overview");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("plasticpro-added-companies") ?? "[]") as Company[];
      const matchedCompany = findCompany(code, Array.isArray(saved) ? saved : []);
      const edits = JSON.parse(window.localStorage.getItem(companyEditsKey) ?? "{}") as Record<string, CompanyEditValues>;
      const matchedProfile = edits[matchedCompany.code] ?? getInitialCompanyEdit(matchedCompany);
      setProfile(matchedProfile);
      setCompany(applyCompanyEdit(matchedCompany, matchedProfile));
    } catch {
      window.localStorage.removeItem("plasticpro-added-companies");
    }
  }, [code]);

  const tabs: DetailsTab[] = ["Overview", "Branches & factories", "Documents", "Activity"];

  return (
    <main className="main-content company-details-main" id="main-content">
      <div className="page-heading-row company-details-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">Organization / Companies / {company.code}</p>
          <h1>Company details</h1>
          <p>Legal entity profile, operating sites and compliance information.</p>
        </div>
        <div className="company-heading-actions">
          <PageFilters onAction={notify} />
          <Link href={`/companies/${encodeURIComponent(company.code)}/edit`} className="primary-button edit-company-button"><Icon name="gear" size={15} />Edit company</Link>
        </div>
      </div>

      <section className="company-profile-hero" aria-label={`${company.name} profile`}>
        <span className="company-profile-avatar">{company.initials}</span>
        <div className="company-profile-copy">
          <h2>{company.name}</h2>
          <p>Manufacturing · Import · Export</p>
          <div><span>{company.code}</span><span>{company.location}, Bangladesh</span><span>Established 2012</span></div>
        </div>
        <span className={`company-status status-${company.status.toLowerCase()}`}><i />{company.status}</span>
      </section>

      <DetailMetrics company={company} />

      <div className="company-detail-tabs" role="tablist" aria-label="Company details sections">
        {tabs.map((tab) => (
          <button key={tab} id={`company-tab-${tab.replaceAll(" ", "-").toLowerCase()}`} type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "is-active" : ""} onClick={() => setActiveTab(tab)}>{tab}</button>
        ))}
      </div>

      <div role="tabpanel" aria-labelledby={`company-tab-${activeTab.replaceAll(" ", "-").toLowerCase()}`}>
        {activeTab === "Overview" ? <CompanyOverview company={company} profile={profile} /> : <TabPanel tab={activeTab} company={company} />}
      </div>
    </main>
  );
}
