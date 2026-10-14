"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { getMachine, machineMetrics, machines, type MachineRecord } from "./machine-data";
import { Bars, InfoTiles, MachineIdentity, MachinePanel, MachinePhoto, MachineStatus, MachineSummary, MachineToolbar, PanelTitle, TableFooter } from "./machine-shared";

const alerts = [
  ["IM-11 mold clamp fault", "Critical · Narayanganj Plant", "In repair"],
  ["IM-08 preventive service", "Due 09 Oct · 4 hour window", "Scheduled"],
  ["EX-03 roller vibration", "Technician inspection requested", "Investigating"],
];

export function MachineDashboard({ notify }: { notify: Notify }) {
  return <><MachineSummary metrics={machineMetrics.dashboard} /><div className="machine-dashboard-grid"><MachinePanel><PanelTitle title="Fleet utilization" note="Operating hours by equipment category" action="View analytics" href="/machines/analytics" /><div className="planning-chart-legend"><i /><span>Available</span><i className="is-mint" /><span>Running</span></div><Bars labels={["Blow molding", "Injection", "Extrusion", "Support"]} values={[88, 82, 78, 64]} mint /></MachinePanel><MachinePanel><PanelTitle title="Priority alerts" note="Items needing machine team action" /><div className="machine-alert-list">{alerts.map(([title, note, state]) => <button type="button" onClick={() => notify(`${title} opened`)} key={title}><span className="production-record-icon"><Icon name="shield" size={16} /></span><span><strong>{title}</strong><small>{note}</small></span><b>{state}</b></button>)}</div></MachinePanel></div><MachinePanel><PanelTitle title="Active equipment" note="Live production machines and assigned output" action="View all machines" href="/machines/list" /><div className="machine-card-grid">{machines.slice(0, 4).map((machine) => <Link href={`/machines/${machine.code}`} key={machine.code}><MachinePhoto machine={machine} /><strong>{machine.code} · {machine.name}</strong><small>{machine.plant} · {machine.line}</small><span><b>{machine.product}</b><MachineStatus value={machine.status} /></span></Link>)}</div></MachinePanel></>;
}

export function MachineList({ notify }: { notify: Notify }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => machines.filter((machine) => `${machine.code} ${machine.name} ${machine.category} ${machine.plant} ${machine.product}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const open = (machine: MachineRecord) => router.push(`/machines/${machine.code}`);
  return <><MachineSummary metrics={machineMetrics.list} /><section className="company-directory-card product-directory procurement-directory machine-directory"><MachineToolbar query={query} onQuery={setQuery} notify={notify} /><div className="company-table-scroll"><table className="company-table production-table machine-table"><thead><tr><th>Machine</th><th>Category</th><th>Plant / line</th><th>Rated capacity</th><th>Current product</th><th>Status</th><th aria-label="Actions" /></tr></thead><tbody>{filtered.map((machine) => <tr key={machine.code} className="is-clickable" tabIndex={0} onClick={() => open(machine)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") open(machine); }}><td><MachineIdentity machine={machine} href={null} /></td><td>{machine.category}</td><td><strong className="machine-cell-stack">{machine.plant}<small>{machine.line}</small></strong></td><td>{machine.capacity}</td><td><div className="machine-product-cell"><img src={machine.productImage} alt="" /><span>{machine.product}</span></div></td><td><MachineStatus value={machine.status} /></td><td><button className="machine-more" type="button" aria-label={`Open ${machine.code}`} onClick={(event) => { event.stopPropagation(); open(machine); }}><Icon name="more" size={17} /></button></td></tr>)}</tbody></table></div><TableFooter shown={filtered.length} total={26} noun="machines" notify={notify} /></section></>;
}

const identityFields = [["Machine code *", "BM-05"], ["Asset number *", "AST-GZ-048"], ["Machine name *", "PET Stretch Blow Molder 5"], ["Category *", "Blow molding"], ["Manufacturer *", "TechPlast Machinery"], ["Serial number *", "TP-BM-2026-0941"]];
const factoryFields = [["Factory *", "Gazipur Plant"], ["Production line *", "Blow Molding Line 5"], ["Rated capacity *", "1,200 pcs / hour"], ["Number of cavities", "4"], ["Product family", "PET bottles"], ["Current status *", "Idle"]];
const serviceFields = [["Installation date *", "12 Oct 2026"], ["Warranty end", "11 Oct 2028"], ["PM cycle *", "30 days"], ["Power rating", "145 kW"], ["Cost center *", "CC-PROD-GZ"], ["Maintenance team", "Maintenance GZ"]];

function EditableFields({ fields, three = false }: { fields: string[][]; three?: boolean }) {
  return <div className={`company-field-grid procurement-field-grid production-field-grid ${three ? "is-three" : ""}`}>{fields.map(([label, value]) => <label key={label}><span>{label}</span>{label.includes("Category") || label.includes("Factory") || label.includes("line") || label.includes("status") || label.includes("cycle") || label.includes("team") ? <select defaultValue={value}><option>{value}</option><option>Not selected</option></select> : <input defaultValue={value} />}</label>)}</div>;
}

export function MachineForm({ edit = false, code }: { edit?: boolean; code?: string }) {
  const machine = getMachine(code);
  const first = edit ? [["Machine code *", machine.code], ["Asset number *", machine.asset], ["Machine name *", machine.name], ["Category *", machine.category], ["Manufacturer *", "TechPlast Machinery"], ["Serial number *", "TP-BM-2023-0421"]] : identityFields;
  return <div className="production-form-layout machine-form-layout"><div><MachinePanel><PanelTitle title={edit ? "Asset master" : "Machine identity"} note={edit ? "Core identification and registry information" : "Give this production asset a unique identity"} /><EditableFields fields={first} /></MachinePanel><MachinePanel><PanelTitle title={edit ? "Operating configuration" : "Factory & output"} note="Define location, capacity and production capability" /><EditableFields fields={edit ? [["Factory *", machine.plant], ["Production line *", machine.line], ["Rated capacity *", machine.capacity], ["Number of cavities", "4"], ["Product family", "PET bottles"], ["Current status *", machine.status]] : factoryFields} /></MachinePanel><MachinePanel><PanelTitle title={edit ? "Maintenance policy" : "Service setup"} note="Set preventive service and ownership defaults" /><EditableFields fields={serviceFields} /></MachinePanel></div><aside><MachinePanel><PanelTitle title="Machine photo" note="Equipment image used across operations" /><div className="machine-photo-upload"><MachinePhoto machine={machine} /><button type="button"><Icon name="document" size={15} />Replace image</button><small>PNG or JPG · maximum 5 MB</small></div></MachinePanel><MachinePanel><PanelTitle title={edit ? "Status & audit" : "Registration checklist"} /><div className="machine-checklist">{(edit ? ["Asset identity verified", "Capacity approved", "Service team assigned", "Last updated 07 Oct 2026"] : ["Identity fields prepared", "Factory fields prepared", "Service policy prepared", "Final review pending"]).map((item, index) => <span key={item} className={index === 3 && !edit ? "is-pending" : ""}><Icon name={index === 3 && !edit ? "clock" : "check"} size={14} />{item}</span>)}</div></MachinePanel></aside></div>;
}

export function MachineDetails({ code }: { code?: string }) {
  const machine = getMachine(code);
  return <><MachinePanel className="machine-detail-hero"><PanelTitle title={`${machine.code} · ${machine.name}`} note={`${machine.asset} · ${machine.category}`} /><div className="machine-detail-grid"><MachinePhoto machine={machine} className="is-hero" /><div className="machine-detail-copy"><div className="machine-detail-title"><span><h2>{machine.code} · {machine.name}</h2><p>{machine.plant} · {machine.line}</p></span><MachineStatus value={machine.status} /></div><InfoTiles items={[["Manufacturer", "TechPlast Machinery"], ["Serial number", `TP-${machine.code}-2023`], ["Installed", "12 Mar 2023"], ["Rated capacity", machine.capacity], ["Cavities", "4"], ["Supervisor", "Rahim Uddin"]]} /></div></div></MachinePanel><div className="machine-two-column"><MachinePanel><PanelTitle title="Operating snapshot" note="Current period performance" /><InfoTiles items={[["Runtime", "70 h"], ["Availability", "97.2%"], ["OEE", machine.oee], ["Downtime", "2 h"], ["Energy", "10,150 kWh"], ["Last PM", "18 Sep 2026"]]} /><div className="machine-link-row"><Link href="/machines/runtime">Runtime</Link><Link href="/machines/oee">OEE details</Link><Link href="/machines/history">Full history</Link></div></MachinePanel><MachinePanel><PanelTitle title="Current production" note="Assigned product and mold" /><div className="machine-current-product"><img src={machine.productImage} alt={machine.product} /><span><strong>{machine.product}</strong><small>{machine.productCode} · PO-PROD-2026-0148</small><b>{machine.capacity}</b></span></div><InfoTiles items={[["Current mold", "PET-500-04"], ["Order progress", "70%"], ["Accepted", "82,320 pcs"]]} /></MachinePanel></div></>;
}

const categories = [
  ["Blow molding", "8 machines", "/machines/pet-blow-molder.png", "PET and HDPE hollow products"],
  ["Injection molding", "12 machines", "/machines/injection-press.png", "Crates, containers and molded parts"],
  ["Film extrusion", "6 machines", "/machines/film-extruder.png", "Stretch and packaging films"],
  ["Utility equipment", "5 assets", "/machines/hdpe-blow-molder.png", "Compressors and support systems"],
];

export function MachineCategories() {
  return <><div className="machine-category-summary">{categories.map(([name, count, image]) => <Link href={`/machines/list?category=${encodeURIComponent(name)}`} key={name}><img src={image} alt="" /><span><strong>{name}</strong><b>{count}</b></span></Link>)}</div><MachinePanel><PanelTitle title="Machine category standards" note="Process capability and maintenance policy by category" /><div className="company-table-scroll"><table className="company-table production-compact-table machine-category-table"><thead><tr><th>Category</th><th>Process</th><th>Machines</th><th>PM cycle</th><th>Average OEE</th><th>Status</th></tr></thead><tbody>{categories.map(([name, count, , note], index) => <tr key={name}><td><strong>{name}</strong></td><td>{note}</td><td>{count}</td><td>{["30 days", "21 days", "30 days", "60 days"][index]}</td><td>{["91.8%", "87.5%", "86.8%", "93.1%"][index]}</td><td><MachineStatus value="Active" /></td></tr>)}</tbody></table></div></MachinePanel></>;
}
