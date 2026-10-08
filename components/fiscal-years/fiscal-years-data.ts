export type FiscalYearStatus = "Current" | "Closed";

export interface FiscalYear {
  id: number;
  label: string;
  company: string;
  startDate: string;
  endDate: string;
  periods: number;
  status: FiscalYearStatus;
}

export const initialFiscalYears: FiscalYear[] = [
  { id: 1, label: "FY 2026–27", company: "Delta Polymer Industries Ltd.", startDate: "01 Jul 2026", endDate: "30 Jun 2027", periods: 12, status: "Current" },
  { id: 2, label: "FY 2025–26", company: "Delta Polymer Industries Ltd.", startDate: "01 Jul 2025", endDate: "30 Jun 2026", periods: 12, status: "Closed" },
  { id: 3, label: "FY 2026–27", company: "Bengal Flexipack Ltd.", startDate: "01 Jul 2026", endDate: "30 Jun 2027", periods: 12, status: "Current" },
];

export const fiscalMonths = [
  { month: "Jul", status: "Closed", tone: "closed" },
  { month: "Aug", status: "Closed", tone: "closed" },
  { month: "Sep", status: "Closing", tone: "closing" },
  { month: "Oct", status: "Open · Current", tone: "current" },
  { month: "Nov", status: "Upcoming", tone: "upcoming" },
  { month: "Dec", status: "Upcoming", tone: "upcoming" },
  { month: "Jan", status: "Upcoming", tone: "upcoming" },
  { month: "Feb", status: "Upcoming", tone: "upcoming" },
  { month: "Mar", status: "Upcoming", tone: "upcoming" },
  { month: "Apr", status: "Upcoming", tone: "upcoming" },
  { month: "May", status: "Upcoming", tone: "upcoming" },
  { month: "Jun", status: "Upcoming", tone: "upcoming" },
] as const;
