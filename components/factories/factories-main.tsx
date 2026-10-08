"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import type { Notify } from "@/components/layout/app-shell";
import { addedFactoriesKey, initialFactories, type Factory } from "./factories-data";
import { FactoryInsights, FactorySummary } from "./factory-summary";
import { FactoriesTable } from "./factories-table";

export function FactoriesMain({ notify }: { notify: Notify }) {
  const [factories, setFactories] = useState(initialFactories);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(addedFactoriesKey) ?? "[]") as Factory[];
      if (Array.isArray(saved) && saved.length) setFactories([...initialFactories, ...saved]);
    } catch {
      window.localStorage.removeItem(addedFactoriesKey);
    }
  }, []);

  const deactivateFactory = (id: number) => {
    setFactories((current) => current.map((factory) => factory.id === id ? { ...factory, status: "Inactive" } : factory));
    notify("Factory deactivated");
  };

  return (
    <main className="main-content factories-main" id="main-content">
      <div className="page-heading-row companies-heading-row">
        <div className="page-heading"><p className="breadcrumb">Organization / Factories</p><h1>Factories</h1><p>Monitor production sites, capacity and operating status.</p></div>
        <div className="company-heading-actions"><PageFilters onAction={notify} /><Link href="/factories/new" className="primary-button add-factory-button"><Icon name="plus" size={18} />Add factory</Link></div>
      </div>
      <FactorySummary factories={factories} />
      <FactoriesTable factories={factories} notify={notify} onDeactivate={deactivateFactory} />
      <FactoryInsights />
    </main>
  );
}
