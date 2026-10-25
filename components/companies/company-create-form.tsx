"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { normalizeRecordCode, validateLocalRecordIdentity } from "@/lib/client-record-validation";
import { initialCompanies, type Company } from "./companies-data";

interface CompanyFormState {
  legalName: string;
  companyCode: string;
  tradeName: string;
  businessType: string;
  registrationNumber: string;
  taxNumber: string;
  country: string;
  division: string;
  address: string;
  district: string;
  postalCode: string;
}

const emptyForm: CompanyFormState = {
  legalName: "",
  companyCode: "",
  tradeName: "",
  businessType: "Manufacturing + Export",
  registrationNumber: "",
  taxNumber: "",
  country: "Bangladesh",
  division: "",
  address: "",
  district: "",
  postalCode: "",
};

const fieldLabels: Record<keyof CompanyFormState, string> = {
  legalName: "Legal company name",
  companyCode: "Company code",
  tradeName: "Trade name",
  businessType: "Business type",
  registrationNumber: "Registration number",
  taxNumber: "Tax identification number",
  country: "Country",
  division: "Division",
  address: "Registered address",
  district: "City / district",
  postalCode: "Postal code",
};

function RequiredLabel({ field }: { field: keyof CompanyFormState }) {
  return <span className="field-label">{fieldLabels[field]} <i aria-hidden="true">*</i></span>;
}

interface CompanyCreateFormProps {
  notify: Notify;
}

export function CompanyCreateForm({ notify }: CompanyCreateFormProps) {
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [draftReady, setDraftReady] = useState(false);
  const [draftSaved, setDraftSaved] = useState(true);

  useEffect(() => {
    try {
      const draft = JSON.parse(window.localStorage.getItem("plasticpro-company-draft") ?? "null") as Partial<CompanyFormState> | null;
      if (draft) setForm((current) => ({ ...current, ...draft }));
    } catch {
      window.localStorage.removeItem("plasticpro-company-draft");
    } finally {
      setDraftReady(true);
    }
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    setDraftSaved(false);
    const timer = window.setTimeout(() => {
      window.localStorage.setItem("plasticpro-company-draft", JSON.stringify(form));
      setDraftSaved(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [draftReady, form]);

  const updateField = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof CompanyFormState;
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let existing: Company[];
    try {
      const stored = JSON.parse(window.localStorage.getItem("plasticpro-added-companies") ?? "[]") as unknown;
      if (!Array.isArray(stored)) throw new Error("Stored company list is not an array");
      existing = stored as Company[];
    } catch {
      notify("Stored company data is invalid. No records were changed.");
      return;
    }

    const validationError = validateLocalRecordIdentity("Company", form.legalName, form.companyCode, [...initialCompanies, ...existing]);
    if (validationError) {
      notify(validationError);
      return;
    }

    const legalName = form.legalName.trim();
    const companyCode = normalizeRecordCode(form.companyCode);
    const words = legalName.split(/\s+/).filter(Boolean);
    const initials = words.slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    const newCompany: Company = {
      id: Date.now(),
      initials,
      name: legalName,
      sector: form.businessType,
      code: companyCode,
      businessType: form.businessType,
      location: form.district,
      factories: 0,
      employees: 0,
      status: "Review",
    };

    window.localStorage.setItem("plasticpro-added-companies", JSON.stringify([...existing, newCompany]));
    window.localStorage.removeItem("plasticpro-company-draft");

    notify(`${legalName} created successfully`);
    router.push("/companies");
  };

  return (
    <section className="company-form-panel">
      <ol className="company-form-progress" aria-label="Company setup progress">
        <li className="is-complete"><span>01</span><strong>Basic details</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li className="is-complete"><span>02</span><strong>Location &amp; setup</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li><span>03</span><strong>Review &amp; save</strong></li>
      </ol>

      <form id="company-create-form" onSubmit={handleSubmit}>
        <section className="company-form-section">
          <header className="company-form-section-heading">
            <span>01</span>
            <div><h2>Company identity</h2><p>Core details used across transactions and documents</p></div>
          </header>
          <div className="company-field-grid company-identity-fields">
            <label><RequiredLabel field="legalName" /><input name="legalName" value={form.legalName} onChange={updateField} placeholder="e.g. Delta Polymer Industries Ltd." maxLength={120} required /></label>
            <label><RequiredLabel field="companyCode" /><input name="companyCode" value={form.companyCode} onChange={updateField} placeholder="DPI-009" maxLength={32} pattern="[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*" title="Use letters, numbers, and single hyphens only" required /><small>Unique code used in reports</small></label>
            <label><RequiredLabel field="tradeName" /><input name="tradeName" value={form.tradeName} onChange={updateField} placeholder="e.g. Delta Polymer" required /></label>
            <label><RequiredLabel field="businessType" /><select name="businessType" value={form.businessType} onChange={updateField} required><option>Manufacturing + Export</option><option>Manufacturing</option><option>Flexible packaging</option><option>Import + Distribution</option><option>Recycling + Trading</option></select></label>
            <label><RequiredLabel field="registrationNumber" /><input name="registrationNumber" value={form.registrationNumber} onChange={updateField} placeholder="RJSC registration number" required /></label>
            <label><RequiredLabel field="taxNumber" /><input name="taxNumber" value={form.taxNumber} onChange={updateField} placeholder="TIN / e-TIN" required /></label>
          </div>
        </section>

        <section className="company-form-section location-section">
          <header className="company-form-section-heading">
            <span>02</span>
            <div><h2>Primary location</h2><p>Where this legal entity is registered</p></div>
          </header>
          <div className="company-field-grid">
            <label><RequiredLabel field="country" /><select name="country" value={form.country} onChange={updateField} required><option>Bangladesh</option><option>India</option><option>Singapore</option></select></label>
            <label><RequiredLabel field="division" /><select name="division" value={form.division} onChange={updateField} required><option value="" disabled>Select division</option><option>Dhaka</option><option>Chattogram</option><option>Rajshahi</option><option>Khulna</option><option>Sylhet</option></select></label>
            <label className="field-span-two"><RequiredLabel field="address" /><input name="address" value={form.address} onChange={updateField} placeholder="Street address, building, area" required /></label>
            <label><RequiredLabel field="district" /><select name="district" value={form.district} onChange={updateField} required><option value="" disabled>Select district</option><option>Dhaka</option><option>Gazipur</option><option>Narayanganj</option><option>Chattogram</option><option>Cumilla</option></select></label>
            <label><RequiredLabel field="postalCode" /><input name="postalCode" value={form.postalCode} onChange={updateField} placeholder="Postal code" inputMode="numeric" required /></label>
          </div>
        </section>

        <footer className="company-form-footer">
          <span className={draftSaved ? "is-saved" : "is-saving"}><Icon name="shield" size={14} />{draftSaved ? "Draft saved locally" : "Saving draft…"}</span>
          <div>
            <Link href="/companies" className="secondary-button"><Icon name="arrow-right" size={15} />Cancel</Link>
            <button type="submit" className="primary-button"><Icon name="check" size={16} />Create company</button>
          </div>
        </footer>
      </form>
    </section>
  );
}
