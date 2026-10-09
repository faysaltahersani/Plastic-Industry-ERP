import { BomRecipeScreen } from "@/components/bom-recipes/bom-recipe-screen";
export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <BomRecipeScreen screen={4} bomCode={code} />;
}
