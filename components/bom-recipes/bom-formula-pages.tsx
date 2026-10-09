"use client";

import Link from "next/link";
import type { Notify } from "@/components/layout/app-shell";
import { bomProducts, bottleMaterials, crateMaterials, metricSets, type BomMaterial, type BomProduct, type BomScreen } from "./bom-recipe-data";
import { BomSummary, Checklist, CompactList, Donut, InfoGrid, MaterialTable, Notice, Panel, PanelHeader, ProductHero, ProductThumb, Status } from "./bom-shared";

type RecipeProfile = {
  code: string;
  product: BomProduct;
  version: string;
  process: string;
  factory: string;
  output: string;
  yield: string;
  cycle: string;
  temperature: string;
  pressure: string;
  cooling: string;
  materials: BomMaterial[];
};

const chemicalCanMaterials: BomMaterial[] = [
  { ...bottleMaterials[0], name: "HDPE Blow Grade", code: "RM-PE-003", quantity: "24.00", rate: "৳ 126", amount: "৳ 3,024" },
  { ...bottleMaterials[1], name: "Brown Masterbatch", code: "RM-MB-008", quantity: "0.50", rate: "৳ 305", amount: "৳ 153" },
  { ...bottleMaterials[2], name: "HDPE Can Cap 63mm", code: "PDT-1010", quantity: "500", rate: "৳ 4.80", amount: "৳ 2,400" },
  { ...bottleMaterials[3], name: "Chemical-resistant Label Film", quantity: "0.60", amount: "৳ 71" },
];

const stretchFilmMaterials: BomMaterial[] = [
  { ...bottleMaterials[3], name: "LLDPE Film Grade", quantity: "985.0", amount: "৳ 116,230" },
  { ...bottleMaterials[1], name: "Slip Agent Additive", quantity: "3.0", amount: "৳ 1,230" },
  { ...crateMaterials[2], name: "Antiblock Additive", quantity: "2.0", amount: "৳ 76" },
  { ...crateMaterials[1], name: "Film Color Masterbatch", quantity: "10.0", amount: "৳ 2,980" },
];

const recipeProfiles: RecipeProfile[] = [
  { code: "REC-001", product: bomProducts[0], version: "3.2", process: "Blow molding", factory: "Gazipur Plant", output: "1,000 pcs", yield: "98.5%", cycle: "12 sec", temperature: "275 °C", pressure: "38 bar", cooling: "6 sec", materials: bottleMaterials },
  { code: "REC-002", product: bomProducts[1], version: "2.1", process: "Blow molding", factory: "Gazipur Plant", output: "500 pcs", yield: "97.8%", cycle: "28 sec", temperature: "210 °C", pressure: "82 bar", cooling: "14 sec", materials: chemicalCanMaterials },
  { code: "REC-003", product: bomProducts[4], version: "2.1", process: "Injection molding", factory: "Gazipur Plant", output: "1,000 kg", yield: "96.6%", cycle: "68 sec", temperature: "205 °C", pressure: "115 MPa", cooling: "28 sec", materials: crateMaterials },
  { code: "REC-004", product: bomProducts[5], version: "1.3", process: "Film extrusion", factory: "Narayanganj Plant", output: "1,000 kg", yield: "97.2%", cycle: "Continuous", temperature: "185 °C", pressure: "145 bar", cooling: "Air ring", materials: stretchFilmMaterials },
];

function getRecipeProfile(recipeCode?: string) {
  if (recipeCode === "REC-024") return { ...recipeProfiles[2], code: "REC-024" };
  return recipeProfiles.find((recipe) => recipe.code === recipeCode) ?? recipeProfiles[0];
}

function Recipes() {
  return <><BomSummary metrics={metricSets.recipes} /><div className="bom-recipe-card-grid">{recipeProfiles.map((recipe) => <Link href={`/bom-recipes/recipes/${recipe.code}`} className="bom-recipe-card" key={recipe.code}><ProductThumb product={recipe.product} /><strong>{recipe.product.name}</strong><small>{recipe.code} · {recipe.process}</small><b>{recipe.yield} yield</b></Link>)}</div><Panel className="bom-latest-recipes"><PanelHeader title="Latest approved recipes" action="View all recipes" /><div>{recipeProfiles.slice(0, 3).map((recipe, index) => <Link key={recipe.code} href={`/bom-recipes/recipes/${recipe.code}`}><ProductThumb product={recipe.product} /><span><strong>{recipe.product.name}</strong><small>PDT-{1001 + index} · {recipe.code}</small></span><b>{recipe.product.cost}</b></Link>)}</div></Panel></>;
}

function RecipeForm({ notify }: { notify: Notify }) {
  const product = bomProducts[4];
  return <div className="bom-form-layout"><form className="bom-form-main" onSubmit={(event) => { event.preventDefault(); notify("Recipe saved"); }}><Panel className="bom-form-card"><h2>Recipe setup</h2><ProductHero product={product} subtitle="REC-024 · Injection molding · Blue" /><div className="bom-field-grid">{[["Recipe version", "2.2"], ["Output basis", "1,000 kg"], ["Factory", "Gazipur Plant"], ["Cycle time", "68 seconds"], ["Melt temp.", "205 °C"], ["Target yield", "96.6%"]].map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div></Panel><Panel className="bom-components-panel"><h2>Material formula</h2><MaterialTable materials={crateMaterials} editable footer={<><span>Formula total: 1,000.0 kg · 3 ingredients</span><b>Material cost ৳ 125,920</b></>} /></Panel><Panel className="bom-process-settings"><h2>Process settings</h2><div className="bom-field-grid">{[["Injection pressure", "115 MPa"], ["Cooling time", "28 seconds"], ["Mold temperature", "48 °C"]].map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value} /></label>)}</div></Panel><button type="submit" className="sr-only">Save recipe</button></form><aside className="bom-form-aside"><Panel className="bom-selected-product"><h2>Product reference</h2><ProductThumb product={product} /><div><strong>HDPE Storage Crate 60L</strong><small>Blue · Industrial container</small><b>1,000 kg basis</b></div></Panel><Checklist title="Formula validation" items={["Ratio totals 100%", "Materials approved", "Trial batch pending"]} pendingFrom={2} /></aside></div>;
}

function RecipeDetails({ recipeCode }: { recipeCode?: string }) {
  const recipe = getRecipeProfile(recipeCode);
  return <><div className="bom-detail-grid"><Panel className="bom-detail-card"><h2>{recipe.code} · {recipe.product.name}</h2><ProductHero product={recipe.product} subtitle={`Version ${recipe.version} · ${recipe.process} · ${recipe.factory}`} status="Approved" /><InfoGrid items={[["Output basis", recipe.output], ["Target yield", recipe.yield], ["Cycle time", recipe.cycle], ["Melt temperature", recipe.temperature], ["Process pressure", recipe.pressure], ["Cooling", recipe.cooling]]} /></Panel><Panel className="bom-owners"><h2>Release status</h2>{[["QA formula check", "Passed"], ["Trial batch", "Validated"], ["Costing sign-off", "Approved"]].map(([label, value]) => <div key={label}><span>✓</span><span>{label}</span><b>{value}</b></div>)}<Notice>Approved recipe available to production scheduling.</Notice></Panel></div><Panel className="bom-component-breakdown"><PanelHeader title="Material mix" action="Open material ratio" href="/bom-recipes/material-ratios" /><MaterialTable materials={recipe.materials} editable footer={<><span>{recipe.materials.length} approved materials · {recipe.output} basis</span><b>Standard cost {recipe.product.cost}</b></>} /></Panel></>;
}

function MaterialRatio() {
  return <><BomSummary metrics={metricSets.ratios} /><div className="bom-split-grid"><Panel className="bom-blend-composition"><PanelHeader title="Blend composition" action="Open recipe" href="/bom-recipes/recipes/REC-024" /><div className="bom-composition-body"><Donut /><div>{[["HDPE Blow Grade", "94.0%"], ["Blue Masterbatch", "2.0%"], ["Calcium Carbonate", "4.0%"]].map(([label, value]) => <p key={label}><span>{label}</span><b>{value}</b></p>)}</div></div></Panel><Panel className="bom-ingredient-panel"><PanelHeader title="Ingredient quantities" action="View materials" /><CompactList rows={crateMaterials.map((item) => ({ title: item.name, note: `${item.code} · ${item.code === "RM-PE-003" ? "Base polymer" : item.code === "RM-MB-007" ? "Color" : "Filler"}`, value: `${item.quantity} kg`, code: item.code }))} /><Notice>All amounts sum to 1,000 kg; no unassigned quantity.</Notice></Panel></div><Panel className="bom-ratio-control"><h2>Ratio control</h2><InfoGrid items={[["Resin minimum", "≥ 92%"], ["Color target", "2.0 ± 0.3%"], ["Filler maximum", "≤ 5%"]]} /></Panel></>;
}

function AdditiveFormula() {
  const rows = [{ title: "Slip Agent Additive", note: "3.0 kg / tonne", value: "0.30%", code: "RM-ADD-010" }, { title: "Antiblock Masterbatch", note: "2.0 kg / tonne", value: "0.20%", code: "RM-ADD-009" }, { title: "Antioxidant Package", note: "1.5 kg / tonne", value: "0.15%", code: "RM-ADD-010" }];
  return <><BomSummary metrics={metricSets.additives} /><div className="bom-split-grid"><Panel className="bom-additive-mix"><PanelHeader title="LLDPE Stretch Film Roll · additive mix" action="View recipe" /><ProductHero product={bomProducts[5]} subtitle="REC-031 · Film extrusion · Version 1.3" /><CompactList rows={rows} /></Panel><Panel className="bom-guardrails"><PanelHeader title="Dosing guardrails" action="QC plan" /><article><strong>Slip agent range</strong><small>Approved limit per tonne</small><b>0.20–0.35%</b></article><article><strong>Antiblock range</strong><small>Maintain film clarity</small><b>0.15–0.25%</b></article><Notice>QA checks haze, coefficient of friction and stretch performance.</Notice></Panel></div></>;
}

function ColorFormula() {
  return <><BomSummary metrics={metricSets.colors} /><div className="bom-split-grid"><Panel className="bom-color-formula"><PanelHeader title="Royal blue crate · shade formula" action="Color library" /><ProductHero product={bomProducts[4]} subtitle="COL-022 · Royal Blue · RAL 5015 match" /><div className="bom-color-swatch" aria-label="Royal blue color sample" /><InfoGrid items={[["HDPE base", "94.0%"], ["Blue MB-214", "2.0%"], ["Filler", "4.0%"]]} /></Panel><Panel className="bom-masterbatch-references"><PanelHeader title="Masterbatch references" action="Open samples" /><CompactList rows={[{ title: "Blue Masterbatch MB-214", note: "Primary pigment · 20 kg / tonne", value: "Approved", code: "RM-MB-007" }, { title: "Red Masterbatch MB-118", note: "Alternative shade · separate formula", value: "Trial", code: "RM-MB-008" }]} /><InfoGrid items={[["Lab ΔE target", "≤ 1.0"], ["Visual standard", "RAL 5015"], ["Sample status", "Approved"]]} /></Panel></div></>;
}

function Packaging() {
  const packMaterials = [bottleMaterials[3], bottleMaterials[2]];
  return <><BomSummary metrics={metricSets.packaging} /><div className="bom-detail-grid"><Panel className="bom-packaging-structure"><PanelHeader title="PET Beverage Bottle 500ml · packaging structure" action="View drawing" /><ProductHero product={bomProducts[0]} subtitle="BOM-PKG-001 · Standard export pack · 100 bottles / shrink pack · 4 packs / carton" /><InfoGrid items={[["Primary pack", "Shrink wrap"], ["Units per pack", "100 pcs"], ["Packs per carton", "4"], ["Units per carton", "400 pcs"], ["Cartons per pallet", "60"], ["Units per pallet", "24,000 pcs"]]} /></Panel><Panel className="bom-selected-product bom-pack-preview"><h2>Pack unit preview</h2><ProductThumb product={bomProducts[0]} /><div><strong>Standard pallet</strong><small>60 cartons · stretch-wrapped</small><b>24,000 bottles</b></div></Panel></div><Panel className="bom-component-breakdown"><PanelHeader title="Packaging components" action="Manage components" /><MaterialTable materials={packMaterials} editable footer={<><span>Basis: 1,000 finished bottles</span><b>Packaging cost ৳ 1,456</b></>} /></Panel></>;
}

export function FormulaPage({ screen, notify, recipeCode }: { screen: Extract<BomScreen, 8 | 9 | 10 | 11 | 12 | 13 | 14>; notify: Notify; recipeCode?: string }) {
  if (screen === 8) return <Recipes />;
  if (screen === 9) return <RecipeForm notify={notify} />;
  if (screen === 10) return <RecipeDetails recipeCode={recipeCode} />;
  if (screen === 11) return <MaterialRatio />;
  if (screen === 12) return <AdditiveFormula />;
  if (screen === 13) return <ColorFormula />;
  return <Packaging />;
}
