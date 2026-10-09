"use client";

import { AppShell } from "@/components/layout/app-shell";
import { PurchaseAnalytics } from "./procurement-analytics-pages";
import type { ProcurementScreen as ProcurementScreenNumber } from "./procurement-data";
import { ProcurementHeader } from "./procurement-shared";
import { ProcurementDashboard, SupplierCreate, SupplierDetails, SupplierEvaluation } from "./procurement-supplier-pages";
import { PurchaseOrderList, PurchaseReturnList, RequisitionList, RfqList, SupplierDocuments, SupplierList } from "./procurement-list-pages";
import { CreateRequisition, CreateRfq, PurchaseApprovals, QuotationComparison, RequisitionDetails, RfqDetails, SupplierQuotation } from "./procurement-sourcing-pages";
import { CreatePurchaseOrder, GoodsReceive, GrnDetails, PurchaseOrderApproval, PurchaseOrderDetails, SupplierBill, SupplierPayment } from "./procurement-order-pages";

interface ProcurementScreenProps {
  screen: ProcurementScreenNumber;
  supplierCode?: string;
  requisitionCode?: string;
  rfqCode?: string;
  quotationCode?: string;
  purchaseOrderCode?: string;
  grnCode?: string;
}

export function ProcurementScreen(props: ProcurementScreenProps) {
  return (
    <AppShell section="procurement">
      {(notify) => (
        <main className="main-content procurement-main" id="main-content">
          <ProcurementHeader screen={props.screen} notify={notify} requisitionCode={props.requisitionCode} rfqCode={props.rfqCode} />
          {props.screen === 1 && <ProcurementDashboard notify={notify} />}
          {props.screen === 2 && <SupplierList notify={notify} />}
          {props.screen === 3 && <SupplierCreate notify={notify} />}
          {props.screen === 4 && <SupplierDetails supplierCode={props.supplierCode} />}
          {props.screen === 5 && <SupplierEvaluation supplierCode={props.supplierCode} />}
          {props.screen === 6 && <SupplierDocuments notify={notify} />}
          {props.screen === 7 && <RequisitionList notify={notify} />}
          {props.screen === 8 && <CreateRequisition notify={notify} />}
          {props.screen === 9 && <RequisitionDetails requisitionCode={props.requisitionCode} />}
          {props.screen === 10 && <RfqList notify={notify} />}
          {props.screen === 11 && <CreateRfq notify={notify} requisitionCode={props.requisitionCode} />}
          {props.screen === 12 && <RfqDetails rfqCode={props.rfqCode} />}
          {props.screen === 13 && <SupplierQuotation quotationCode={props.quotationCode} />}
          {props.screen === 14 && <QuotationComparison rfqCode={props.rfqCode} />}
          {props.screen === 15 && <PurchaseApprovals />}
          {props.screen === 16 && <PurchaseOrderList notify={notify} />}
          {props.screen === 17 && <CreatePurchaseOrder notify={notify} />}
          {props.screen === 18 && <PurchaseOrderDetails purchaseOrderCode={props.purchaseOrderCode} />}
          {props.screen === 19 && <PurchaseOrderApproval purchaseOrderCode={props.purchaseOrderCode} />}
          {props.screen === 20 && <GoodsReceive notify={notify} />}
          {props.screen === 21 && <GrnDetails grnCode={props.grnCode} />}
          {props.screen === 22 && <PurchaseReturnList notify={notify} />}
          {props.screen === 23 && <SupplierBill />}
          {props.screen === 24 && <SupplierPayment />}
          {props.screen === 25 && <PurchaseAnalytics />}
        </main>
      )}
    </AppShell>
  );
}
