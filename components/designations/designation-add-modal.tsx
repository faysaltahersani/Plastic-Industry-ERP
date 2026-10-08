"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import type { Designation } from "./designations-data";

export function DesignationAddModal({ onClose, onCreate }: { onClose: () => void; onCreate: (designation: Omit<Designation, "id">) => void }) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("DSG-043");
  const [department, setDepartment] = useState("Production");
  const [level, setLevel] = useState("Officer");
  const [accessGroup, setAccessGroup] = useState("Operations");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const initials = title.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    onCreate({ initials, title: title.trim(), code: code.trim().toUpperCase(), department, level, people: 0, accessGroup, status: "Active" });
  };

  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}><section className="company-modal designation-modal" role="dialog" aria-modal="true" aria-labelledby="add-designation-title"><header><div><p>Job structure</p><h2 id="add-designation-title">Add designation</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close add designation dialog"><Icon name="close" size={19} /></button></header><form onSubmit={submit}><div className="modal-field-grid"><label>Job title<input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Senior Process Engineer" required /></label><label>Designation code<input value={code} onChange={(event) => setCode(event.target.value)} required /></label><label>Department<select value={department} onChange={(event) => setDepartment(event.target.value)}><option>Production</option><option>Quality Assurance</option><option>Supply Chain</option><option>Finance &amp; Accounts</option><option>Human Resources</option></select></label><label>Job level<select value={level} onChange={(event) => setLevel(event.target.value)}><option>Manager</option><option>Supervisor</option><option>Officer</option><option>Executive</option><option>Technician</option></select></label><label>Access group<select value={accessGroup} onChange={(event) => setAccessGroup(event.target.value)}><option>Operations</option><option>Quality</option><option>Procurement</option><option>Finance</option><option>Full access</option></select></label></div><footer><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button"><Icon name="plus" size={17} />Add designation</button></footer></form></section></div>;
}
