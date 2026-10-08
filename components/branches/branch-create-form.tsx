"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { addedBranchesKey, type Branch } from "./branches-data";

interface BranchFormState {
  parentCompany: string;
  branchName: string;
  branchCode: string;
  branchType: string;
  openingDate: string;
  branchManager: string;
  division: string;
  district: string;
  address: string;
  phone: string;
  email: string;
}

const branchDraftKey = "plasticpro-branch-draft";
const initialForm: BranchFormState = {
  parentCompany: "Delta Polymer Industries Ltd.",
  branchName: "",
  branchCode: "BR-019",
  branchType: "Sales office",
  openingDate: "",
  branchManager: "",
  division: "",
  district: "",
  address: "",
  phone: "+880",
  email: "branch@company.com",
};

const labels: Record<keyof BranchFormState, string> = {
  parentCompany: "Parent company",
  branchName: "Branch name",
  branchCode: "Branch code",
  branchType: "Branch type",
  openingDate: "Opening date",
  branchManager: "Branch manager",
  division: "Division",
  district: "District",
  address: "Address line",
  phone: "Phone number",
  email: "Email address",
};

function RequiredLabel({ field }: { field: keyof BranchFormState }) {
  return <span className="field-label">{labels[field]} <i aria-hidden="true">*</i></span>;
}

export function BranchCreateForm({ notify }: { notify: Notify }) {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [draftReady, setDraftReady] = useState(false);
  const [draftSaved, setDraftSaved] = useState(true);

  useEffect(() => {
    try {
      const draft = JSON.parse(window.localStorage.getItem(branchDraftKey) ?? "null") as Partial<BranchFormState> | null;
      if (draft) setForm((current) => ({ ...current, ...draft }));
    } catch {
      window.localStorage.removeItem(branchDraftKey);
    } finally {
      setDraftReady(true);
    }
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    setDraftSaved(false);
    const timer = window.setTimeout(() => {
      window.localStorage.setItem(branchDraftKey, JSON.stringify(form));
      setDraftSaved(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [draftReady, form]);

  const updateField = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof BranchFormState;
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const initials = form.branchName.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    const newBranch: Branch = {
      id: Date.now(),
      initials,
      name: form.branchName,
      organization: form.parentCompany.replace(/\s+(Ltd\.?|Limited)$/i, ""),
      company: form.parentCompany,
      code: form.branchCode.toUpperCase(),
      location: form.district,
      type: form.branchType,
      staff: 0,
      status: "Review",
    };

    try {
      const saved = JSON.parse(window.localStorage.getItem(addedBranchesKey) ?? "[]") as Branch[];
      window.localStorage.setItem(addedBranchesKey, JSON.stringify([...(Array.isArray(saved) ? saved : []), newBranch]));
      window.localStorage.removeItem(branchDraftKey);
    } catch {
      window.localStorage.setItem(addedBranchesKey, JSON.stringify([newBranch]));
    }
    notify(`${form.branchName} created successfully`);
    router.push("/branches");
  };

  return (
    <section className="company-form-panel">
      <ol className="company-form-progress" aria-label="Branch setup progress">
        <li className="is-complete"><span>01</span><strong>Basic details</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li className="is-complete"><span>02</span><strong>Location &amp; setup</strong></li>
        <li className="progress-connector" aria-hidden="true" />
        <li><span>03</span><strong>Review &amp; save</strong></li>
      </ol>

      <form id="branch-create-form" onSubmit={submit}>
        <section className="company-form-section">
          <header className="company-form-section-heading">
            <span>01</span>
            <div><h2>Branch information</h2><p>Identify the location and its role</p></div>
          </header>
          <div className="company-field-grid">
            <label><RequiredLabel field="parentCompany" /><select name="parentCompany" value={form.parentCompany} onChange={updateField} required><option>Delta Polymer Industries Ltd.</option><option>Bengal Flexipack Ltd.</option><option>Prime PET Solutions Ltd.</option><option>GreenCycle Plastics Ltd.</option></select></label>
            <label><RequiredLabel field="branchName" /><input name="branchName" value={form.branchName} onChange={updateField} placeholder="e.g. Sylhet Sales Office" required /></label>
            <label><RequiredLabel field="branchCode" /><input name="branchCode" value={form.branchCode} onChange={updateField} required /></label>
            <label><RequiredLabel field="branchType" /><select name="branchType" value={form.branchType} onChange={updateField} required><option>Sales office</option><option>Corporate</option><option>Factory office</option><option>Export office</option><option>Regional office</option></select></label>
            <label><RequiredLabel field="openingDate" /><input name="openingDate" value={form.openingDate} onChange={updateField} placeholder="DD / MM / YYYY" inputMode="numeric" required /></label>
            <label><RequiredLabel field="branchManager" /><select name="branchManager" value={form.branchManager} onChange={updateField} required><option value="" disabled>Select employee</option><option>Shafiqur Rahman</option><option>Mahmud Hasan</option><option>Nusrat Jahan</option></select></label>
          </div>
        </section>

        <section className="company-form-section location-section">
          <header className="company-form-section-heading">
            <span>02</span>
            <div><h2>Location &amp; contact</h2><p>Address and primary branch contact</p></div>
          </header>
          <div className="company-field-grid">
            <label><RequiredLabel field="division" /><select name="division" value={form.division} onChange={updateField} required><option value="" disabled>Select division</option><option>Dhaka</option><option>Chattogram</option><option>Rajshahi</option><option>Khulna</option><option>Sylhet</option></select></label>
            <label><RequiredLabel field="district" /><select name="district" value={form.district} onChange={updateField} required><option value="" disabled>Select district</option><option>Dhaka</option><option>Gazipur</option><option>Narayanganj</option><option>Chattogram</option><option>Sylhet</option></select></label>
            <label className="field-span-two"><RequiredLabel field="address" /><input name="address" value={form.address} onChange={updateField} placeholder="Street address and landmark" required /></label>
            <label><RequiredLabel field="phone" /><input type="tel" name="phone" value={form.phone} onChange={updateField} required /></label>
            <label><RequiredLabel field="email" /><input type="email" name="email" value={form.email} onChange={updateField} required /></label>
          </div>
        </section>

        <footer className="company-form-footer">
          <span className={draftSaved ? "is-saved" : "is-saving"}><Icon name="shield" size={14} />{draftSaved ? "Draft saved locally" : "Saving draft…"}</span>
          <div>
            <Link href="/branches" className="secondary-button"><Icon name="arrow-right" size={15} />Cancel</Link>
            <button type="submit" className="primary-button"><Icon name="check" size={16} />Create branch</button>
          </div>
        </footer>
      </form>
    </section>
  );
}
