import { notFound } from "next/navigation";
import { FinanceScreen } from "@/components/accounting-finance/finance-screen";
import { financePathToKey } from "@/components/accounting-finance/finance-data";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const exact = financePathToKey[path];
  if (exact) return <FinanceScreen page={exact} />;
  if (/^chart-of-accounts\/[^/]+$/.test(path)) return <FinanceScreen page="account-details" recordId={slug[1]} />;
  if (/^journals\/(?!new$)[^/]+$/.test(path)) return <FinanceScreen page="journal-details" recordId={slug[1]} />;
  if (/^cash\/transactions\/[^/]+$/.test(path)) return <FinanceScreen page="cash-transaction" recordId={slug[2]} />;
  if (/^banks\/transactions\/[^/]+$/.test(path)) return <FinanceScreen page="bank-transaction" recordId={slug[2]} />;
  if (/^receivables\/customers\/[^/]+$/.test(path)) return <FinanceScreen page="customer-ledger" recordId={slug[2]} />;
  if (/^receivables\/payments\/[^/]+$/.test(path)) return <FinanceScreen page="customer-payment" recordId={slug[2]} />;
  if (/^payables\/suppliers\/[^/]+$/.test(path)) return <FinanceScreen page="supplier-ledger" recordId={slug[2]} />;
  if (/^payables\/payments\/[^/]+$/.test(path)) return <FinanceScreen page="supplier-payment" recordId={slug[2]} />;
  if (/^vat\/transactions\/[^/]+$/.test(path)) return <FinanceScreen page="vat-transaction" recordId={slug[2]} />;
  if (/^tax\/transactions\/[^/]+$/.test(path)) return <FinanceScreen page="tax-transaction" recordId={slug[2]} />;
  if (/^assets\/[^/]+\/depreciation$/.test(path)) return <FinanceScreen page="asset-depreciation" recordId={slug[1]} />;
  notFound();
}
