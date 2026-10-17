"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { hrPages } from "./hr-data";

const employees: Record<string, { name: string; department: string; role: string; location: string }> = {
  "EMP-0142": { name: "Ayesha Rahman", department: "Production Planning", role: "Senior Planner", location: "Gazipur" },
  "EMP-0128": { name: "Rakib Hasan", department: "Production", role: "Shift Supervisor", location: "Gazipur" },
  "EMP-0116": { name: "Nusrat Jahan", department: "Finance", role: "Accounts Officer", location: "Head Office" },
  "EMP-0108": { name: "Imran Hossain", department: "Maintenance", role: "Technician", location: "Gazipur" },
  "EMP-0097": { name: "Samira Ahmed", department: "Sales", role: "Key Account Officer", location: "Dhaka" },
};

const leaves: Record<string, { name: string; type: string; dates: string; duration: string }> = {
  "LV-2026-0394": { name: "Ayesha Rahman", type: "Annual leave", dates: "15–16 Oct", duration: "2 days" },
  "LV-2026-0391": { name: "Rakib Hasan", type: "Casual leave", dates: "12 Oct", duration: "1 day" },
  "LV-2026-0387": { name: "Nusrat Jahan", type: "Sick leave", dates: "09–10 Oct", duration: "2 days" },
  "LV-2026-0382": { name: "Imran Hossain", type: "Annual leave", dates: "21–23 Oct", duration: "3 days" },
};

export function HrScreen({ page, recordId }: { page: string; recordId?: string }) {
  const source = hrPages[page] ?? hrPages.dashboard;
  let config: ReferencePageConfig = source;
  if (recordId && page === "leave-approval") {
    const leave = leaves[recordId] ?? { name: "Employee", type: "Leave request", dates: "Selected dates", duration: "Pending" };
    config = {
      ...source,
      metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId, note: leave.type } : index === 1 ? { ...item, value: leave.dates, note: leave.duration } : item),
      panelTitle: `${leave.name} · ${leave.type}`,
      profile: { initials: leave.name.split(" ").map((part) => part[0]).join("").slice(0, 2), name: leave.name, note: `${leave.type} · ${leave.dates}`, tags: [leave.duration, "Approval record"] },
      facts: [["Request", recordId], ["Employee", leave.name], ["Leave type", leave.type], ["Dates", leave.dates], ["Duration", leave.duration], ["Status", "Pending decision"]],
    };
  } else if (recordId) {
    const employee = employees[recordId] ?? { name: "Employee", department: "Assigned department", role: "Team member", location: "Company location" };
    config = {
      ...source,
      metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: recordId, note: employee.name } : item),
      panelTitle: `${employee.name} · ${recordId}`,
      profile: { initials: employee.name.split(" ").map((part) => part[0]).join("").slice(0, 2), name: employee.name, note: `${employee.role} · ${employee.department} · ${employee.location}`, tags: [page.replaceAll("-", " "), "Verified"] },
      facts: [["Employee ID", recordId], ["Employee", employee.name], ["Department", employee.department], ["Designation", employee.role], ["Location", employee.location], ["Record", page.replaceAll("-", " ")]],
    };
  }
  return <ReferenceModulePage config={config} appSection="hr" />;
}
