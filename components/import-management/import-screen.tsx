"use client";

import { AppShell } from "@/components/layout/app-shell";
import type { ImportScreen as ImportScreenNumber } from "./import-data";
import { ImportHeader } from "./import-shared";
import { ClearingAgents, ClearingCharges, CustomsDeclaration, CustomsDuty, FreightManagement, ImportAnalytics, ImportDocument, ImportDocumentCenter, ImportExpense, ImportPayment, LandedCostAllocation, LandedCostCalculation, PortCharges, VatAndTax } from "./import-operations-pages";
import { ContainerDetails, ContainerList, CreateImportRequest, CreateLetterOfCredit, CreateProformaInvoice, CreateShipment, ImportDashboard, ImportRequestDetails, ImportRequestList, ImportSupplierList, LetterOfCreditAmendment, LetterOfCreditApproval, LetterOfCreditDetails, LetterOfCreditList, ProformaInvoiceDetails, ProformaInvoiceList, ShipmentDetails, ShipmentList } from "./import-trade-pages";

interface ImportScreenProps {
  screen: ImportScreenNumber;
  requestCode?: string;
  piCode?: string;
  lcCode?: string;
  shipmentCode?: string;
  containerCode?: string;
}

export function ImportScreen(props: ImportScreenProps) {
  return <AppShell section="imports">{(notify) => <main className="main-content procurement-main import-main" id="main-content"><ImportHeader screen={props.screen} notify={notify} requestCode={props.requestCode} piCode={props.piCode} lcCode={props.lcCode} />
    {props.screen === 1 && <ImportDashboard notify={notify} />}
    {props.screen === 2 && <ImportRequestList notify={notify} />}
    {props.screen === 3 && <ImportRequestDetails code={props.requestCode} />}
    {props.screen === 4 && <ImportSupplierList notify={notify} />}
    {props.screen === 5 && <ProformaInvoiceList notify={notify} />}
    {props.screen === 6 && <CreateProformaInvoice requestCode={props.requestCode} />}
    {props.screen === 7 && <ProformaInvoiceDetails key={props.piCode} code={props.piCode} />}
    {props.screen === 8 && <LetterOfCreditList notify={notify} />}
    {props.screen === 9 && <CreateLetterOfCredit piCode={props.piCode} />}
    {props.screen === 10 && <LetterOfCreditDetails code={props.lcCode} />}
    {props.screen === 11 && <LetterOfCreditAmendment code={props.lcCode} />}
    {props.screen === 12 && <LetterOfCreditApproval code={props.lcCode} />}
    {props.screen === 13 && <ShipmentList notify={notify} />}
    {props.screen === 14 && <CreateShipment lcCode={props.lcCode} />}
    {props.screen === 15 && <ShipmentDetails code={props.shipmentCode} />}
    {props.screen === 16 && <ContainerList notify={notify} />}
    {props.screen === 17 && <ContainerDetails code={props.containerCode} />}
    {props.screen >= 18 && props.screen <= 22 && <ImportDocument screen={props.screen} />}
    {props.screen === 23 && <FreightManagement notify={notify} />}
    {props.screen === 24 && <ClearingAgents notify={notify} />}
    {props.screen === 25 && <CustomsDeclaration />}
    {props.screen === 26 && <CustomsDuty />}
    {props.screen === 27 && <VatAndTax />}
    {props.screen === 28 && <PortCharges />}
    {props.screen === 29 && <ClearingCharges />}
    {props.screen === 30 && <ImportExpense notify={notify} />}
    {props.screen === 31 && <LandedCostCalculation />}
    {props.screen === 32 && <LandedCostAllocation />}
    {props.screen === 33 && <ImportDocumentCenter notify={notify} />}
    {props.screen === 34 && <ImportPayment />}
    {props.screen === 35 && <ImportAnalytics />}
    {props.screen === 36 && <CreateImportRequest />}
  </main>}</AppShell>;
}
