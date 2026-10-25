"use client";

import { ReferenceModulePage } from "@/components/reference-module/reference-page";
import type { ReferencePageConfig } from "@/components/reference-module/reference-types";
import { safeDecodeURIComponent } from "@/lib/security/uri";
import { exportPages } from "./export-data";

const recordBuyerNames: Record<string, string> = {
  "EO-2026-0074": "BlueWave Trading LLC", "EO-2026-0068": "Harbor Retail FZE", "EO-2026-0064": "GulfPack FZE", "EO-2026-0061": "Northstar Foods",
  "BUY-0042": "BlueWave Trading LLC", "BUY-0028": "Harbor Retail FZE", "BUY-0031": "GulfPack FZE", "BUY-0045": "Eastline Trade LLC",
  "LC-2026-0348": "BlueWave Trading LLC", "LC-2026-0339": "Harbor Retail FZE", "LC-2026-0328": "GulfPack FZE",
  "SHP-2026-0074": "BlueWave Trading LLC", "SHP-2026-0068": "Harbor Retail FZE", "SHP-2026-0064": "GulfPack FZE", "SHP-2026-0061": "Northstar Foods",
  "CAXU-742183-4": "BlueWave Trading LLC", "TGHU-516820-3": "Harbor Retail FZE", "MSCU-428153-6": "GulfPack FZE", "FSCU-391204-1": "Northstar Foods",
  "BOOK-2026-118": "BlueWave Trading LLC", "BOOK-2026-112": "Harbor Retail FZE", "BOOK-2026-106": "GulfPack FZE",
};

const recordProducts: Record<string, { name: string; note: string; value: string }> = {
  "EO-2026-0074": { name: "PET Preform 28 mm", note: "FG-PET-PF28 · 500 cartons", value: "500,000 pcs" },
  "EO-2026-0068": { name: "PET Bottle 500 ml", note: "FG-PET-500 · clear PET", value: "350,000 pcs" },
  "EO-2026-0064": { name: "HDPE Chemical Can 5 L", note: "FG-HDPE-5L · natural HDPE", value: "150,000 pcs" },
  "EO-2026-0061": { name: "Food Container 750 ml", note: "FG-PP-750 · clear PP", value: "240,000 pcs" },
  "CAXU-742183-4": { name: "PET Preform 28 mm", note: "FG-PET-PF28 · 500 cartons", value: "500 cartons" },
  "TGHU-516820-3": { name: "Blue Industrial Crate", note: "FG-PP-CRATE · stackable", value: "13,800 kg" },
  "MSCU-428153-6": { name: "HDPE Chemical Can 5 L", note: "FG-HDPE-5L · natural HDPE", value: "9,600 kg" },
  "FSCU-391204-1": { name: "Food Container 750 ml", note: "FG-PP-750 · clear PP", value: "12,400 kg" },
};

interface ExportDetailOverride {
  metricValues: [string, string, string, string];
  metricNotes: [string, string, string, string];
  panelTitle: string;
  facts: Array<[string, string]>;
}

const exportDetailRecords: Record<string, Record<string, ExportDetailOverride>> = {
  "order-details": {
    "EO-2026-0074": { metricValues: ["EO-2026-0074", "USD 60,000", "1 × 40’ HC", "18 Oct"], metricNotes: ["BlueWave Trading", "500k preforms", "Reserved", "Chattogram"], panelTitle: "EO-2026-0074 · BlueWave buyer commitment", facts: [["Buyer", "BlueWave Trading LLC"], ["Contract", "SC-2026-0074"], ["Product", "PET Preform 28 mm"], ["Quantity", "500,000 pcs"], ["Incoterm", "FOB Chattogram"], ["Payment", "LC at sight"]] },
    "EO-2026-0068": { metricValues: ["EO-2026-0068", "USD 42,000", "1 × 40’ HC", "12 Oct"], metricNotes: ["Harbor Retail", "350k bottles", "At port", "Chattogram"], panelTitle: "EO-2026-0068 · Harbor buyer commitment", facts: [["Buyer", "Harbor Retail FZE"], ["Contract", "SC-2026-0068"], ["Product", "PET Bottle 500 ml"], ["Quantity", "350,000 pcs"], ["Incoterm", "FOB Chattogram"], ["Payment", "Documents"]] },
    "EO-2026-0064": { metricValues: ["EO-2026-0064", "USD 74,500", "1 × 20’ GP", "08 Oct"], metricNotes: ["GulfPack FZE", "150k cans", "In transit", "Chattogram"], panelTitle: "EO-2026-0064 · GulfPack buyer commitment", facts: [["Buyer", "GulfPack FZE"], ["Contract", "SC-2026-0064"], ["Product", "HDPE Chemical Can 5 L"], ["Quantity", "150,000 pcs"], ["Incoterm", "FOB Chattogram"], ["Payment", "LC at sight"]] },
    "EO-2026-0061": { metricValues: ["EO-2026-0061", "USD 38,200", "1 × 40’ HC", "02 Oct"], metricNotes: ["Northstar Foods", "240k containers", "On water", "Chattogram"], panelTitle: "EO-2026-0061 · Northstar buyer commitment", facts: [["Buyer", "Northstar Foods"], ["Contract", "SC-2026-0061"], ["Product", "Food Container 750 ml"], ["Quantity", "240,000 pcs"], ["Incoterm", "FOB Chattogram"], ["Payment", "TT"]] },
  },
  "buyer-details": {
    "BUY-0042": { metricValues: ["BUY-0042", "UAE", "USD 218k", "USD 60k"], metricNotes: ["BlueWave Trading", "Jebel Ali", "Six shipments", "EO-2026-0074"], panelTitle: "BlueWave Trading LLC · buyer profile", facts: [["Account code", "BUY-0042"], ["Country", "United Arab Emirates"], ["Primary contact", "Omar Rahman"], ["Payment", "LC at sight"], ["Credit exposure", "USD 74k"], ["Status", "Verified"]] },
    "BUY-0028": { metricValues: ["BUY-0028", "UAE", "USD 162k", "USD 42k"], metricNotes: ["Harbor Retail FZE", "Dubai", "Four shipments", "EO-2026-0068"], panelTitle: "Harbor Retail FZE · buyer profile", facts: [["Account code", "BUY-0028"], ["Country", "United Arab Emirates"], ["Primary contact", "Farhana Akter"], ["Payment", "Documents"], ["Credit exposure", "USD 62k"], ["Status", "Verified"]] },
    "BUY-0031": { metricValues: ["BUY-0031", "Saudi Arabia", "USD 204k", "USD 74.5k"], metricNotes: ["GulfPack FZE", "Dammam", "Five shipments", "EO-2026-0064"], panelTitle: "GulfPack FZE · buyer profile", facts: [["Account code", "BUY-0031"], ["Country", "Saudi Arabia"], ["Primary contact", "N. Rahman"], ["Payment", "LC at sight"], ["Credit exposure", "USD 82k"], ["Status", "Verified"]] },
    "BUY-0045": { metricValues: ["BUY-0045", "Malaysia", "USD 96k", "USD 42k"], metricNotes: ["Eastline Trade LLC", "Kuala Lumpur", "Two shipments", "Open review"], panelTitle: "Eastline Trade LLC · buyer profile", facts: [["Account code", "BUY-0045"], ["Country", "Malaysia"], ["Primary contact", "Farhana Akter"], ["Payment", "Documents"], ["Credit exposure", "USD 42k"], ["Status", "Review"]] },
  },
  "lc-details": {
    "LC-2026-0348": { metricValues: ["LC-2026-0348", "USD 60,000", "18 Oct", "2"], metricNotes: ["BlueWave Trading", "At sight", "Jebel Ali", "Wording gaps"], panelTitle: "LC-2026-0348 · BlueWave documentary credit", facts: [["Issuing bank", "Nomination Bank"], ["Beneficiary", "PlasticPro Industries"], ["Expiry", "31 Oct 2026"], ["Latest shipment", "18 Oct"], ["Tolerance", "+/− 5%"], ["Status", "Amendment review"]] },
    "LC-2026-0339": { metricValues: ["LC-2026-0339", "USD 42,000", "12 Oct", "0"], metricNotes: ["Harbor Retail", "At sight", "Dubai", "Clean review"], panelTitle: "LC-2026-0339 · Harbor documentary credit", facts: [["Issuing bank", "Emirates NBD"], ["Beneficiary", "PlasticPro Industries"], ["Expiry", "01 Nov 2026"], ["Latest shipment", "12 Oct"], ["Tolerance", "+/− 5%"], ["Status", "Clean"]] },
    "LC-2026-0328": { metricValues: ["LC-2026-0328", "USD 74,500", "08 Oct", "0"], metricNotes: ["GulfPack FZE", "At sight", "Dammam", "Accepted"], panelTitle: "LC-2026-0328 · GulfPack documentary credit", facts: [["Issuing bank", "Riyad Bank"], ["Beneficiary", "PlasticPro Industries"], ["Expiry", "28 Oct 2026"], ["Latest shipment", "08 Oct"], ["Tolerance", "+/− 5%"], ["Status", "Accepted"]] },
  },
  "shipment-details": {
    "SHP-2026-0074": { metricValues: ["SHP-2026-0074", "USD 60,000", "40’ HC", "18 / 27 Oct"], metricNotes: ["BlueWave Trading", "500k preforms", "CAXU 742183-4", "Chattogram → UAE"], panelTitle: "SHP-2026-0074 · BlueWave booking and route", facts: [["Container", "CAXU 742183-4"], ["Gross cargo", "11,250 kg"], ["Vessel", "Bay Meridian"], ["Voyage", "126E"], ["ETD", "18 Oct"], ["ETA", "27 Oct"]] },
    "SHP-2026-0068": { metricValues: ["SHP-2026-0068", "USD 42,000", "40’ HC", "12 / 21 Oct"], metricNotes: ["Harbor Retail", "350k bottles", "TGHU 516820-3", "Chattogram → Dubai"], panelTitle: "SHP-2026-0068 · Harbor booking and route", facts: [["Container", "TGHU 516820-3"], ["Gross cargo", "13,800 kg"], ["Vessel", "Coastal Pearl"], ["Voyage", "112E"], ["ETD", "12 Oct"], ["ETA", "21 Oct"]] },
    "SHP-2026-0064": { metricValues: ["SHP-2026-0064", "USD 74,500", "20’ GP", "08 / 22 Oct"], metricNotes: ["GulfPack FZE", "150k cans", "MSCU 428153-6", "Chattogram → Dammam"], panelTitle: "SHP-2026-0064 · GulfPack booking and route", facts: [["Container", "MSCU 428153-6"], ["Gross cargo", "9,600 kg"], ["Vessel", "Bay Horizon"], ["Voyage", "114E"], ["ETD", "08 Oct"], ["ETA", "22 Oct"]] },
    "SHP-2026-0061": { metricValues: ["SHP-2026-0061", "USD 38,200", "40’ HC", "02 / 15 Oct"], metricNotes: ["Northstar Foods", "240k containers", "FSCU 391204-1", "Chattogram → Kuala Lumpur"], panelTitle: "SHP-2026-0061 · Northstar booking and route", facts: [["Container", "FSCU 391204-1"], ["Gross cargo", "12,400 kg"], ["Vessel", "Island Route"], ["Voyage", "091E"], ["ETD", "02 Oct"], ["ETA", "15 Oct"]] },
  },
  "container-details": {
    "CAXU-742183-4": { metricValues: ["CAXU 742183-4", "500 cartons", "11,250 kg", "15,150 kg"], metricNotes: ["40’ HC", "PET preforms", "Net 10,000 kg", "Tare 3,900 kg"], panelTitle: "CAXU 742183-4 · equipment record", facts: [["Equipment type", "40’ HC"], ["Empty tare", "3,900 kg"], ["Cargo gross", "11,250 kg"], ["Planned VGM", "15,150 kg"], ["Seal", "SEAL-GZ-1810"], ["Gate-in", "15 Oct planned"]] },
    "TGHU-516820-3": { metricValues: ["TGHU 516820-3", "Blue crates", "13,800 kg", "17,700 kg"], metricNotes: ["40’ HC", "Stackable cargo", "Shipment SHP-0068", "Tare 3,900 kg"], panelTitle: "TGHU 516820-3 · equipment record", facts: [["Equipment type", "40’ HC"], ["Empty tare", "3,900 kg"], ["Cargo gross", "13,800 kg"], ["Planned VGM", "17,700 kg"], ["Seal", "SEAL-GZ-1210"], ["Gate-in", "10 Oct completed"]] },
    "MSCU-428153-6": { metricValues: ["MSCU 428153-6", "HDPE cans", "9,600 kg", "11,900 kg"], metricNotes: ["20’ GP", "Natural HDPE", "Shipment SHP-0064", "Tare 2,300 kg"], panelTitle: "MSCU 428153-6 · equipment record", facts: [["Equipment type", "20’ GP"], ["Empty tare", "2,300 kg"], ["Cargo gross", "9,600 kg"], ["Planned VGM", "11,900 kg"], ["Seal", "SEAL-GZ-0810"], ["Gate-in", "06 Oct completed"]] },
    "FSCU-391204-1": { metricValues: ["FSCU 391204-1", "Food containers", "12,400 kg", "16,300 kg"], metricNotes: ["40’ HC", "Clear PP", "Shipment SHP-0061", "Tare 3,900 kg"], panelTitle: "FSCU 391204-1 · equipment record", facts: [["Equipment type", "40’ HC"], ["Empty tare", "3,900 kg"], ["Cargo gross", "12,400 kg"], ["Planned VGM", "16,300 kg"], ["Seal", "SEAL-GZ-2909"], ["Gate-in", "29 Sep completed"]] },
  },
  "freight-details": {
    "BOOK-2026-118": { metricValues: ["BOOK-2026-118", "USD 2,300", "Bay Meridian", "15 Oct"], metricNotes: ["BlueWave Trading", "Buyer account", "Voyage 126E", "Port gate-in"], panelTitle: "BOOK-2026-118 · BlueWave carrier confirmation", facts: [["Carrier", "Bay Meridian Line"], ["Vessel", "Bay Meridian"], ["Voyage", "126E"], ["ETD", "18 Oct"], ["ETA", "27 Oct"], ["Equipment", "40’ HC"]] },
    "BOOK-2026-112": { metricValues: ["BOOK-2026-112", "USD 2,180", "Coastal Pearl", "10 Oct"], metricNotes: ["Harbor Retail", "Buyer account", "Voyage 112E", "At port"], panelTitle: "BOOK-2026-112 · Harbor carrier confirmation", facts: [["Carrier", "Coastal Pearl Line"], ["Vessel", "Coastal Pearl"], ["Voyage", "112E"], ["ETD", "12 Oct"], ["ETA", "21 Oct"], ["Equipment", "40’ HC"]] },
    "BOOK-2026-106": { metricValues: ["BOOK-2026-106", "USD 1,760", "Bay Horizon", "06 Oct"], metricNotes: ["GulfPack FZE", "Seller account", "Voyage 114E", "Departed"], panelTitle: "BOOK-2026-106 · GulfPack carrier confirmation", facts: [["Carrier", "Bay Horizon Line"], ["Vessel", "Bay Horizon"], ["Voyage", "114E"], ["ETD", "08 Oct"], ["ETA", "22 Oct"], ["Equipment", "20’ GP"]] },
  },
};

export function ExportScreen({ page, recordId }: { page: keyof typeof exportPages; recordId?: string }) {
  const source = exportPages[page] ?? exportPages.overview;
  const normalizedRecordId = recordId ? safeDecodeURIComponent(recordId) : undefined;
  const detail = normalizedRecordId ? exportDetailRecords[page]?.[normalizedRecordId] : undefined;
  const buyerName = normalizedRecordId ? recordBuyerNames[normalizedRecordId] : undefined;
  const product = normalizedRecordId ? recordProducts[normalizedRecordId] : undefined;
  const initials = buyerName?.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  const config: ReferencePageConfig = detail
    ? {
        ...source,
        metrics: source.metrics.map((item, index) => ({ ...item, value: detail.metricValues[index], note: detail.metricNotes[index] })),
        panelTitle: detail.panelTitle,
        facts: detail.facts,
        profile: source.profile && buyerName ? { ...source.profile, initials: initials ?? source.profile.initials, name: `${normalizedRecordId} · ${buyerName}`, note: `${page.replaceAll("-", " ")} · controlled export record` } : source.profile,
        leftProducts: page === "order-details" && product ? [product] : source.leftProducts,
        primaryProduct: page === "container-details" && product && source.primaryProduct ? { ...source.primaryProduct, name: product.name, note: product.note, fields: [["Product", product.name], ["Cargo", product.value], ...(source.primaryProduct.fields?.slice(2) ?? [])] } : source.primaryProduct,
        hero: page === "shipment-details" && source.hero && buyerName ? { ...source.hero, title: `${normalizedRecordId} · ${buyerName} export route`, note: `${detail.facts[2]?.[1] ?? "Export vessel"} · ${detail.facts[3]?.[1] ?? "voyage"} · ${detail.facts[0]?.[1] ?? "container assigned"}` } : source.hero,
      }
    : normalizedRecordId
      ? { ...source, metrics: source.metrics.map((item, index) => index === 0 ? { ...item, value: normalizedRecordId, note: "Selected export record" } : item), panelTitle: `${normalizedRecordId} · controlled export record` }
      : source;
  return <ReferenceModulePage config={config} appSection="exports" />;
}
