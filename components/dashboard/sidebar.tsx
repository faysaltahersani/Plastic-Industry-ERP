"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons";
import { navigationGroups } from "./dashboard-data";

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
  onAction: (message: string) => void;
}

function Brand() {
  return (
    <div className="brand" aria-label="PlasticPro home">
      <span className="brand-mark" aria-hidden="true">P</span>
      <span className="brand-name">Plastic<span>Pro</span></span>
      <span className="brand-subtitle">INDUSTRY ERP</span>
    </div>
  );
}

export function Sidebar({ mobileOpen, onClose, onAction }: SidebarProps) {
  const pathname = usePathname();
  const isCompaniesPage = pathname.startsWith("/companies");
  const isBranchesPage = pathname.startsWith("/branches");
  const isFactoriesPage = pathname.startsWith("/factories");
  const isDepartmentsPage = pathname.startsWith("/departments");
  const isDesignationsPage = pathname.startsWith("/designations");
  const isOrganizationReferencePage = isCompaniesPage || isBranchesPage || isFactoriesPage || isDepartmentsPage || isDesignationsPage;
  const [expandedGroup, setExpandedGroup] = useState<string | null>("Organization");
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const referenceGroups = [
    "Organization",
    "Products & Master Data",
    "Raw Materials",
    "Procurement",
    "Production",
    "Warehouse & Inventory",
    "Accounting & Finance",
  ];
  const visibleGroups = isOrganizationReferencePage
    ? navigationGroups.filter((group) => referenceGroups.includes(group.label))
    : navigationGroups;
  const referenceLabels: Record<string, string> = {
    Organization: "Organization & Administration",
    "Products & Master Data": "Product & Master Data",
    "Raw Materials": "Raw Material Management",
    Procurement: "Supplier & Procurement",
    Production: "Production Management",
  };
  const referenceChildLabels: Record<string, string> = {
    "Fiscal Years": "Fiscal years",
    "Financial Periods": "Financial periods",
    "System Configuration": "System settings",
    "Audit Logs": "Audit log",
  };

  const handleNavigation = (group: string, label?: string) => {
    const destination = label ? `${group} / ${label}` : group;
    if (label) setSelectedPath(destination);
    onAction(`${destination} selected`);
    if (window.matchMedia("(max-width: 899px)").matches) onClose();
  };

  return (
    <>
      <button
        type="button"
        className={`sidebar-scrim ${mobileOpen ? "is-visible" : ""}`}
        aria-label="Close navigation"
        onClick={onClose}
      />
      <aside className={`sidebar ${mobileOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        <div className="sidebar-brand-row">
          <Brand />
          <button type="button" className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation">
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-eyebrow">Workspace</p>
          <Link href="/" className="nav-item" onClick={onClose}>
            <Icon name="app-grid" size={17} />
            <span>Dashboard</span>
          </Link>

          {visibleGroups.map((group, index) => {
            const isExpanded = expandedGroup === group.label;
            const isCurrentGroup = group.label === "Organization";
            const submenuId = `nav-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            const groupLabel = isOrganizationReferencePage ? (referenceLabels[group.label] ?? group.label) : group.label;
            const children = isOrganizationReferencePage && group.label === "Organization"
              ? ["Overview", ...group.children]
              : group.children;

            return (
              <div className="nav-group" key={group.label}>
                {index === 1 && <p className="nav-eyebrow nav-eyebrow-modules">{isOrganizationReferencePage ? "Other modules" : "ERP modules"}</p>}
                <button
                  type="button"
                  className={`nav-item nav-item-module nav-item-group ${isCurrentGroup ? "nav-item-primary" : ""} ${isExpanded ? "is-expanded" : ""}`}
                  aria-expanded={isExpanded}
                  aria-controls={submenuId}
                  title={groupLabel}
                  onClick={() => setExpandedGroup((current) => current === group.label ? null : group.label)}
                >
                  <Icon name={group.icon} size={17} />
                  <span>{groupLabel}</span>
                  <Icon name={isExpanded ? "chevron-down" : "chevron-right"} size={14} />
                </button>

                {isExpanded && (
                  <div className="nav-submenu" id={submenuId}>
                    {children.map((label) => {
                      const path = `${group.label} / ${label}`;
                      const childLabel = isOrganizationReferencePage ? (referenceChildLabels[label] ?? label) : label;
                      const isSelected = selectedPath === path
                        || (isCompaniesPage && label === "Companies")
                        || (isBranchesPage && label === "Branches")
                        || (isFactoriesPage && label === "Factories")
                        || (isDepartmentsPage && label === "Departments")
                        || (isDesignationsPage && label === "Designations");
                      const href = group.label === "Organization" && label === "Overview"
                        ? "/"
                        : group.label === "Organization" && label === "Companies"
                          ? "/companies"
                          : group.label === "Organization" && label === "Branches"
                            ? "/branches"
                            : group.label === "Organization" && label === "Factories"
                              ? "/factories"
                              : group.label === "Organization" && label === "Departments"
                                ? "/departments"
                                : group.label === "Organization" && label === "Designations"
                                  ? "/designations"
                            : null;

                      if (href) {
                        return (
                          <Link
                            href={href}
                            key={label}
                            className={`nav-subitem ${isSelected ? "is-active" : ""}`}
                            aria-current={isSelected ? "page" : undefined}
                            onClick={onClose}
                          >
                            <span className="nav-dot" aria-hidden="true" />
                            <span>{childLabel}</span>
                          </Link>
                        );
                      }

                      return (
                        <button
                          type="button"
                          key={label}
                          className={`nav-subitem ${isSelected ? "is-active" : ""}`}
                          aria-current={isSelected ? "page" : undefined}
                          onClick={() => handleNavigation(group.label, label)}
                        >
                          <span className="nav-dot" aria-hidden="true" />
                          <span>{childLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span className="online-dot" aria-hidden="true" />
          <span>System online</span>
          <span className="app-version">v2.4.0</span>
        </div>
      </aside>
    </>
  );
}
