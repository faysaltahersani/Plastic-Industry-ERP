export type DepartmentStatus = "Active" | "Review" | "Inactive";
export type DepartmentLocation = "Site department" | "Corporate team";

export interface Department {
  id: number;
  initials: string;
  name: string;
  description: string;
  code: string;
  functionName: string;
  scope: string;
  employees: number;
  head: string;
  status: DepartmentStatus;
  locationType: DepartmentLocation;
  company: string;
}

export const addedDepartmentsKey = "plasticpro-added-departments";

export const initialDepartments: Department[] = [
  { id: 1, initials: "P", name: "Production", description: "Factory operations", code: "DEP-001", functionName: "Factory operations", scope: "3 factories", employees: 426, head: "Mahmud Rahman", status: "Active", locationType: "Site department", company: "Delta Polymer Industries Ltd." },
  { id: 2, initials: "QA", name: "Quality Assurance", description: "Product & material quality", code: "DEP-002", functionName: "Product & material quality", scope: "3 factories", employees: 86, head: "Nusrat Jahan", status: "Active", locationType: "Site department", company: "Delta Polymer Industries Ltd." },
  { id: 3, initials: "SC", name: "Supply Chain", description: "Procurement and logistics", code: "DEP-003", functionName: "Procurement and logistics", scope: "Head Office", employees: 63, head: "Tanvir Ahmed", status: "Active", locationType: "Corporate team", company: "Delta Polymer Industries Ltd." },
  { id: 4, initials: "EO", name: "Export Operations", description: "International shipments", code: "DEP-004", functionName: "International shipments", scope: "Head Office", employees: 28, head: "Farhana Islam", status: "Active", locationType: "Corporate team", company: "Delta Polymer Industries Ltd." },
  { id: 5, initials: "F&", name: "Finance & Accounts", description: "Financial control", code: "DEP-005", functionName: "Financial control", scope: "Head Office", employees: 34, head: "Arif Chowdhury", status: "Active", locationType: "Corporate team", company: "Delta Polymer Industries Ltd." },
  { id: 6, initials: "HR", name: "Human Resources", description: "People operations", code: "DEP-006", functionName: "People operations", scope: "Head Office", employees: 19, head: "Samia Akter", status: "Active", locationType: "Corporate team", company: "Delta Polymer Industries Ltd." },
  { id: 7, initials: "M", name: "Maintenance", description: "Assets and utilities", code: "DEP-007", functionName: "Assets and utilities", scope: "3 factories", employees: 54, head: "Imran Hossain", status: "Active", locationType: "Site department", company: "Delta Polymer Industries Ltd." },
  { id: 8, initials: "EN", name: "Engineering", description: "Plant engineering", code: "DEP-008", functionName: "Plant engineering", scope: "6 factories", employees: 312, head: "Shakil Ahmed", status: "Active", locationType: "Site department", company: "Bengal Flexipack Ltd." },
  { id: 9, initials: "SM", name: "Sales & Marketing", description: "Commercial growth", code: "DEP-009", functionName: "Sales and marketing", scope: "All companies", employees: 280, head: "Rafiq Hasan", status: "Active", locationType: "Corporate team", company: "All companies" },
  { id: 10, initials: "WI", name: "Warehouse & Inventory", description: "Storage operations", code: "DEP-010", functionName: "Inventory control", scope: "7 locations", employees: 265, head: "Jamal Uddin", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 11, initials: "PR", name: "Procurement", description: "Strategic sourcing", code: "DEP-011", functionName: "Procurement", scope: "Head Office", employees: 180, head: "Rina Sultana", status: "Active", locationType: "Corporate team", company: "All companies" },
  { id: 12, initials: "PL", name: "Production Planning", description: "Capacity planning", code: "DEP-012", functionName: "Production planning", scope: "6 factories", employees: 195, head: "Sohel Rana", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 13, initials: "RD", name: "Research & Development", description: "Product innovation", code: "DEP-013", functionName: "Product development", scope: "3 factories", employees: 142, head: "Tahmina Islam", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 14, initials: "IT", name: "Information Technology", description: "Systems and support", code: "DEP-014", functionName: "Technology operations", scope: "All locations", employees: 116, head: "Mehedi Karim", status: "Active", locationType: "Corporate team", company: "All companies" },
  { id: 15, initials: "CO", name: "Compliance", description: "Regulatory controls", code: "DEP-015", functionName: "Compliance", scope: "All companies", employees: 74, head: "Nadia Khan", status: "Active", locationType: "Corporate team", company: "All companies" },
  { id: 16, initials: "HS", name: "Health, Safety & Environment", description: "Workplace safety", code: "DEP-016", functionName: "HSE operations", scope: "6 factories", employees: 88, head: "Kabir Hossain", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 17, initials: "AD", name: "Administration", description: "Office services", code: "DEP-017", functionName: "Administration", scope: "Head Office", employees: 62, head: "Mita Rahman", status: "Active", locationType: "Corporate team", company: "All companies" },
  { id: 18, initials: "CS", name: "Customer Service", description: "Customer operations", code: "DEP-018", functionName: "Customer support", scope: "All locations", employees: 96, head: "Sabbir Ali", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 19, initials: "CM", name: "Commercial", description: "Business operations", code: "DEP-019", functionName: "Commercial operations", scope: "All companies", employees: 154, head: "Rashed Ahmed", status: "Active", locationType: "Corporate team", company: "All companies" },
  { id: 20, initials: "PK", name: "Packaging", description: "Packing operations", code: "DEP-020", functionName: "Packaging operations", scope: "5 factories", employees: 210, head: "Alamgir Kabir", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 21, initials: "TM", name: "Tooling & Molds", description: "Mold management", code: "DEP-021", functionName: "Tooling operations", scope: "4 factories", employees: 128, head: "Mizanur Rahman", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 22, initials: "UT", name: "Utilities", description: "Energy and utilities", code: "DEP-022", functionName: "Utility operations", scope: "6 factories", employees: 77, head: "Aminul Islam", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 23, initials: "SE", name: "Security", description: "Site security", code: "DEP-023", functionName: "Security operations", scope: "7 locations", employees: 68, head: "Harun Mia", status: "Active", locationType: "Site department", company: "All companies" },
  { id: 24, initials: "IA", name: "Internal Audit", description: "Audit and assurance", code: "DEP-024", functionName: "Internal audit", scope: "All companies", employees: 61, head: "Salma Begum", status: "Review", locationType: "Site department", company: "All companies" },
];
