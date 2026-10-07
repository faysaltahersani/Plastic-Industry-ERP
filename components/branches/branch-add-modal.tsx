"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import type { Branch } from "./branches-data";

export function BranchAddModal({ onClose, onAdd }: { onClose: () => void; onAdd: (branch: Branch) => void }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("BR-019");
  const [company, setCompany] = useState("Delta Polymer Industries Ltd.");
  const [location, setLocation] = useState("Dhaka");
  const [type, setType] = useState("Corporate");
  const [staff, setStaff] = useState("1");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    onAdd({ id: Date.now(), initials, name, organization: company.replace(/\s+(Ltd\.?|Limited)$/i, ""), company, code: code.toUpperCase(), location, type, staff: Number(staff), status: "Active" });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="company-modal" role="dialog" aria-modal="true" aria-labelledby="add-branch-title">
        <header><div><p>Organization / Branches</p><h2 id="add-branch-title">Add branch</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close add branch"><Icon name="close" size={18} /></button></header>
        <form onSubmit={submit}>
          <label>Branch name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Dhaka Sales Office" autoFocus required /></label>
          <div className="modal-field-grid">
            <label>Branch code<input value={code} onChange={(event) => setCode(event.target.value)} required /></label>
            <label>Staff<input type="number" min="1" value={staff} onChange={(event) => setStaff(event.target.value)} required /></label>
          </div>
          <label>Company<select value={company} onChange={(event) => setCompany(event.target.value)}><option>Delta Polymer Industries Ltd.</option><option>Bengal Flexipack Ltd.</option><option>Prime PET Solutions Ltd.</option><option>GreenCycle Plastics Ltd.</option></select></label>
          <div className="modal-field-grid">
            <label>Location<select value={location} onChange={(event) => setLocation(event.target.value)}><option>Dhaka</option><option>Gazipur</option><option>Narayanganj</option><option>Chattogram</option></select></label>
            <label>Branch type<select value={type} onChange={(event) => setType(event.target.value)}><option>Corporate</option><option>Factory office</option><option>Sales office</option><option>Regional office</option></select></label>
          </div>
          <footer><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button"><Icon name="plus" size={16} />Add branch</button></footer>
        </form>
      </section>
    </div>
  );
}
