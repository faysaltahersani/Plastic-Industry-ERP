export type FinancialPeriodStatus = "Closed" | "Closing" | "Open" | "Upcoming";

export interface FinancialPeriod {
  id: number;
  number: string;
  label: string;
  dateRange: string;
  entries: number | null;
  progress: number;
  status: FinancialPeriodStatus;
}

export const initialFinancialPeriods: FinancialPeriod[] = [
  { id: 1, number: "01", label: "Jul 2026", dateRange: "01 Jul – 31 Jul", entries: 12480, progress: 100, status: "Closed" },
  { id: 2, number: "02", label: "Aug 2026", dateRange: "01 Aug – 31 Aug", entries: 13204, progress: 100, status: "Closed" },
  { id: 3, number: "03", label: "Sep 2026", dateRange: "01 Sep – 30 Sep", entries: 14118, progress: 100, status: "Closing" },
  { id: 4, number: "04", label: "Oct 2026", dateRange: "01 Oct – 31 Oct", entries: 3122, progress: 29, status: "Open" },
  { id: 5, number: "05", label: "Nov 2026", dateRange: "01 Nov – 30 Nov", entries: null, progress: 0, status: "Upcoming" },
  { id: 6, number: "06", label: "Dec 2026", dateRange: "01 Dec – 31 Dec", entries: null, progress: 0, status: "Upcoming" },
  { id: 7, number: "07", label: "Jan 2027", dateRange: "01 Jan – 31 Jan", entries: null, progress: 0, status: "Upcoming" },
  { id: 8, number: "08", label: "Feb 2027", dateRange: "01 Feb – 28 Feb", entries: null, progress: 0, status: "Upcoming" },
  { id: 9, number: "09", label: "Mar 2027", dateRange: "01 Mar – 31 Mar", entries: null, progress: 0, status: "Upcoming" },
  { id: 10, number: "10", label: "Apr 2027", dateRange: "01 Apr – 30 Apr", entries: null, progress: 0, status: "Upcoming" },
  { id: 11, number: "11", label: "May 2027", dateRange: "01 May – 31 May", entries: null, progress: 0, status: "Upcoming" },
  { id: 12, number: "12", label: "Jun 2027", dateRange: "01 Jun – 30 Jun", entries: null, progress: 0, status: "Upcoming" },
];
