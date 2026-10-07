export type CompanyStatus = "Active" | "Review" | "Inactive";

export interface Company {
  id: number;
  initials: string;
  name: string;
  sector: string;
  code: string;
  businessType: string;
  location: string;
  factories: number;
  employees: number;
  status: CompanyStatus;
}

export const initialCompanies: Company[] = [
  { id: 1, initials: "DP", name: "Delta Polymer Industries Ltd.", sector: "Manufacturing + Export", code: "DPI-001", businessType: "Manufacturing + Export", location: "Dhaka", factories: 3, employees: 1248, status: "Active" },
  { id: 2, initials: "BF", name: "Bengal Flexipack Ltd.", sector: "Flexible packaging", code: "BFL-002", businessType: "Flexible packaging", location: "Gazipur", factories: 2, employees: 862, status: "Active" },
  { id: 3, initials: "PP", name: "Prime PET Solutions Ltd.", sector: "PET bottles & preforms", code: "PPS-003", businessType: "PET bottles & preforms", location: "Narayanganj", factories: 1, employees: 416, status: "Active" },
  { id: 4, initials: "GP", name: "GreenCycle Plastics Ltd.", sector: "Recycling + Trading", code: "GCP-004", businessType: "Recycling + Trading", location: "Chattogram", factories: 1, employees: 285, status: "Active" },
  { id: 5, initials: "EP", name: "Eastern Polymer Trading", sector: "Import + Distribution", code: "EPT-005", businessType: "Import + Distribution", location: "Dhaka", factories: 0, employees: 172, status: "Active" },
  { id: 6, initials: "NH", name: "Nova Household Products", sector: "Injection molding", code: "NHP-006", businessType: "Injection molding", location: "Cumilla", factories: 1, employees: 338, status: "Review" },
  { id: 7, initials: "BP", name: "Bay Polychem Limited", sector: "Resin importer", code: "BPL-007", businessType: "Resin importer", location: "Chattogram", factories: 0, employees: 94, status: "Active" },
  { id: 8, initials: "MP", name: "Mitra Packaging Works", sector: "Packaging", code: "MPW-008", businessType: "Packaging", location: "Gazipur", factories: 1, employees: 206, status: "Inactive" },
];
