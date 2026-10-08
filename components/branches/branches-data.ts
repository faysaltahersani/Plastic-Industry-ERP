import type { CompanyStatus } from "@/components/companies/companies-data";

export interface Branch {
  id: number;
  initials: string;
  name: string;
  organization: string;
  company: string;
  code: string;
  location: string;
  type: string;
  staff: number;
  status: CompanyStatus;
}

export const addedBranchesKey = "plasticpro-added-branches";

export const initialBranches: Branch[] = [
  { id: 1, initials: "HO", name: "Head Office", organization: "Delta Polymer Industries", company: "Delta Polymer Industries Ltd.", code: "BR-001", location: "Dhaka", type: "Corporate", staff: 48, status: "Active" },
  { id: 2, initials: "GP", name: "Gazipur Plant Office", organization: "Delta Polymer Industries", company: "Delta Polymer Industries Ltd.", code: "BR-002", location: "Gazipur", type: "Factory office", staff: 172, status: "Active" },
  { id: 3, initials: "CE", name: "Chattogram Export Office", organization: "Delta Polymer Industries", company: "Delta Polymer Industries Ltd.", code: "BR-003", location: "Chattogram", type: "Export office", staff: 24, status: "Active" },
  { id: 4, initials: "NS", name: "Narayanganj Sales Hub", organization: "Bengal Flexipack", company: "Bengal Flexipack Ltd.", code: "BR-004", location: "Narayanganj", type: "Sales office", staff: 31, status: "Active" },
  { id: 5, initials: "BH", name: "Bengal Head Office", organization: "Bengal Flexipack", company: "Bengal Flexipack Ltd.", code: "BR-005", location: "Dhaka", type: "Corporate", staff: 42, status: "Active" },
  { id: 6, initials: "PP", name: "Prime PET Factory Office", organization: "Prime PET Solutions", company: "Prime PET Solutions Ltd.", code: "BR-006", location: "Narayanganj", type: "Factory office", staff: 67, status: "Active" },
  { id: 7, initials: "GP", name: "GreenCycle Port Office", organization: "GreenCycle Plastics", company: "GreenCycle Plastics Ltd.", code: "BR-007", location: "Chattogram", type: "Import office", staff: 18, status: "Review" },
  { id: 8, initials: "EP", name: "Eastern Distribution Office", organization: "Eastern Polymer Trading", company: "Eastern Polymer Trading", code: "BR-008", location: "Dhaka", type: "Regional office", staff: 29, status: "Active" },
  { id: 9, initials: "NF", name: "Nova Factory Office", organization: "Nova Household Products", company: "Nova Household Products", code: "BR-009", location: "Cumilla", type: "Factory office", staff: 84, status: "Active" },
  { id: 10, initials: "BP", name: "Bay Port Liaison", organization: "Bay Polychem", company: "Bay Polychem Limited", code: "BR-010", location: "Chattogram", type: "Import office", staff: 16, status: "Active" },
  { id: 11, initials: "MP", name: "Mitra Packaging Plant", organization: "Mitra Packaging", company: "Mitra Packaging Works", code: "BR-011", location: "Gazipur", type: "Factory office", staff: 73, status: "Active" },
  { id: 12, initials: "DP", name: "Dhaka Production Office", organization: "Delta Polymer Industries", company: "Delta Polymer Industries Ltd.", code: "BR-012", location: "Dhaka", type: "Factory office", staff: 96, status: "Active" },
  { id: 13, initials: "BP", name: "Bengal Production Unit", organization: "Bengal Flexipack", company: "Bengal Flexipack Ltd.", code: "BR-013", location: "Gazipur", type: "Factory office", staff: 108, status: "Active" },
  { id: 14, initials: "PS", name: "Prime Sales Office", organization: "Prime PET Solutions", company: "Prime PET Solutions Ltd.", code: "BR-014", location: "Dhaka", type: "Sales office", staff: 22, status: "Active" },
  { id: 15, initials: "GC", name: "GreenCycle Recovery Plant", organization: "GreenCycle Plastics", company: "GreenCycle Plastics Ltd.", code: "BR-015", location: "Chattogram", type: "Factory office", staff: 61, status: "Active" },
  { id: 16, initials: "EP", name: "Eastern Regional Office", organization: "Eastern Polymer Trading", company: "Eastern Polymer Trading", code: "BR-016", location: "Rajshahi", type: "Regional office", staff: 14, status: "Active" },
  { id: 17, initials: "NH", name: "Nova Sales Hub", organization: "Nova Household Products", company: "Nova Household Products", code: "BR-017", location: "Sylhet", type: "Sales office", staff: 19, status: "Review" },
  { id: 18, initials: "MF", name: "Mitra Finishing Office", organization: "Mitra Packaging", company: "Mitra Packaging Works", code: "BR-018", location: "Gazipur", type: "Factory office", staff: 44, status: "Active" },
];
