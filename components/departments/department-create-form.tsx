"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { normalizeRecordCode, validateLocalRecordIdentity } from "@/lib/client-record-validation";
import { addedDepartmentsKey, initialDepartments, type Department } from "./departments-data";

interface DepartmentFormState {
  departmentName: string;
  departmentCode: string;
  company: string;
  locationScope: string;
  category: string;
  head: string;
  parentDepartment: string;
  costCenter: string;
  description: string;
}

const departmentDraftKey = "plasticpro-department-draft";
const initialForm: DepartmentFormState = {
  departmentName: "",
  departmentCode: "DEP-025",
  company: "Delta Polymer Industries Ltd.",
  locationScope: "All locations",
  category: "Operations",
  head: "",
  parentDepartment: "",
  costCenter: "",
  description: "",
};

const labels: Record<keyof DepartmentFormState, string> = {
  departmentName: "Department name",
  departmentCode: "Department code",
  company: "Company",
  locationScope: "Location scope",
  category: "Department category",
  head: "Head of department",
  parentDepartment: "Parent department",
  costCenter: "Cost center",
  description: "Description",
};

function RequiredLabel({ field }: { field: keyof DepartmentFormState }) {
  return <span className="field-label">{labels[field]} <i aria-hidden="true">*</i></span>;
}

export function DepartmentCreateForm({ notify }: { notify: Notify }) {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [draftReady, setDraftReady] = useState(false);
  const [draftSaved, setDraftSaved] = useState(true);

  useEffect(() => {
    try {
      const draft = JSON.parse(window.localStorage.getItem(departmentDraftKey) ?? "null") as Partial<DepartmentFormState> | null;
      if (draft) setForm((current) => ({ ...current, ...draft }));
    } catch {
      window.localStorage.removeItem(departmentDraftKey);
    } finally {
      setDraftReady(true);
    }
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    setDraftSaved(false);
    const timer = window.setTimeout(() => {
      window.localStorage.setItem(departmentDraftKey, JSON.stringify(form));
      setDraftSaved(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [draftReady, form]);

  const updateField = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof DepartmentFormState;
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let saved: Department[];
    try {
      const stored = JSON.parse(window.localStorage.getItem(addedDepartmentsKey) ?? "[]") as unknown;
      if (!Array.isArray(stored)) throw new Error("Stored department list is not an array");
      saved = stored as Department[];
    } catch {
      notify("Stored department data is invalid. No records were changed.");
      return;
    }

    const validationError = validateLocalRecordIdentity("Department", form.departmentName, form.departmentCode, [...initialDepartments, ...saved]);
    if (validationError) {
      notify(validationError);
      return;
    }

    const departmentName = form.departmentName.trim();
    const departmentCode = normalizeRecordCode(form.departmentCode);
    const initials = departmentName.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    const newDepartment: Department = {
      id: Date.now(),
      initials,
      name: departmentName,
      description: form.description,
      code: departmentCode,
      functionName: form.category,
      scope: form.locationScope,
      employees: 0,
      head: form.head,
      status: "Active",
      locationType: form.locationScope === "Head Office" ? "Corporate team" : "Site department",
      company: form.company,
    };

    window.localStorage.setItem(addedDepartmentsKey, JSON.stringify([...saved, newDepartment]));
    window.localStorage.removeItem(departmentDraftKey);
    notify(`${departmentName} created successfully`);
    router.push("/departments");
  };

  return (
    <section className="company-form-panel">
      <ol className="company-form-progress" aria-label="Department setup progress">
        <li className="is-complete"><span>01</span><strong>Basic details</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li className="is-complete"><span>02</span><strong>Location &amp; setup</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li><span>03</span><strong>Review &amp; save</strong></li>
      </ol>

      <form id="department-create-form" onSubmit={submit}>
        <section className="company-form-section">
          <header className="company-form-section-heading">
            <span>01</span>
            <div><h2>Department identity</h2><p>How this team appears across the ERP</p></div>
          </header>
          <div className="company-field-grid">
            <label><RequiredLabel field="departmentName" /><input name="departmentName" value={form.departmentName} onChange={updateField} placeholder="e.g. Research & Development" maxLength={120} required /></label>
            <label><RequiredLabel field="departmentCode" /><input name="departmentCode" value={form.departmentCode} onChange={updateField} maxLength={32} pattern="[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*" title="Use letters, numbers, and single hyphens only" required /></label>
            <label><RequiredLabel field="company" /><select name="company" value={form.company} onChange={updateField} required><option>Delta Polymer Industries Ltd.</option><option>Bengal Flexipack Ltd.</option><option>Prime PET Solutions Ltd.</option><option>GreenCycle Plastics Ltd.</option><option>Nova Household Products</option><option>Mitra Packaging Works</option></select></label>
            <label><RequiredLabel field="locationScope" /><select name="locationScope" value={form.locationScope} onChange={updateField} required><option>All locations</option><option>Head Office</option><option>3 factories</option><option>6 factories</option></select></label>
            <label><RequiredLabel field="category" /><select name="category" value={form.category} onChange={updateField} required><option>Operations</option><option>Quality</option><option>Supply Chain</option><option>Finance</option><option>People</option><option>Technology</option></select></label>
            <label><RequiredLabel field="head" /><select name="head" value={form.head} onChange={updateField} required><option value="" disabled>Select employee</option><option>Mahmud Rahman</option><option>Nusrat Jahan</option><option>Tanvir Ahmed</option><option>Farhana Islam</option><option>Arif Chowdhury</option></select></label>
          </div>
        </section>

        <section className="company-form-section location-section">
          <header className="company-form-section-heading">
            <span>02</span>
            <div><h2>Reporting structure</h2><p>Set an optional parent and cost center</p></div>
          </header>
          <div className="company-field-grid">
            <label><RequiredLabel field="parentDepartment" /><select name="parentDepartment" value={form.parentDepartment} onChange={updateField} required><option value="" disabled>Select parent department</option><option>Production</option><option>Supply Chain</option><option>Finance &amp; Accounts</option><option>Human Resources</option></select></label>
            <label><RequiredLabel field="costCenter" /><select name="costCenter" value={form.costCenter} onChange={updateField} required><option value="" disabled>Select cost center</option><option>CC-100 · Operations</option><option>CC-200 · Commercial</option><option>CC-300 · Administration</option></select></label>
            <label className="field-span-two"><RequiredLabel field="description" /><input name="description" value={form.description} onChange={updateField} placeholder="Describe the department responsibilities" required /></label>
          </div>
        </section>

        <footer className="company-form-footer">
          <span className={draftSaved ? "is-saved" : "is-saving"}><Icon name="shield" size={14} />{draftSaved ? "Draft saved locally" : "Saving draft…"}</span>
          <div>
            <Link href="/departments" className="secondary-button"><Icon name="arrow-right" size={15} />Cancel</Link>
            <button type="submit" className="primary-button"><Icon name="check" size={16} />Create department</button>
          </div>
        </footer>
      </form>
    </section>
  );
}
