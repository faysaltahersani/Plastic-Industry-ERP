"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons";

interface TopBarProps {
  section?: "products" | "materials" | "bom" | "procurement" | "imports" | "production" | "planning" | "machines" | "molds" | "warehouse" | "quality" | "scrap" | "crm" | "sales" | "exports" | "costing" | "maintenance" | "logistics" | "finance" | "hr" | "documents" | "approvals" | "bi" | "reports";
  onOpenMenu: () => void;
  onAction: (message: string) => void;
}

export function TopBar({ section, onOpenMenu, onAction }: TopBarProps) {
  const pathname = usePathname();
  const isUserAccessPage = pathname.startsWith("/user-access");
  const productPrefixes = ["/product-master", "/products", "/product-categories", "/sub-categories", "/brands", "/product-variants", "/skus", "/units", "/product-attributes", "/product-grades", "/product-colors", "/product-sizes", "/product-specification", "/packaging", "/barcodes", "/qr-codes", "/price-lists", "/customer-pricing", "/product-supplier-mapping", "/product-cost-history", "/product-batches", "/product-lots", "/product-status", "/product-import", "/product-history"];
  const isProductPage = section === "products" || productPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  const isRawMaterialPage = section === "materials" || pathname === "/raw-materials" || pathname.startsWith("/raw-materials/");
  const isBomPage = section === "bom" || pathname === "/bom-recipes" || pathname.startsWith("/bom-recipes/");
  const isProcurementPage = section === "procurement" || pathname === "/procurement" || pathname.startsWith("/procurement/");
  const isImportPage = section === "imports" || pathname === "/imports" || pathname.startsWith("/imports/");
  const isProductionPage = section === "production" || pathname === "/production" || pathname.startsWith("/production/");
  const isPlanningPage = section === "planning" || pathname === "/planning" || pathname.startsWith("/planning/");
  const isMachinePage = section === "machines" || pathname === "/machines" || pathname.startsWith("/machines/");
  const isMoldPage = section === "molds" || pathname === "/molds" || pathname.startsWith("/molds/");
  const isWarehousePage = section === "warehouse" || pathname === "/warehouse" || pathname.startsWith("/warehouse/");
  const isQualityPage = section === "quality" || pathname === "/quality-control" || pathname.startsWith("/quality-control/");
  const isScrapPage = section === "scrap" || pathname === "/scrap-recycling" || pathname.startsWith("/scrap-recycling/");
  const isCrmPage = section === "crm" || pathname === "/crm" || pathname.startsWith("/crm/");
  const isSalesPage = section === "sales" || pathname === "/sales" || pathname.startsWith("/sales/");
  const isExportPage = section === "exports" || pathname === "/exports" || pathname.startsWith("/exports/");
  const isCostingPage = section === "costing" || pathname === "/costing" || pathname.startsWith("/costing/");
  const isMaintenancePage = section === "maintenance" || pathname === "/maintenance" || pathname.startsWith("/maintenance/");
  const isLogisticsPage = section === "logistics" || pathname === "/logistics" || pathname.startsWith("/logistics/");
  const isFinancePage = section === "finance" || pathname === "/finance" || pathname.startsWith("/finance/");
  const isHrPage = section === "hr" || pathname === "/hr-payroll" || pathname.startsWith("/hr-payroll/");
  const isDocumentsPage = section === "documents" || pathname === "/documents" || pathname.startsWith("/documents/");
  const isApprovalsPage = section === "approvals" || pathname === "/approvals" || pathname.startsWith("/approvals/");
  const isBiPage = section === "bi" || pathname === "/bi" || pathname.startsWith("/bi/");
  const isReportsPage = section === "reports" || pathname === "/reports" || pathname.startsWith("/reports/");
  const referenceSearch = isCrmPage
    ? { aria: "Search customer, contact, lead, opportunity, or case", placeholder: "Search customer, contact, lead, opportunity or case..." }
    : isSalesPage
      ? { aria: "Search quotation, order, invoice, or customer", placeholder: "Search quotation, order, invoice or customer..." }
      : isExportPage
        ? { aria: "Search export order, buyer, shipment, or document", placeholder: "Search export order, buyer, shipment or document..." }
        : isCostingPage
          ? { aria: "Search product, batch, cost sheet, or variance", placeholder: "Search product, batch, cost sheet or variance..." }
          : isMaintenancePage
            ? { aria: "Search asset, request, work order, or technician", placeholder: "Search asset, request, work order or technician..." }
            : isLogisticsPage
              ? { aria: "Search delivery, vehicle, route, or shipment", placeholder: "Search delivery, vehicle, route or shipment..." }
              : isFinancePage
                ? { aria: "Search account, journal, customer, supplier, or transaction", placeholder: "Search account, journal, customer, supplier or transaction..." }
                : isHrPage
                  ? { aria: "Search employee, department, attendance, leave, or payroll", placeholder: "Search employee, department, attendance, leave or payroll..." }
                  : isDocumentsPage
                    ? { aria: "Search document, category, owner, version, or tag", placeholder: "Search document, category, owner, version or tag..." }
                    : isApprovalsPage
                      ? { aria: "Search approval, request, notification, or workflow", placeholder: "Search approval, request, notification or workflow..." }
                      : isBiPage
                        ? { aria: "Search KPI, dashboard, business unit, or metric", placeholder: "Search KPI, dashboard, business unit or metric..." }
                        : isReportsPage
                          ? { aria: "Search report, module, period, or owner", placeholder: "Search report, module, period or owner..." }
              : null;
  const [openMenu, setOpenMenu] = useState<"company" | "date" | "profile" | "notification" | null>(null);
  const [query, setQuery] = useState("");

  const toggleMenu = (menu: typeof openMenu) => setOpenMenu((current) => current === menu ? null : menu);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAction(query.trim() ? `Searching for “${query.trim()}”` : "Type a search term first");
  };

  return (
    <header className="topbar">
      <div className="topbar-leading">
        <button type="button" className="icon-button menu-button" onClick={onOpenMenu} aria-label="Open navigation">
          <Icon name="menu" size={22} />
        </button>
        <div className="mobile-brand" aria-label="PlasticPro">
          <span className="brand-mark">P</span>
          <strong>Plastic<span>Pro</span></strong>
        </div>
        <form className="global-search" role="search" onSubmit={submitSearch}>
          <Icon name="search" size={17} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={referenceSearch?.aria ?? (isScrapPage ? "Search scrap lot, batch, material, sale, or warehouse" : isQualityPage ? "Search inspection, batch, lot, defect, or certificate" : isWarehousePage ? "Search SKU, warehouse, bin, batch, or document" : isMoldPage ? "Search molds, machines, products, or work orders" : isMachinePage ? "Search machine, asset, or breakdown" : isPlanningPage ? "Search forecast, MRP run, or schedule" : isProductionPage ? "Search order, batch, product, or machine" : isImportPage ? "Search LC, shipment, container, or PI" : isProcurementPage ? "Search supplier, PR, RFQ, or PO" : isUserAccessPage ? "Search users, roles, or permissions" : isBomPage ? "Search BOM, recipe, or product" : isRawMaterialPage ? "Search material, batch, or supplier" : isProductPage ? "Search product, SKU, or category" : "Search company, branch, factory, or setting")}
            placeholder={referenceSearch?.placeholder ?? (isScrapPage ? "Search scrap lot, batch, material, sale or warehouse..." : isQualityPage ? "Search inspection, batch, lot, defect or certificate..." : isWarehousePage ? "Search SKU, warehouse, bin, batch or document..." : isMoldPage ? "Search molds, machines, products, work orders..." : isMachinePage ? "Search machine, asset, breakdown..." : isPlanningPage ? "Search forecast, MRP run, schedule..." : isProductionPage ? "Search order, batch, product, machine..." : isImportPage ? "Search LC, shipment, container, PI..." : isProcurementPage ? "Search supplier, PR, RFQ, PO..." : isUserAccessPage ? "Search users, roles, permissions..." : isBomPage ? "Search BOM, recipe, product..." : isRawMaterialPage ? "Search material, batch, supplier..." : isProductPage ? "Search product, SKU, category..." : "Search company, branch, factory, setting...")}
          />
          <kbd>Ctrl K</kbd>
        </form>
      </div>

      <div className="topbar-actions">
        <div className="menu-anchor">
          <button type="button" className="icon-button notification-button" onClick={() => toggleMenu("notification")} aria-label="Notifications" aria-expanded={openMenu === "notification"}>
            <Icon name="bell" size={20} />
            <span className="notification-dot" aria-hidden="true" />
          </button>
          {openMenu === "notification" && (
            <div className="popover notification-popover" role="status">
              <strong>You&apos;re all caught up</strong>
              <span>No new administration alerts.</span>
            </div>
          )}
        </div>

        <button type="button" className="icon-button document-button" onClick={() => onAction(isUserAccessPage ? "Messages opened" : "Reports opened")} aria-label={isUserAccessPage ? "Open messages" : "Open reports"}>
          <Icon name={isUserAccessPage ? "mail" : "document"} size={19} />
        </button>

        <div className="topbar-divider" aria-hidden="true" />

        <div className="menu-anchor profile-anchor">
          <button type="button" className="profile-button" onClick={() => toggleMenu("profile")} aria-expanded={openMenu === "profile"}>
            <span className="avatar">SA</span>
            <span className="profile-copy"><strong>System Administrator</strong><small>Super Admin</small></span>
            <Icon name="chevron-down" size={14} />
          </button>
          {openMenu === "profile" && (
            <div className="popover profile-popover">
              <button type="button" onClick={() => onAction("Profile selected")}>My profile</button>
              <button type="button" onClick={() => onAction("Account settings selected")}>Account settings</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export function PageFilters({ onAction }: Pick<TopBarProps, "onAction">) {
  const [openMenu, setOpenMenu] = useState<"company" | "date" | null>(null);
  const [company, setCompany] = useState("All companies");
  const [date, setDate] = useState("07 Oct 2026");

  return (
    <div className="page-filters" aria-label="Dashboard filters">
      <div className="menu-anchor">
        <button type="button" className="filter-button" onClick={() => setOpenMenu(openMenu === "company" ? null : "company")} aria-expanded={openMenu === "company"}>
          <Icon name="building" size={16} />
          <span>{company}</span>
          <Icon name="chevron-down" size={13} />
        </button>
        {openMenu === "company" && (
          <div className="popover filter-popover">
            {["All companies", "Delta Polymer Industries", "PlasticPro Manufacturing"].map((item) => (
              <button type="button" key={item} className={company === item ? "is-selected" : ""} onClick={() => { setCompany(item); setOpenMenu(null); onAction(`Company filter: ${item}`); }}>{item}</button>
            ))}
          </div>
        )}
      </div>
      <div className="menu-anchor">
        <button type="button" className="filter-button" onClick={() => setOpenMenu(openMenu === "date" ? null : "date")} aria-expanded={openMenu === "date"}>
          <Icon name="calendar" size={16} />
          <span>{date}</span>
          <Icon name="chevron-down" size={13} />
        </button>
        {openMenu === "date" && (
          <div className="popover filter-popover filter-popover-date">
            {["07 Oct 2026", "01 Oct 2026", "30 Sep 2026"].map((item) => (
              <button type="button" key={item} className={date === item ? "is-selected" : ""} onClick={() => { setDate(item); setOpenMenu(null); onAction(`Dashboard date: ${item}`); }}>{item}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
