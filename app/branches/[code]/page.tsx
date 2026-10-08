import { BranchDetailsScreen } from "@/components/branches/branch-details-screen";
import { initialBranches } from "@/components/branches/branches-data";

export function generateStaticParams() {
  return initialBranches.map((branch) => ({ code: branch.code }));
}

export default async function BranchDetailsPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <BranchDetailsScreen code={code} />;
}
