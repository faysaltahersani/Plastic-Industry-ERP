"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import type { ReferencePageConfig, ReferenceRecord, ReferenceSection } from "./reference-types";
import { ReferenceActions, ReferenceBars, ReferenceBottom, ReferenceChart, ReferenceFields, ReferenceHeader, ReferenceHero, ReferenceInfo, ReferenceMedia, ReferenceNotice, ReferencePanel, ReferenceProductFeature, ReferenceProductGallery, ReferenceProductList, ReferenceProfile, ReferenceStages, ReferenceSummary, ReferenceTable, ReferenceTitle, ReferenceToolbar } from "./reference-ui";

export function ReferenceModulePage({ config, appSection }: { config: ReferencePageConfig; appSection: ReferenceSection }) {
  const [query, setQuery] = useState("");
  useEffect(() => setQuery(""), [config.section]);
  const visibleRows = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized || !config.rows) return config.rows;
    return config.rows.filter((row) => row.cells.some((cell) => {
      if (typeof cell === "string" || typeof cell === "number") return String(cell).toLocaleLowerCase().includes(normalized);
      if (cell && typeof cell === "object" && "title" in cell) {
        const record = cell as ReferenceRecord;
        return `${record.title} ${record.note ?? ""} ${record.badge ?? ""}`.toLocaleLowerCase().includes(normalized);
      }
      return false;
    }));
  }, [config.rows, query]);

  return <AppShell section={appSection}>{(notify) => {
    const primaryContent = <>
      {config.hero && <ReferenceHero visual={config.hero} />}
      {config.profile && <ReferenceProfile profile={config.profile} />}
      {config.stages && <ReferenceStages labels={config.stages} />}
      {config.fields && <ReferenceFields fields={config.fields} />}
      {config.facts && <ReferenceInfo items={config.facts} />}
      {config.columns && config.rows && <><ReferenceToolbar placeholder={config.placeholder ?? `Search ${config.title.toLowerCase()}...`} filters={config.filters} notify={notify} query={query} onQueryChange={setQuery} columns={config.columns} rows={visibleRows ?? []} fileName={`${appSection}-${config.section}`} /><ReferenceTable columns={config.columns} rows={visibleRows ?? []} className={config.tableClassName} emptyMessage={query ? `No records match “${query}”.` : undefined} /></>}
      {config.notice && <ReferenceNotice>{config.notice}</ReferenceNotice>}
    </>;

    return <main className={`main-content procurement-main production-main warehouse-main quality-main scrap-main reference-main reference-${appSection}-main`} id="main-content">
    <ReferenceHeader config={config} notify={notify} />
    <ReferenceSummary metrics={config.metrics} />
    <ReferencePanel className="reference-primary-panel"><ReferenceTitle title={config.panelTitle} action={config.panelAction} href={config.panelActionHref} notify={notify} />
      {config.primaryProduct ? <div className="reference-primary-product-grid"><div>{primaryContent}</div><ReferenceProductFeature product={config.primaryProduct} /></div> : primaryContent}
    </ReferencePanel>
    <div className="quality-secondary-grid reference-secondary-grid">
      <ReferencePanel><ReferenceTitle title={config.leftTitle ?? "Performance overview"} />{config.leftImage && <ReferenceMedia visual={config.leftImage} />}{config.leftProducts ? <ReferenceProductList items={config.leftProducts} /> : config.chart ? <ReferenceChart labels={config.chart.labels} values={config.chart.values} display={config.chart.display} /> : <ReferenceBars items={config.bars ?? [["Current", "84%", 84], ["Target", "72%", 72], ["Pending", "38%", 38], ["Risk", "16%", 16]]} />}{!config.chart && !config.leftProducts && <ReferenceNotice>Figures reflect the selected company, period and operational scope.</ReferenceNotice>}</ReferencePanel>
      <ReferencePanel><ReferenceTitle title={config.rightTitle ?? "Activity and next actions"} />{config.rightProducts ? <ReferenceProductGallery items={config.rightProducts} /> : <ReferenceActions items={config.activities ?? [["Latest record updated", "Owner and timestamp recorded", "Today"], ["Approval checkpoint", "Assigned reviewer notified", "Open"], ["Related documents", "Supporting records are linked", "Ready"]]} />}</ReferencePanel>
    </div>
    <ReferenceBottom items={config.bottom ?? [["Current view", config.title, config.section], ["Scope", config.scope ?? "All Accounts", "Working selection"], ["Control", "Validated", "Rules applied"], ["Next review", "12 Oct", "Owner assigned"]]} />
    </main>;
  }}</AppShell>;
}
