export type DesignationStatus = "Active" | "Review" | "Inactive";

export interface Designation {
  id: number;
  initials: string;
  title: string;
  code: string;
  department: string;
  level: string;
  people: number;
  accessGroup: string;
  status: DesignationStatus;
}

const coreDesignations: Designation[] = [
  { id: 1, initials: "FM", title: "Factory Manager", code: "DSG-001", department: "Production", level: "Manager", people: 6, accessGroup: "Full access", status: "Active" },
  { id: 2, initials: "PS", title: "Production Supervisor", code: "DSG-002", department: "Production", level: "Supervisor", people: 28, accessGroup: "Operations", status: "Active" },
  { id: 3, initials: "QI", title: "Quality Inspector", code: "DSG-003", department: "Quality Assurance", level: "Officer", people: 42, accessGroup: "Quality", status: "Active" },
  { id: 4, initials: "PO", title: "Procurement Officer", code: "DSG-004", department: "Supply Chain", level: "Officer", people: 14, accessGroup: "Procurement", status: "Active" },
  { id: 5, initials: "EE", title: "Export Executive", code: "DSG-005", department: "Export Operations", level: "Executive", people: 11, accessGroup: "Export", status: "Active" },
  { id: 6, initials: "MT", title: "Machine Technician", code: "DSG-006", department: "Maintenance", level: "Technician", people: 37, accessGroup: "Maintenance", status: "Active" },
  { id: 7, initials: "FA", title: "Finance Analyst", code: "DSG-007", department: "Finance & Accounts", level: "Executive", people: 9, accessGroup: "Finance", status: "Active" },
];

const extraRows: Array<[string, string, string, number, string]> = [
  ["Plant Manager", "Production", "Manager", 5, "Full access"], ["Shift Manager", "Production", "Manager", 12, "Operations"],
  ["Production Officer", "Production", "Officer", 32, "Operations"], ["Line Leader", "Production", "Supervisor", 24, "Operations"],
  ["Process Engineer", "Engineering", "Engineer", 18, "Engineering"], ["Maintenance Engineer", "Maintenance", "Engineer", 16, "Maintenance"],
  ["Electrical Technician", "Maintenance", "Technician", 26, "Maintenance"], ["Mechanical Technician", "Maintenance", "Technician", 21, "Maintenance"],
  ["QA Manager", "Quality Assurance", "Manager", 4, "Quality"], ["QA Officer", "Quality Assurance", "Officer", 19, "Quality"],
  ["Lab Analyst", "Quality Assurance", "Executive", 15, "Quality"], ["Supply Chain Manager", "Supply Chain", "Manager", 3, "Procurement"],
  ["Buyer", "Supply Chain", "Executive", 13, "Procurement"], ["Store Officer", "Warehouse & Inventory", "Officer", 22, "Inventory"],
  ["Warehouse Supervisor", "Warehouse & Inventory", "Supervisor", 17, "Inventory"], ["Logistics Coordinator", "Supply Chain", "Executive", 12, "Logistics"],
  ["Export Manager", "Export Operations", "Manager", 3, "Export"], ["Shipping Officer", "Export Operations", "Officer", 8, "Export"],
  ["Finance Manager", "Finance & Accounts", "Manager", 2, "Finance"], ["Accountant", "Finance & Accounts", "Executive", 15, "Finance"],
  ["Accounts Officer", "Finance & Accounts", "Officer", 18, "Finance"], ["HR Manager", "Human Resources", "Manager", 2, "People"],
  ["HR Officer", "Human Resources", "Officer", 7, "People"], ["Recruiter", "Human Resources", "Executive", 5, "People"],
  ["IT Manager", "Information Technology", "Manager", 2, "IT admin"], ["System Administrator", "Information Technology", "Administrator", 6, "IT admin"],
  ["Support Engineer", "Information Technology", "Engineer", 14, "IT support"], ["Sales Manager", "Sales & Marketing", "Manager", 4, "Sales"],
  ["Sales Executive", "Sales & Marketing", "Executive", 31, "Sales"], ["Marketing Officer", "Sales & Marketing", "Officer", 10, "Marketing"],
  ["Compliance Manager", "Compliance", "Manager", 2, "Compliance"], ["Compliance Officer", "Compliance", "Officer", 8, "Compliance"],
  ["HSE Manager", "Health, Safety & Environment", "Manager", 3, "Safety"], ["Safety Officer", "Health, Safety & Environment", "Officer", 18, "Safety"],
  ["Internal Auditor", "Internal Audit", "Officer", 6, "Audit"],
];

export const initialDesignations: Designation[] = [
  ...coreDesignations,
  ...extraRows.map<Designation>(([title, department, level, people, accessGroup], index) => ({
    id: index + 8,
    initials: title.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase(),
    title,
    code: `DSG-${String(index + 8).padStart(3, "0")}`,
    department,
    level,
    people,
    accessGroup,
    status: index === extraRows.length - 1 ? "Review" : "Active",
  })),
];
