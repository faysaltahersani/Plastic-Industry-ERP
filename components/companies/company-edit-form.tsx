"use client";

import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { initialCompanies, type Company } from "./companies-data";
import { companyEditDraftsKey, companyEditsKey, getInitialCompanyEdit, type CompanyEditValues } from "./company-edit-data";

const fieldLabels: Record<keyof CompanyEditValues, string> = {
  legalName: "Legal company name",
  companyCode: "Company code",
  tradeName: "Trade name",
  businessType: "Business type",
  registrationNumber: "Registration number",
  taxNumber: "Tax identification number",
  email: "Email address",
  phone: "Phone number",
  address: "Registered address",
  city: "City / district",
  postalCode: "Postal code",
};

function RequiredLabel({ field }: { field: keyof CompanyEditValues }) {
  return <span className="field-label">{fieldLabels[field]} <i aria-hidden="true">*</i></span>;
}

function findCompany(code: string, saved: Company[] = []) {
  return [...initialCompanies, ...saved].find((company) => company.code.toLowerCase() === code.toLowerCase()) ?? initialCompanies[0];
}

export function CompanyEditForm({ code, notify }: { code: string; notify: Notify }) {
  const router = useRouter();
  const initialCompany = useMemo(() => findCompany(code), [code]);
  const [form, setForm] = useState(() => getInitialCompanyEdit(initialCompany));
  const [draftReady, setDraftReady] = useState(false);
  const [draftSaved, setDraftSaved] = useState(true);

  useEffect(() => {
    try {
      const savedCompanies = JSON.parse(window.localStorage.getItem("plasticpro-added-companies") ?? "[]") as Company[];
      const company = findCompany(code, Array.isArray(savedCompanies) ? savedCompanies : []);
      const edits = JSON.parse(window.localStorage.getItem(companyEditsKey) ?? "{}") as Record<string, CompanyEditValues>;
      const drafts = JSON.parse(window.localStorage.getItem(companyEditDraftsKey) ?? "{}") as Record<string, CompanyEditValues>;
      setForm(drafts[company.code] ?? edits[company.code] ?? getInitialCompanyEdit(company));
    } catch {
      window.localStorage.removeItem(companyEditDraftsKey);
      setForm(getInitialCompanyEdit(initialCompany));
    } finally {
      setDraftReady(true);
    }
  }, [code, initialCompany]);

  useEffect(() => {
    if (!draftReady) return;
    setDraftSaved(false);
    const timer = window.setTimeout(() => {
      try {
        const drafts = JSON.parse(window.localStorage.getItem(companyEditDraftsKey) ?? "{}") as Record<string, CompanyEditValues>;
        window.localStorage.setItem(companyEditDraftsKey, JSON.stringify({ ...drafts, [form.companyCode]: form }));
      } finally {
        setDraftSaved(true);
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [draftReady, form]);

  const updateField = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof CompanyEditValues;
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const edits = JSON.parse(window.localStorage.getItem(companyEditsKey) ?? "{}") as Record<string, CompanyEditValues>;
      window.localStorage.setItem(companyEditsKey, JSON.stringify({ ...edits, [form.companyCode]: form }));
      const drafts = JSON.parse(window.localStorage.getItem(companyEditDraftsKey) ?? "{}") as Record<string, CompanyEditValues>;
      delete drafts[form.companyCode];
      window.localStorage.setItem(companyEditDraftsKey, JSON.stringify(drafts));
    } catch {
      window.localStorage.setItem(companyEditsKey, JSON.stringify({ [form.companyCode]: form }));
    }
    notify(`${form.legalName} updated successfully`);
    router.push(`/companies/${encodeURIComponent(form.companyCode)}`);
  };

  return (
    <section className="company-form-panel">
      <ol className="company-form-progress" aria-label="Company update progress">
        <li className="is-complete"><span>01</span><strong>Basic details</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li className="is-complete"><span>02</span><strong>Location &amp; setup</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li><span>03</span><strong>Review &amp; save</strong></li>
      </ol>

      <form id="company-edit-form" onSubmit={handleSubmit}>
        <section className="company-form-section">
          <header className="company-form-section-heading">
            <span>01</span>
            <div><h2>Company identity</h2><p>Registered details for Delta Polymer Industries</p></div>
          </header>
          <div className="company-field-grid company-identity-fields">
            <label><RequiredLabel field="legalName" /><input name="legalName" value={form.legalName} onChange={updateField} required /></label>
            <label><RequiredLabel field="companyCode" /><input name="companyCode" value={form.companyCode} readOnly aria-readonly="true" /><small>Code cannot be changed</small></label>
            <label><RequiredLabel field="tradeName" /><input name="tradeName" value={form.tradeName} onChange={updateField} required /></label>
            <label><RequiredLabel field="businessType" /><select name="businessType" value={form.businessType} onChange={updateField} required><option>Manufacturing + Export</option><option>Manufacturing</option><option>Flexible packaging</option><option>Import + Distribution</option><option>Recycling + Trading</option></select></label>
            <label><RequiredLabel field="registrationNumber" /><input name="registrationNumber" value={form.registrationNumber} onChange={updateField} required /></label>
            <label><RequiredLabel field="taxNumber" /><input name="taxNumber" value={form.taxNumber} onChange={updateField} required /></label>
          </div>
        </section>

        <section className="company-form-section location-section">
          <header className="company-form-section-heading">
            <span>02</span>
            <div><h2>Contact &amp; address</h2><p>Primary location and communication details</p></div>
          </header>
          <div className="company-field-grid">
            <label><RequiredLabel field="email" /><input type="email" name="email" value={form.email} onChange={updateField} required /></label>
            <label><RequiredLabel field="phone" /><input type="tel" name="phone" value={form.phone} onChange={updateField} required /></label>
            <label className="field-span-two"><RequiredLabel field="address" /><input name="address" value={form.address} onChange={updateField} required /></label>
            <label><RequiredLabel field="city" /><select name="city" value={form.city} onChange={updateField} required><option>Dhaka</option><option>Gazipur</option><option>Narayanganj</option><option>Chattogram</option><option>Cumilla</option></select></label>
            <label><RequiredLabel field="postalCode" /><input name="postalCode" value={form.postalCode} onChange={updateField} inputMode="numeric" required /></label>
          </div>
        </section>

        <footer className="company-form-footer">
          <span className={draftSaved ? "is-saved" : "is-saving"}><Icon name="shield" size={14} />{draftSaved ? "Draft saved locally" : "Saving draft…"}</span>
          <div>
            <Link href={`/companies/${encodeURIComponent(form.companyCode)}`} className="secondary-button"><Icon name="arrow-right" size={15} />Cancel</Link>
            <button type="submit" className="primary-button"><Icon name="check" size={16} />Save changes</button>
          </div>
        </footer>
      </form>
    </section>
  );
}
