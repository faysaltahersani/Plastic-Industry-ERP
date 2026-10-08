"use client";

import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { ConfigurationNote } from "./configuration-note";
import { DocumentNumbering } from "./document-numbering";
import { OrganizationDefaults } from "./organization-defaults";
import { SecurityWorkflow } from "./security-workflow";
import { SystemSettingsInsights } from "./system-settings-insights";

export function SystemSettingsMain({ notify }: { notify: Notify }) {
  return (
    <main className="main-content system-settings-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading">
          <p className="breadcrumb">System / Configuration</p>
          <h1>System configuration</h1>
          <p>Configure organization defaults, document numbering and security.</p>
        </div>
        <div className="company-heading-actions">
          <PageFilters onAction={notify} />
          <button type="submit" form="system-configuration-form" className="primary-button save-settings-button"><Icon name="check" size={17} />Save settings</button>
        </div>
      </div>

      <form id="system-configuration-form" className="system-settings-grid" onSubmit={(event) => { event.preventDefault(); notify("System settings saved"); }}>
        <OrganizationDefaults />
        <SecurityWorkflow />
        <DocumentNumbering notify={notify} />
        <ConfigurationNote />
      </form>
      <SystemSettingsInsights />
    </main>
  );
}
