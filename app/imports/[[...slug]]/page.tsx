import { ImportScreen } from "@/components/import-management/import-screen";
import type { ImportScreen as ImportScreenNumber } from "@/components/import-management/import-data";
import { safeDecodeURIComponent } from "@/lib/security/uri";

const staticScreens: Record<string, ImportScreenNumber> = {
  "": 1,
  requests: 2,
  "requests/new": 36,
  suppliers: 4,
  "proforma-invoices": 5,
  "proforma-invoices/new": 6,
  "letters-of-credit": 8,
  "letters-of-credit/new": 9,
  shipments: 13,
  "shipments/new": 14,
  containers: 16,
  "documents/bill-of-lading": 18,
  "documents/commercial-invoice": 19,
  "documents/packing-list": 20,
  "documents/certificate-of-origin": 21,
  "documents/insurance-certificate": 22,
  freight: 23,
  agents: 24,
  "customs/declaration": 25,
  "customs/duty": 26,
  "customs/tax": 27,
  "charges/port": 28,
  "charges/clearing": 29,
  expenses: 30,
  "landed-cost": 31,
  "landed-cost/allocation": 32,
  documents: 33,
  payments: 34,
  analytics: 35,
};

export default async function ImportsPage({ params, searchParams }: { params: Promise<{ slug?: string[] }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { slug = [] } = await params;
  const query = await searchParams;
  const path = slug.join("/");
  let screen = staticScreens[path] ?? 1;
  const props: { requestCode?: string; piCode?: string; lcCode?: string; shipmentCode?: string; containerCode?: string } = {
    requestCode: typeof query.request === "string" ? query.request : undefined,
    piCode: typeof query.pi === "string" ? query.pi : undefined,
    lcCode: typeof query.lc === "string" ? query.lc : undefined,
  };

  if (path === "proforma-invoices" && typeof query.detail === "string") {
    screen = 7;
    props.piCode = query.detail;
  }

  if (slug[0] === "requests" && slug[1] && slug[1] !== "new") { screen = 3; props.requestCode = safeDecodeURIComponent(slug[1]); }
  if (slug[0] === "proforma-invoices" && slug[1] && slug[1] !== "new") { screen = 7; props.piCode = safeDecodeURIComponent(slug[1]); }
  if (slug[0] === "letters-of-credit" && slug[1] && slug[1] !== "new") {
    props.lcCode = safeDecodeURIComponent(slug[1]);
    screen = slug[2] === "amendment" ? 11 : slug[2] === "approval" ? 12 : 10;
  }
  if (slug[0] === "shipments" && slug[1] && slug[1] !== "new") { screen = 15; props.shipmentCode = safeDecodeURIComponent(slug[1]); }
  if (slug[0] === "containers" && slug[1]) { screen = 17; props.containerCode = safeDecodeURIComponent(slug[1]); }

  return <ImportScreen screen={screen} {...props} />;
}
