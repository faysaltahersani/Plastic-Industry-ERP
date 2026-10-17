"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TopBar } from "@/components/dashboard/top-bar";

export type Notify = (message: string) => void;

interface AppShellProps {
  children: (notify: Notify) => ReactNode;
  section?: "products" | "materials" | "bom" | "procurement" | "imports" | "production" | "planning" | "machines" | "molds" | "warehouse" | "quality" | "scrap" | "crm" | "sales" | "exports" | "costing" | "maintenance" | "logistics" | "finance" | "hr" | "documents" | "approvals" | "bi" | "reports";
}

export function AppShell({ children, section }: AppShellProps) {
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <div className="app-frame">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Sidebar
        section={section}
        mobileOpen={mobileNavigationOpen}
        onClose={() => setMobileNavigationOpen(false)}
        onAction={setToast}
      />
      <div className="app-column">
        <TopBar section={section} onOpenMenu={() => setMobileNavigationOpen(true)} onAction={setToast} />
        {children(setToast)}
      </div>
      <div className={`toast ${toast ? "is-visible" : ""}`} role="status" aria-live="polite">{toast}</div>
    </div>
  );
}
