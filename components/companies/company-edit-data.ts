import type { Company } from "./companies-data";

export interface CompanyEditValues {
  legalName: string;
  companyCode: string;
  tradeName: string;
  businessType: string;
  registrationNumber: string;
  taxNumber: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export const companyEditsKey = "plasticpro-company-edits";
export const companyEditDraftsKey = "plasticpro-company-edit-drafts";

export function getInitialCompanyEdit(company: Company): CompanyEditValues {
  const isDelta = company.code === "DPI-001";
  return {
    legalName: company.name,
    companyCode: company.code,
    tradeName: isDelta ? "Delta Polymer" : company.name.replace(/\s+(Ltd\.?|Limited|Industries)$/i, ""),
    businessType: company.businessType,
    registrationNumber: isDelta ? "C-109284/2012" : "C-118420/2024",
    taxNumber: isDelta ? "342-129-8547" : "385-204-7129",
    email: isDelta ? "hello@deltapolymer.com.bd" : "contact@company.com.bd",
    phone: isDelta ? "+880 1712 345 678" : "+880 1700 000 000",
    address: isDelta ? "House 24, Road 11, Banani" : company.location,
    city: company.location,
    postalCode: isDelta ? "1213" : "1200",
  };
}

export function applyCompanyEdit(company: Company, edit?: CompanyEditValues): Company {
  if (!edit) return company;
  return {
    ...company,
    name: edit.legalName,
    sector: edit.businessType,
    businessType: edit.businessType,
    location: edit.city,
  };
}
