export type FactoryStatus = "Operational" | "Maintenance" | "Inactive";

export interface Factory {
  id: number;
  initials: string;
  name: string;
  code: string;
  company: string;
  process: string;
  location: string;
  capacity: string;
  utilization: number;
  status: FactoryStatus;
}

export const addedFactoriesKey = "plasticpro-added-factories";

export const initialFactories: Factory[] = [
  { id: 1, initials: "DI", name: "Delta Injection Plant", code: "FAC-001", company: "Delta Polymer Industries Ltd.", process: "Injection molding", location: "Gazipur", capacity: "24 machines", utilization: 78, status: "Operational" },
  { id: 2, initials: "DE", name: "Delta Extrusion Unit", code: "FAC-002", company: "Delta Polymer Industries Ltd.", process: "Extrusion", location: "Gazipur", capacity: "12 lines", utilization: 84, status: "Operational" },
  { id: 3, initials: "DB", name: "Delta Blow Molding Plant", code: "FAC-003", company: "Delta Polymer Industries Ltd.", process: "Blow molding", location: "Narayanganj", capacity: "16 machines", utilization: 71, status: "Operational" },
  { id: 4, initials: "BF", name: "Bengal Flexible Packaging", code: "FAC-004", company: "Bengal Flexipack Ltd.", process: "Film + printing", location: "Gazipur", capacity: "9 lines", utilization: 81, status: "Operational" },
  { id: 5, initials: "PP", name: "Prime PET Plant", code: "FAC-005", company: "Prime PET Solutions Ltd.", process: "PET preforms", location: "Narayanganj", capacity: "18 machines", utilization: 76, status: "Operational" },
  { id: 6, initials: "GR", name: "GreenCycle Recycling Plant", code: "FAC-006", company: "GreenCycle Plastics Ltd.", process: "Recycling", location: "Chattogram", capacity: "6 lines", utilization: 64, status: "Maintenance" },
  { id: 7, initials: "NH", name: "Nova Homeware Plant", code: "FAC-007", company: "Nova Household Products", process: "Injection molding", location: "Cumilla", capacity: "14 machines", utilization: 69, status: "Operational" },
  { id: 8, initials: "MP", name: "Mitra Packaging Works", code: "FAC-008", company: "Mitra Packaging Works", process: "Packaging", location: "Gazipur", capacity: "8 lines", utilization: 78, status: "Operational" },
  { id: 9, initials: "EP", name: "Eastern Compounding Unit", code: "FAC-009", company: "Eastern Polymer Trading", process: "Compounding", location: "Dhaka", capacity: "5 lines", utilization: 79, status: "Operational" },
  { id: 10, initials: "BP", name: "Bay Resin Processing Plant", code: "FAC-010", company: "Bay Polychem Limited", process: "Resin processing", location: "Chattogram", capacity: "7 lines", utilization: 80, status: "Operational" },
  { id: 11, initials: "DP", name: "Delta Finishing Unit", code: "FAC-011", company: "Delta Polymer Industries Ltd.", process: "Finishing", location: "Dhaka", capacity: "10 lines", utilization: 67, status: "Inactive" },
];
