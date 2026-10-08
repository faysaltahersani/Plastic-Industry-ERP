import { FactoryDetailsScreen } from "@/components/factories/factory-details-screen";
import { initialFactories } from "@/components/factories/factories-data";

export function generateStaticParams() {
  return initialFactories.map((factory) => ({ code: factory.code }));
}

export default async function FactoryDetailsPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <FactoryDetailsScreen code={code} />;
}
