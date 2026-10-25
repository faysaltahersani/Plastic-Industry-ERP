"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { normalizeRecordCode, validateLocalRecordIdentity } from "@/lib/client-record-validation";
import { addedFactoriesKey, initialFactories, type Factory } from "./factories-data";

interface FactoryFormState {
  parentCompany: string;
  factoryName: string;
  factoryCode: string;
  primaryProcess: string;
  openingDate: string;
  siteManager: string;
  division: string;
  district: string;
  address: string;
  area: string;
  operatingShifts: string;
}

const factoryDraftKey = "plasticpro-factory-draft";
const initialForm: FactoryFormState = {
  parentCompany: "Delta Polymer Industries Ltd.",
  factoryName: "",
  factoryCode: "FAC-012",
  primaryProcess: "Injection molding",
  openingDate: "",
  siteManager: "",
  division: "",
  district: "",
  address: "",
  area: "",
  operatingShifts: "3 shifts",
};

const labels: Record<keyof FactoryFormState, string> = {
  parentCompany: "Parent company",
  factoryName: "Factory name",
  factoryCode: "Factory code",
  primaryProcess: "Primary process",
  openingDate: "Opening date",
  siteManager: "Site manager",
  division: "Division",
  district: "District",
  address: "Factory address",
  area: "Area (sq. ft.)",
  operatingShifts: "Operating shifts",
};

function RequiredLabel({ field }: { field: keyof FactoryFormState }) {
  return <span className="field-label">{labels[field]} <i aria-hidden="true">*</i></span>;
}

export function FactoryCreateForm({ notify }: { notify: Notify }) {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [draftReady, setDraftReady] = useState(false);
  const [draftSaved, setDraftSaved] = useState(true);

  useEffect(() => {
    try {
      const draft = JSON.parse(window.localStorage.getItem(factoryDraftKey) ?? "null") as Partial<FactoryFormState> | null;
      if (draft) setForm((current) => ({ ...current, ...draft }));
    } catch {
      window.localStorage.removeItem(factoryDraftKey);
    } finally {
      setDraftReady(true);
    }
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    setDraftSaved(false);
    const timer = window.setTimeout(() => {
      window.localStorage.setItem(factoryDraftKey, JSON.stringify(form));
      setDraftSaved(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [draftReady, form]);

  const updateField = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof FactoryFormState;
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let saved: Factory[];
    try {
      const stored = JSON.parse(window.localStorage.getItem(addedFactoriesKey) ?? "[]") as unknown;
      if (!Array.isArray(stored)) throw new Error("Stored factory list is not an array");
      saved = stored as Factory[];
    } catch {
      notify("Stored factory data is invalid. No records were changed.");
      return;
    }

    const validationError = validateLocalRecordIdentity("Factory", form.factoryName, form.factoryCode, [...initialFactories, ...saved]);
    if (validationError) {
      notify(validationError);
      return;
    }

    const factoryName = form.factoryName.trim();
    const factoryCode = normalizeRecordCode(form.factoryCode);
    const initials = factoryName.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    const newFactory: Factory = {
      id: Date.now(),
      initials,
      name: factoryName,
      code: factoryCode,
      company: form.parentCompany,
      process: form.primaryProcess,
      location: form.district,
      capacity: `${form.area} sq. ft.`,
      utilization: 0,
      status: "Operational",
    };

    window.localStorage.setItem(addedFactoriesKey, JSON.stringify([...saved, newFactory]));
    window.localStorage.removeItem(factoryDraftKey);
    notify(`${factoryName} created successfully`);
    router.push("/factories");
  };

  return (
    <section className="company-form-panel">
      <ol className="company-form-progress" aria-label="Factory setup progress">
        <li className="is-complete"><span>01</span><strong>Basic details</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li className="is-complete"><span>02</span><strong>Location &amp; setup</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li><span>03</span><strong>Review &amp; save</strong></li>
      </ol>

      <form id="factory-create-form" onSubmit={submit}>
        <section className="company-form-section">
          <header className="company-form-section-heading">
            <span>01</span>
            <div><h2>Factory profile</h2><p>Production site identity and ownership</p></div>
          </header>
          <div className="company-field-grid">
            <label><RequiredLabel field="parentCompany" /><select name="parentCompany" value={form.parentCompany} onChange={updateField} required><option>Delta Polymer Industries Ltd.</option><option>Bengal Flexipack Ltd.</option><option>Prime PET Solutions Ltd.</option><option>GreenCycle Plastics Ltd.</option><option>Nova Household Products</option><option>Mitra Packaging Works</option></select></label>
            <label><RequiredLabel field="factoryName" /><input name="factoryName" value={form.factoryName} onChange={updateField} placeholder="e.g. Delta Compounding Plant" maxLength={120} required /></label>
            <label><RequiredLabel field="factoryCode" /><input name="factoryCode" value={form.factoryCode} onChange={updateField} maxLength={32} pattern="[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*" title="Use letters, numbers, and single hyphens only" required /></label>
            <label><RequiredLabel field="primaryProcess" /><select name="primaryProcess" value={form.primaryProcess} onChange={updateField} required><option>Injection molding</option><option>Extrusion</option><option>Blow molding</option><option>Film + printing</option><option>PET preforms</option><option>Recycling</option><option>Packaging</option><option>Compounding</option></select></label>
            <label><RequiredLabel field="openingDate" /><input name="openingDate" value={form.openingDate} onChange={updateField} placeholder="DD / MM / YYYY" inputMode="numeric" required /></label>
            <label><RequiredLabel field="siteManager" /><select name="siteManager" value={form.siteManager} onChange={updateField} required><option value="" disabled>Select manager</option><option>Mahmud Hasan</option><option>Nusrat Jahan</option><option>Farhana Islam</option><option>Shafiqur Rahman</option></select></label>
          </div>
        </section>

        <section className="company-form-section location-section">
          <header className="company-form-section-heading">
            <span>02</span>
            <div><h2>Site details</h2><p>Operating location and production setup</p></div>
          </header>
          <div className="company-field-grid">
            <label><RequiredLabel field="division" /><select name="division" value={form.division} onChange={updateField} required><option value="" disabled>Select division</option><option>Dhaka</option><option>Chattogram</option><option>Rajshahi</option><option>Khulna</option><option>Sylhet</option></select></label>
            <label><RequiredLabel field="district" /><select name="district" value={form.district} onChange={updateField} required><option value="" disabled>Select district</option><option>Dhaka</option><option>Gazipur</option><option>Narayanganj</option><option>Chattogram</option><option>Cumilla</option></select></label>
            <label className="field-span-two"><RequiredLabel field="address" /><input name="address" value={form.address} onChange={updateField} placeholder="Building, road and industrial zone" required /></label>
            <label><RequiredLabel field="area" /><input name="area" value={form.area} onChange={updateField} placeholder="e.g. 120,000" inputMode="numeric" required /></label>
            <label><RequiredLabel field="operatingShifts" /><select name="operatingShifts" value={form.operatingShifts} onChange={updateField} required><option>1 shift</option><option>2 shifts</option><option>3 shifts</option><option>Continuous</option></select></label>
          </div>
        </section>

        <footer className="company-form-footer">
          <span className={draftSaved ? "is-saved" : "is-saving"}><Icon name="shield" size={14} />{draftSaved ? "Draft saved locally" : "Saving draft…"}</span>
          <div>
            <Link href="/factories" className="secondary-button"><Icon name="arrow-right" size={15} />Cancel</Link>
            <button type="submit" className="primary-button"><Icon name="check" size={16} />Create factory</button>
          </div>
        </footer>
      </form>
    </section>
  );
}
