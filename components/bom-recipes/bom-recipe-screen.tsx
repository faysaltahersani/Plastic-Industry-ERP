"use client";

import { AppShell, type Notify } from "@/components/layout/app-shell";
import { BomHeader } from "./bom-shared";
import { PrimaryPage } from "./bom-primary-pages";
import { FormulaPage } from "./bom-formula-pages";
import { OperationsPage } from "./bom-operations-pages";
import type { BomScreen } from "./bom-recipe-data";

function BomRecipeMain({ screen, notify, bomCode, recipeCode }: { screen: BomScreen; notify: Notify; bomCode?: string; recipeCode?: string }) {
  const body = screen <= 7
    ? <PrimaryPage screen={screen as 1 | 2 | 3 | 4 | 5 | 6 | 7} notify={notify} bomCode={bomCode} />
    : screen <= 14
      ? <FormulaPage screen={screen as 8 | 9 | 10 | 11 | 12 | 13 | 14} notify={notify} recipeCode={recipeCode} />
      : <OperationsPage screen={screen as 15 | 16 | 17 | 18} notify={notify} />;

  return <main className="main-content bom-recipe-main" id="main-content"><BomHeader screen={screen} notify={notify} bomCode={bomCode} />{body}</main>;
}

export function BomRecipeScreen({ screen, bomCode, recipeCode }: { screen: BomScreen; bomCode?: string; recipeCode?: string }) {
  return <AppShell section="bom">{(notify) => <BomRecipeMain screen={screen} notify={notify} bomCode={bomCode} recipeCode={recipeCode} />}</AppShell>;
}
