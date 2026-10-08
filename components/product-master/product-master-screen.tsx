"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { PageFilters } from "@/components/dashboard/top-bar";
import { AppShell, type Notify } from "@/components/layout/app-shell";
import {
  brands,
  colors,
  grades,
  productAttributes,
  products,
  sizes,
  subcategories,
  summarySets,
  units,
  type ProductMetric,
  type ProductRecord,
} from "./product-data";

export type ProductScreen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30;

type HeaderConfig = {
  breadcrumb: string;
  title: string;
  description: string;
  action?: string;
  href?: string;
  secondary?: boolean;
  icon?: IconName;
};

const headers: Record<ProductScreen, HeaderConfig> = {
  1: { breadcrumb: "Product & master data / Overview", title: "Product dashboard", description: "Monitor the complete product catalog, stock readiness and master-data quality.", action: "Add product", href: "/products/new" },
  2: { breadcrumb: "Product & master data / Products", title: "Product list", description: "Browse finished goods with current stock, pricing and approval status.", action: "Add product", href: "/products/new" },
  3: { breadcrumb: "Product & master data / Products", title: "Add product", description: "Create a finished-goods record with commercial and production details.", action: "Create product", icon: "check" },
  4: { breadcrumb: "Product & master data / Products", title: "Product details", description: "Review the full master record for a finished plastic product.", action: "Edit product", href: "/products/PDT-1001/edit", icon: "gear" },
  5: { breadcrumb: "Product & master data / Products", title: "Edit product", description: "Update approved product information and preserve a clear change trail.", action: "Save changes", icon: "check" },
  6: { breadcrumb: "Product & master data / Categories", title: "Product categories", description: "Organize the finished-goods catalog into consistent product families.", action: "Add category", href: "/product-categories/new" },
  7: { breadcrumb: "Product & master data / Categories", title: "Add category", description: "Create a new product family and configure its catalog rules.", action: "Create category", icon: "check" },
  8: { breadcrumb: "Product & master data / Sub-categories", title: "Sub-category management", description: "Refine product families for reporting, search and pricing.", action: "Add sub-category" },
  9: { breadcrumb: "Product & master data / Brands", title: "Brand management", description: "Maintain owned and customer brands with consistent labeling.", action: "Add brand" },
  10: { breadcrumb: "Product & master data / Variants", title: "Product variants", description: "Compare color, capacity and material combinations under one product.", action: "Add variant" },
  11: { breadcrumb: "Product & master data / SKUs", title: "SKU management", description: "Control sellable stock codes, barcode mapping and warehouse availability.", action: "Add SKU" },
  12: { breadcrumb: "Product & master data / Units", title: "Unit management", description: "Standardize quantities used in purchasing, production and sales.", action: "Add unit" },
  13: { breadcrumb: "Product & master data / Attributes", title: "Product attributes", description: "Define reusable technical properties for each product family.", action: "Add attribute" },
  14: { breadcrumb: "Product & master data / Grades", title: "Product grade", description: "Classify production quality and customer requirements.", action: "Add grade" },
  15: { breadcrumb: "Product & master data / Colors", title: "Product color", description: "Manage standardized shades and masterbatch references.", action: "Add color" },
  16: { breadcrumb: "Product & master data / Sizes", title: "Product size", description: "Maintain dimensions, capacities and standard size labels.", action: "Add size" },
  17: { breadcrumb: "Product & master data / Specification", title: "Product specification", description: "Central technical sheet for materials, dimensions and compliance.", action: "Edit specification", icon: "gear" },
  18: { breadcrumb: "Product & master data / Packaging", title: "Packaging configuration", description: "Define pack, carton and pallet patterns for finished goods.", action: "Add configuration" },
  19: { breadcrumb: "Product & master data / Barcodes", title: "Product barcode", description: "Generate and print scannable codes for product SKUs.", action: "Generate barcode" },
  20: { breadcrumb: "Product & master data / QR codes", title: "Product QR code", description: "Create traceable product links for customers and field teams.", action: "Generate QR code" },
  21: { breadcrumb: "Product & master data / Pricing", title: "Product price list", description: "Manage standard list prices across domestic and export channels.", action: "Create price list" },
  22: { breadcrumb: "Product & master data / Customer pricing", title: "Customer-specific price", description: "Maintain negotiated rates and contract validity by customer.", action: "Add agreement" },
  23: { breadcrumb: "Product & master data / Supplier mapping", title: "Supplier-specific product", description: "Link sourced products and components to approved suppliers.", action: "Add mapping" },
  24: { breadcrumb: "Product & master data / Costing", title: "Product cost history", description: "Track material, conversion and packaging costs over time.", action: "Export history", secondary: true, icon: "download" },
  25: { breadcrumb: "Product & master data / Batches", title: "Product batch", description: "Trace finished goods through production and quality release.", action: "Create batch" },
  26: { breadcrumb: "Product & master data / Lots", title: "Product lot", description: "Manage lot-level inventory and shipment traceability.", action: "Create lot" },
  27: { breadcrumb: "Product & master data / Status", title: "Product status", description: "Review lifecycle states and pending product approvals.", action: "View approvals", secondary: true, icon: "shield" },
  28: { breadcrumb: "Product & master data / Import", title: "Product import", description: "Track finished goods and trading items brought in from overseas.", action: "Add imported product" },
  29: { breadcrumb: "Product & master data / Bulk upload", title: "Bulk product upload", description: "Import a spreadsheet of products and validate records before publishing.", action: "Download template", secondary: true, icon: "download" },
  30: { breadcrumb: "Product & master data / History", title: "Product change history", description: "Audit every catalog, pricing and specification change.", action: "Export log", secondary: true, icon: "download" },
};

function ProductHeader({ screen, notify }: { screen: ProductScreen; notify: Notify }) {
  const config = headers[screen];
  const button = config.action && (config.href ? (
    <Link className={config.secondary ? "secondary-button product-heading-button" : "primary-button product-heading-button"} href={config.href}>
      <Icon name={config.icon ?? "plus"} size={16} />{config.action}
    </Link>
  ) : (
    <button type="button" className={config.secondary ? "secondary-button product-heading-button" : "primary-button product-heading-button"} onClick={() => notify(`${config.action} selected`)}>
      <Icon name={config.icon ?? "plus"} size={16} />{config.action}
    </button>
  ));

  return <div className="page-heading-row product-page-heading-row">
    <div className="page-heading"><p className="breadcrumb">{config.breadcrumb}</p><h1>{config.title}</h1><p>{config.description}</p></div>
    <div className="company-heading-actions"><PageFilters onAction={notify} />{button}</div>
  </div>;
}

function ProductSummary({ metrics }: { metrics: ProductMetric[] }) {
  return <section className="company-summary-grid product-summary-grid" aria-label="Product summary">{metrics.map((metric) =>
    <article className={`company-summary-card company-summary-${metric.tone}`} key={metric.label}>
      <span className="company-summary-icon"><Icon name={metric.icon} size={22} /></span>
      <div><p>{metric.label}</p><div className="company-summary-value"><strong>{metric.value}</strong><span>{metric.note}</span></div></div>
    </article>
  )}</section>;
}

function ProductImage({ product, className = "" }: { product: ProductRecord; className?: string }) {
  return <img className={`product-photo ${className}`} src={product.image} alt={product.name} />;
}

function ProductIdentity({ product, href }: { product: ProductRecord; href?: string }) {
  const content = <><ProductImage product={product} /><span><strong>{product.name}</strong><small>{product.code}</small></span></>;
  return href ? <Link href={href} className="product-identity">{content}</Link> : <div className="product-identity">{content}</div>;
}

function Status({ value }: { value: string }) {
  const tone = value.toLowerCase().replaceAll(" ", "-");
  return <span className={`company-status product-status status-${tone}`}><i />{value}</span>;
}

function ProductNotice({ children }: { children?: ReactNode }) {
  return <div className="product-notice"><Icon name="shield" size={16} /><span>{children ?? "Master-data changes are versioned and visible in Product Change History."}</span></div>;
}

function ProductPagination({ text }: { text: string }) {
  return <footer className="company-table-footer"><span>{text}</span><nav aria-label="Pagination"><button type="button" disabled>‹</button><button type="button" className="is-current">1</button><button type="button">2</button><button type="button">3</button><button type="button">›</button></nav></footer>;
}

function ProductToolbar({ query, setQuery, placeholder, notify }: { query: string; setQuery: (value: string) => void; placeholder: string; notify: Notify }) {
  return <div className="company-table-toolbar product-toolbar">
    <label className="company-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} /></label>
    <div className="company-view-controls"><label><span className="sr-only">Category</span><select defaultValue="All categories"><option>All categories</option><option>PET Bottles</option><option>Industrial Containers</option></select></label><label><span className="sr-only">Status</span><select defaultValue="All status"><option>All status</option><option>Active</option><option>Review</option></select></label><button type="button" className="export-button" onClick={() => notify("Export prepared")}><Icon name="download" size={15} />Export</button></div>
  </div>;
}

type TableRow = { product?: ProductRecord; cells: string[]; status: string };

function DirectoryTable({ title, metrics, columns, rows, placeholder, total, notify }: { title: string; metrics: ProductMetric[]; columns: string[]; rows: TableRow[]; placeholder: string; total: string; notify: Notify }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => rows.filter((row) => `${row.product?.name ?? ""} ${row.product?.code ?? ""} ${row.cells.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [query, rows]);
  return <>
    <ProductSummary metrics={metrics} />
    <section className="company-directory-panel product-directory-panel" aria-label={title}>
      <ProductToolbar query={query} setQuery={setQuery} placeholder={placeholder} notify={notify} />
      <div className="company-table-scroll"><table className="company-table product-table"><thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}<th /></tr></thead><tbody>{filtered.map((row, index) => <tr key={`${row.product?.code ?? row.cells[0]}-${index}`}>{row.product ? <td data-label={columns[0]}><ProductIdentity product={row.product} href={`/products/${row.product.code}`} /></td> : <td data-label={columns[0]}>{row.cells[0]}</td>}{(row.product ? row.cells : row.cells.slice(1)).map((cell, cellIndex) => <td key={`${cell}-${cellIndex}`} data-label={columns[cellIndex + 1]}>{cell}</td>)}<td data-label="Status"><Status value={row.status} /></td><td data-label="Actions"><button type="button" className="row-more-button" onClick={() => notify(`${row.product?.name ?? row.cells[0]} actions opened`)} aria-label="Open actions"><Icon name="more" size={16} /></button></td></tr>)}</tbody></table></div>
      <ProductPagination text={`Showing 1–${filtered.length} of ${total} records`} />
    </section>
    <ProductNotice />
  </>;
}

function ProductDirectory({ notify }: { notify: Notify }) {
  const rows = products.slice(0, 8).map((product) => ({ product, cells: [product.code, product.category, product.size, product.price, product.stock], status: product.status }));
  return <DirectoryTable title="Products" metrics={summarySets.products} columns={["Product", "Product code", "Category", "Size / UOM", "List price", "On hand", "Status"]} rows={rows} placeholder="Search product..." total="1,284" notify={notify} />;
}

function SimpleDirectory({ screen, notify }: { screen: ProductScreen; notify: Notify }) {
  if (screen === 8) return <DirectoryTable title="Sub-categories" metrics={summarySets.subcategories} columns={["Sub-category", "Parent category", "Code", "Products", "Status"]} rows={subcategories.map((row) => ({ cells: row.slice(0, 4), status: row[4] }))} placeholder="Search sub-category..." total="46" notify={notify} />;
  if (screen === 11) return <DirectoryTable title="SKUs" metrics={summarySets.skus} columns={["SKU / Product", "Variant", "Barcode", "Warehouse", "On hand", "Status"]} rows={products.slice(0, 7).map((product) => ({ product, cells: [product.variant, product.barcode, product.warehouse, product.stock], status: product.status }))} placeholder="Search SKU / product..." total="3,428" notify={notify} />;
  if (screen === 12) return <DirectoryTable title="Units" metrics={summarySets.units} columns={["Unit name", "Symbol", "Type", "Base unit", "Conversion", "Status"]} rows={units.map((row) => ({ cells: row.slice(0, 5), status: row[5] }))} placeholder="Search unit name..." total="18" notify={notify} />;
  if (screen === 14) return <DirectoryTable title="Grades" metrics={summarySets.grades} columns={["Grade", "Code", "Material", "Quality standard", "Products", "Status"]} rows={grades.map((row) => ({ cells: row.slice(0, 5), status: row[5] }))} placeholder="Search grade..." total="9" notify={notify} />;
  if (screen === 16) return <DirectoryTable title="Sizes" metrics={summarySets.sizes} columns={["Size label", "Measure", "Category", "Default UOM", "Products", "Status"]} rows={sizes.map((row) => ({ cells: row.slice(0, 5), status: row[5] }))} placeholder="Search size label..." total="86" notify={notify} />;

  const selected = products.slice(0, screen === 21 ? 8 : 6);
  const configs: Partial<Record<ProductScreen, { metrics: ProductMetric[]; columns: string[]; rows: TableRow[]; placeholder: string; total: string }>> = {
    21: { metrics: summarySets.pricing, columns: ["Product", "Domestic price", "Export price", "Unit", "Effective date", "Status"], rows: selected.map((product) => ({ product, cells: [product.price, product.code === "PDT-1001" ? "$ 0.071" : "$ —", "per piece", "01 Oct 2026"], status: product.status })), placeholder: "Search product...", total: "1,284" },
    22: { metrics: summarySets.customerPricing, columns: ["Product", "Customer", "Base price", "Agreed price", "Valid until", "Status"], rows: selected.map((product, index) => ({ product, cells: [["Fresh Drinks Ltd.", "City Foods BD", "AgroPack Traders", "Delta Logistics", "Bengal Export Hub", "Prime Beverages"][index], product.price, ["৳ 7.95", "৳ 23.80", "৳ 18.40", "৳ 535.00", "৳ 229.00", "৳ 4.85"][index], index === 4 ? "31 Oct 2026" : "31 Dec 2026"], status: index === 4 ? "Expiring" : "Active" })), placeholder: "Search product...", total: "184" },
    23: { metrics: summarySets.suppliers, columns: ["Product", "Supplier", "Supplier code", "Lead time", "Purchase rate", "Status"], rows: selected.map((product, index) => ({ product, cells: [["Dhaka PET Components", "Bengal Industrial Plastics", "Prime Molding Ltd.", "Eastern Woven Works", "Gazi Polymer Works", "Chattogram Films"][index], ["DPC-PET-500", "BIP-CAN-5L", "PML-FOOD-1L", "EWW-SACK-25", "GPW-CRATE-60", "CF-STRETCH-15"][index], `${7 + index} days`, ["৳ 6.10", "৳ 132.00", "৳ 19.40", "৳ 14.25", "৳ 440.00", "৳ 187.00"][index]], status: index === 5 ? "Review" : index % 3 === 0 ? "Preferred" : "Approved" })), placeholder: "Search product...", total: "324" },
    25: { metrics: summarySets.batches, columns: ["Batch / Product", "Production date", "Factory", "Quantity", "QA release", "Status"], rows: selected.map((product, index) => ({ product, cells: [["27 Sep 2026", "29 Sep 2026", "01 Oct 2026", "02 Oct 2026", "04 Oct 2026", "05 Oct 2026"][index], index === 2 || index === 5 ? "Narayanganj" : "Gazipur Plant", ["24,000 pcs", "1,200 pcs", "8,000 pcs", "15,000 pcs", "700 pcs", "2,400 rolls"][index], index < 4 ? `${28 + index} Sep 2026` : "Pending"], status: index < 4 ? "Released" : "Review" })), placeholder: "Search batch / product...", total: "126" },
    26: { metrics: summarySets.lots, columns: ["Lot / Product", "Batch", "Location", "Available", "Reserved", "Status"], rows: selected.map((product, index) => ({ product, cells: [`BCH-26${String(927 + index).padStart(4, "0")}-00${index + 1}`, index > 3 ? "QC-HOLD" : `FG-A0${index + 3}`, ["18,200 pcs", "840 pcs", "5,600 pcs", "10,000 pcs", "700 pcs", "2,400 rolls"][index], index > 3 ? "0 pcs" : ["5,800 pcs", "360 pcs", "2,400 pcs", "5,000 pcs"][index]], status: index > 3 ? "Quarantine" : "Available" })), placeholder: "Search lot / product...", total: "486" },
    28: { metrics: summarySets.imports, columns: ["Imported product", "Origin", "HS code", "Supplier", "Landed cost", "Status"], rows: [products[7], products[9], products[10], products[8], products[5], products[4]].map((product, index) => ({ product, cells: [["China", "China", "India", "Malaysia", "Thailand", "China"][index], ["3917.40.00", "3923.30.00", "3923.90.00", "3923.50.00", "3920.10.00", "3923.10.00"][index], ["Shenzhen Polytech", "Guangzhou PET Co.", "Indo Plastics Ltd.", "KL Closures", "Thai Film Works", "Ningbo Moulding"][index], ["$ 0.42 / pc", "$ 0.031 / pc", "$ 13.80 / pc", "$ 0.007 / pc", "$ 1.28 / kg", "$ 3.60 / pc"][index]], status: index === 2 || index === 5 ? "Review" : "Active" })), placeholder: "Search imported product...", total: "146" },
  };
  const config = configs[screen];
  if (!config) return null;
  return <DirectoryTable title={headers[screen].title} {...config} notify={notify} />;
}

function ProductDashboard({ notify }: { notify: Notify }) {
  const featured = [products[0], products[1], products[2], products[4]];
  return <>
    <ProductSummary metrics={summarySets.overview} />
    <section className="product-dashboard-grid">
      <article className="product-panel catalog-growth"><header><div><h2>Catalog growth</h2><p>Monthly product and active SKU additions</p></div><button type="button" onClick={() => notify("Catalog report opened")}>View report →</button></header><div className="product-chart-legend"><i className="blue" />New products<i className="mint" />Active SKUs</div><div className="product-bar-chart">{[44, 54, 48, 68, 58, 77, 88].map((height, index) => <span key={index} style={{ height: `${height}%` }} className={index % 2 ? "mint" : "blue"}><small>{["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"][index]}</small></span>)}</div></article>
      <article className="product-panel category-mix"><header><div><h2>Category mix</h2><p>By active catalog records</p></div><b>12 categories</b></header><div className="category-mix-body"><div className="product-donut"><strong>12</strong></div><ul><li><i className="blue" />Containers <b>38%</b></li><li><i className="mint" />Packaging <b>25%</b></li><li><i className="orange" />Films <b>16%</b></li><li><i className="violet" />Other <b>21%</b></li></ul></div></article>
    </section>
    <section className="product-panel featured-products"><header><h2>Featured products</h2><Link href="/products">View catalog →</Link></header><div className="featured-product-grid">{featured.map((product) => <Link key={product.code} href={`/products/${product.code}`} className="featured-product-card"><ProductImage product={product} /><strong>{product.name}</strong><small>{product.code} · {product.category}</small><footer><b>{product.price}</b><span>{product.stock} in stock</span></footer></Link>)}</div></section>
  </>;
}

const field = (label: string, value: string, required = false) => <label key={label}><span className="field-label">{label}{required && <i> *</i>}</span><input defaultValue={value} /></label>;
const selectField = (label: string, value: string, required = false) => <label key={label}><span className="field-label">{label}{required && <i> *</i>}</span><select defaultValue={value}><option>{value}</option><option>Active</option><option>Draft</option><option>Review</option></select></label>;

function Checklist() {
  return <aside className="product-form-aside"><section className="product-image-card"><h2>Product image</h2><ProductImage product={products[0]} /><small>JPG or PNG · minimum 800 × 800 px</small></section><section className="product-checklist"><h2>Publishing checklist</h2><p>Complete required fields before activating the product.</p>{["Product identity confirmed", "Category and SKU assigned", "Specifications reviewed", "Pricing approved"].map((item) => <div key={item}><Icon name="check" size={14} />{item}</div>)}</section></aside>;
}

function ProductForm({ edit, notify }: { edit?: boolean; notify: Notify }) {
  const submit = (event: React.FormEvent) => { event.preventDefault(); notify(edit ? "Product changes saved" : "Product created"); };
  return <div className="product-form-layout"><form className="company-form-panel product-form-panel" onSubmit={submit}>
    <section className="company-form-section"><div className="product-form-heading"><h2>{edit ? "Product identity" : "Basic information"}</h2><p>{edit ? "Primary fields on the approved record." : "Identify the product in the catalog."}</p></div><div className="company-field-grid">{field("Product name", "PET Beverage Bottle 500ml", true)}{field("Product code", edit ? "PDT-1001" : "Auto-generated: PDT-1013", true)}{selectField("Category", "PET Bottles", true)}{selectField("Sub-category", "Beverage Bottles")}{selectField("Brand", "Delta Polymer")}{selectField(edit ? "Product status" : "Product type", edit ? "Active" : "Finished Goods")}</div></section>
    <section className="company-form-section"><div className="product-form-heading"><h2>{edit ? "Technical attributes" : "Variant & inventory"}</h2><p>{edit ? "Changes here may affect existing SKUs." : "Define attributes used for stock and sales."}</p></div><div className="company-field-grid">{selectField("Base material", "PET")}{selectField("Color", edit ? "Transparent" : "Clear")}{selectField("Capacity", "500 ml")}{selectField(edit ? "Net weight" : "Unit of measure", edit ? "22 g" : "Pieces")}{selectField(edit ? "Neck finish" : "Default warehouse", edit ? "28 mm PCO" : "Gazipur Finished Goods")}{selectField(edit ? "Food contact grade" : "Reorder point", edit ? "Approved" : "10,000 pcs")}</div></section>
    <section className="company-form-section"><div className="product-form-heading"><h2>Commercial settings</h2><p>{edit ? "Current price and reorder control." : "Maintain list price and tax classification."}</p></div><div className="company-field-grid">{field(edit ? "List price" : "Selling price", "৳ 8.50")}{selectField(edit ? "Reorder point" : "Tax category", edit ? "10,000 pcs" : "VAT 7.5%")}{selectField(edit ? "Tax category" : "Export eligible", edit ? "VAT 7.5%" : "Yes")}{selectField(edit ? "Export eligible" : "Status", edit ? "Yes" : "Draft")}</div></section>
    <footer className="company-form-footer"><span><Icon name="shield" size={14} />Draft saved locally</span><div><Link href={edit ? "/products/PDT-1001" : "/products"} className="secondary-button"><Icon name="arrow-right" size={14} />Cancel</Link><button type="submit" className="primary-button"><Icon name="check" size={15} />{edit ? "Save changes" : "Create product"}</button></div></footer>
  </form><Checklist /></div>;
}

function CategoryForm({ notify }: { notify: Notify }) {
  return <div className="product-form-layout"><form className="company-form-panel product-form-panel" onSubmit={(event) => { event.preventDefault(); notify("Category created"); }}><section className="company-form-section"><div className="product-form-heading"><h2>Category identity</h2><p>Name, code and hierarchy.</p></div><div className="company-field-grid">{field("Category name", "Pipe & Fittings", true)}{field("Category code", "CAT-013", true)}{selectField("Parent category", "No parent category")}{field("Display order", "13")}</div></section><section className="company-form-section"><div className="product-form-heading"><h2>Catalog settings</h2><p>Control how products are shown and classified.</p></div><div className="company-field-grid">{field("Category description", "PVC and HDPE pipe accessories")}{selectField("Default UOM", "Pieces")}{selectField("Status", "Active")}{selectField("Export category", "Enabled")}</div></section><footer className="company-form-footer"><span><Icon name="shield" size={14} />Changes are recorded in the master-data log.</span><div><Link href="/product-categories" className="secondary-button"><Icon name="arrow-right" size={14} />Cancel</Link><button className="primary-button" type="submit"><Icon name="check" size={15} />Create category</button></div></footer></form><aside className="product-form-aside"><section className="product-checklist product-guidance"><h2>Category guidance</h2><p>Use stable names and short codes that can be reused by the sales, inventory and production teams.</p>{["Choose one clear category owner", "Avoid overlapping families", "Changes are tracked automatically"].map((item) => <div key={item}><Icon name="check" size={14} />{item}</div>)}</section></aside></div>;
}

function ProductDetails({ notify }: { notify: Notify }) {
  const [activeImage, setActiveImage] = useState(products[0].image);
  const [tab, setTab] = useState("Overview");
  const details = [["SKU", "PET-BTL-500-CLR"], ["Material", "PET resin"], ["Color", "Transparent"], ["Capacity", "500 ml"], ["List price", "৳ 8.50"], ["Stock on hand", "42,800 pcs"], ["Weight", "22 g"], ["Origin", "Bangladesh"], ["Export status", "Eligible"]];
  return <section className="product-detail-layout"><article className="product-gallery product-panel"><img src={activeImage} alt="PET Beverage Bottle 500ml" /><div>{[products[0].image, products[0].image, products[0].image].map((image, index) => <button type="button" key={index} className={activeImage === image ? "is-active" : ""} onClick={() => setActiveImage(image)}><img src={image} alt={`Bottle view ${index + 1}`} /></button>)}</div><footer><Status value="Active" /><span>Image set: 3 of 5</span></footer></article><div className="product-detail-copy"><article className="product-panel product-detail-summary"><header><div><h2>PET Beverage Bottle 500ml</h2><p>PDT-1001 · Finished Goods · PET Bottles</p></div><Status value="Active" /></header><dl>{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></article><article className="product-panel product-description-card"><div className="product-tabs">{["Overview", "Variants", "Specifications", "Pricing", "History"].map((item) => <button type="button" key={item} className={tab === item ? "is-active" : ""} onClick={() => setTab(item)}>{item}</button>)}</div><h3>{tab === "Overview" ? "Product description" : `${tab} summary`}</h3><p>{tab === "Overview" ? "Lightweight, food-contact approved PET beverage bottle designed for carbonated and still drinks." : `Approved ${tab.toLowerCase()} information for PET Beverage Bottle 500ml.`}</p><div className="product-insight-row">{[["Available variants", "Clear, blue tint", "4 SKUs"], ["Packaging", "Shrink wrap", "100 pcs"], ["Lead time", "Standard production", "7 days"]].map((item) => <div key={item[0]}><small>{item[0]}</small><strong>{item[1]}</strong><b>{item[2]}</b></div>)}</div></article></div></section>;
}

function CatalogCards({ screen, notify }: { screen: 6 | 9 | 10 | 13 | 15; notify: Notify }) {
  if (screen === 6) return <><ProductSummary metrics={summarySets.categories} /><section className="product-card-grid category-card-grid">{[[products[0], "PET Bottles", "186 products"], [products[1], "Industrial Containers", "148 products"], [products[2], "Food Packaging", "132 products"], [products[3], "Woven Packaging", "96 products"]].map(([product, name, count]) => { const item = product as ProductRecord; return <article className="catalog-card" key={name as string}><ProductImage product={item} /><h3>{name as string}</h3><p>{count as string}</p><footer><span>Active catalog</span><button type="button" onClick={() => notify(`${name} opened`)}>View →</button></footer></article>; })}</section><section className="product-panel compact-list"><header><h2>All categories</h2><button type="button" onClick={() => notify("Category hierarchy opened")}>Manage hierarchy →</button></header>{[["Flexible Films", "172 products · 6 sub-categories"], ["Household Products", "124 products · 5 sub-categories"], ["Closures & Caps", "102 products · 4 sub-categories"]].map((item) => <div key={item[0]}><Icon name="app-grid" size={15} /><strong>{item[0]}</strong><span>{item[1]}</span></div>)}</section></>;
  if (screen === 9) return <><ProductSummary metrics={summarySets.brands} /><section className="brand-grid">{brands.map(([name, type, note, image]) => <button type="button" className="brand-card" key={name} onClick={() => notify(`${name} selected`)}><img src={image} alt="" /><span><strong>{name}</strong><small>{type}</small><b>{note}</b></span></button>)}</section><ProductNotice>Brand artwork and product photos are linked to each product record, not to the master brand itself.</ProductNotice></>;
  if (screen === 10) return <><ProductSummary metrics={summarySets.variants} /><section className="product-panel variant-panel"><header><h2>PET Beverage Bottle 500ml · variants</h2><Link href="/products/PDT-1001">Parent PDT-1001</Link></header><div className="variant-grid">{[["Clear · 500ml", "PET-BTL-500-CLR", "42,800 pcs"], ["Blue tint · 500ml", "PET-BTL-500-BLU", "13,600 pcs"], ["Clear · 750ml", "PET-BTL-750-CLR", "21,400 pcs"], ["Green tint · 500ml", "PET-BTL-500-GRN", "8,920 pcs"]].map((item) => <button type="button" key={item[1]} className="variant-card" onClick={() => notify(`${item[0]} selected`)}><ProductImage product={products[0]} /><strong>{item[0]}</strong><small>{item[1]}</small><footer><b>৳ 8.50</b><span>{item[2]}</span></footer></button>)}</div></section><ProductNotice>Variants inherit the parent specification; SKU-level values can override color, size and packaging.</ProductNotice></>;
  if (screen === 13) return <><ProductSummary metrics={summarySets.attributes} /><section className="attribute-grid">{productAttributes.map(([name, values, type]) => <button key={name} type="button" className="attribute-card" onClick={() => notify(`${name} attribute opened`)}><span><Icon name="app-grid" size={17} /></span><strong>{name}</strong><small>{values}</small><b>{type}</b></button>)}</section><ProductNotice>Required attributes are validated when products or variants move from Draft to Active.</ProductNotice></>;
  return <><ProductSummary metrics={summarySets.colors} /><section className="color-grid">{colors.map(([name, note, value]) => <button type="button" className="color-card" key={name} onClick={() => notify(`${name} selected`)}><i style={{ background: value }} /><strong>{name}</strong><small>{note}</small><b>{value}</b></button>)}</section></>;
}

function Specification() {
  const specs = [["Material", "Virgin PET"], ["Capacity", "500 ± 5 ml"], ["Weight", "22 ± 0.5 g"], ["Neck finish", "28 mm PCO"], ["Height", "205 ± 2 mm"], ["Diameter", "65 ± 1 mm"], ["Wall thickness", "0.35 mm"], ["Transparency", "Clear"], ["Food contact", "Certified"]];
  return <><section className="product-panel specification-hero"><ProductImage product={products[0]} /><div><h2>{products[0].name}</h2><p>PDT-1001 · Specification version 3.2 · Approved</p></div></section><section className="specification-grid"><article className="product-panel"><h2>Technical properties</h2><dl>{specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></article><article className="product-panel compliance-card"><h2>Compliance & documents</h2>{[["Food-contact declaration", "Approved · 2026"], ["Migration test report", "Attached · PDF"], ["Customer drawing", "Revision C"], ["QC inspection plan", "QC-PET-028"]].map((item) => <div key={item[0]}><Icon name="document" size={15} /><span>{item[0]}</span><b>{item[1]}</b></div>)}<ProductNotice>Specification changes require QA approval before they become effective.</ProductNotice></article></section></>;
}

function Packaging() {
  const values = [["Primary pack", "Shrink wrap"], ["Units per pack", "100 pcs"], ["Packs per carton", "4"], ["Units per carton", "400 pcs"], ["Cartons per pallet", "60"], ["Units per pallet", "24,000 pcs"]];
  return <><ProductSummary metrics={summarySets.packaging} /><section className="specification-grid packaging-grid"><article className="product-panel packaging-card"><div className="packaging-product"><ProductImage product={products[0]} /><span><h2>{products[0].name}</h2><p>Default configuration · PKG-001</p></span></div><dl>{values.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></article><article className="product-panel sequence-card"><h2>Packing sequence</h2>{["100 bottles in shrink wrap", "4 wraps in corrugated carton", "60 cartons per standard pallet", "Stretch wrap and export label"].map((item, index) => <div key={item}><i>{index + 1}</i><span>{item}</span></div>)}<ProductNotice>Validated pallet load: 24,000 units · Gross weight 612 kg.</ProductNotice></article></section></>;
}

function CodesPage({ qr, notify }: { qr?: boolean; notify: Notify }) {
  const selected = qr ? [products[0], products[4], products[10]] : [products[0], products[1], products[2]];
  return <><ProductSummary metrics={summarySets[qr ? "qrcodes" : "barcodes"]} /><section className="code-card-grid">{selected.map((product) => <article className="product-panel code-card" key={product.code}>{!qr && <ProductImage product={product} />}{qr ? <div className="fake-qr" aria-label="QR code"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div> : <div className="fake-barcode" aria-label="Barcode" />}<h2>{product.name}</h2><strong>{qr ? `plasticpro.bd/p/${product.code.toLowerCase()}` : product.barcode}</strong><small>{!qr && `${product.code} · EAN-13`}</small><div><button type="button" className="secondary-button" onClick={() => notify(`${qr ? "QR code" : "Label"} downloaded`)}><Icon name="download" size={15} />{qr ? "Download" : "Print label"}</button>{qr && <button type="button" className="secondary-button" onClick={() => window.print()}><Icon name="document" size={15} />Print</button>}</div></article>)}</section><ProductNotice>{qr ? "Each code resolves to product identity, batch information and approved specification." : "Barcode values remain tied to SKU identity, even when prices or specifications change."}</ProductNotice></>;
}

function CostHistory() {
  return <><ProductSummary metrics={[{ label: "Current standard", value: "৳ 6.12", note: "PET Bottle 500ml", icon: "app-grid", tone: "blue" }, { label: "Previous cost", value: "৳ 5.94", note: "September 2026", icon: "clock", tone: "mint" }, { label: "Cost change", value: "+3.0%", note: "Month over month", icon: "document", tone: "violet" }, { label: "Target margin", value: "28%", note: "Domestic list", icon: "check", tone: "orange" }]} /><section className="cost-grid"><article className="product-panel cost-trend"><header><h2>Cost trend · PET Bottle 500ml</h2><b>Last 7 months</b></header><div className="product-bar-chart">{[56, 59, 62, 60, 71, 76, 83].map((height, index) => <span key={index} style={{ height: `${height}%` }} className={index % 2 ? "mint" : "blue"}><small>{["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"][index]}</small></span>)}</div></article><article className="product-panel cost-breakdown"><h2>Latest cost breakdown</h2>{[["PET resin", "৳ 3.65", "60%"], ["Conversion", "৳ 1.42", "23%"], ["Packaging", "৳ 0.72", "12%"], ["Overhead", "৳ 0.33", "5%"]].map((item) => <div key={item[0]}><span>{item[0]}</span><b>{item[1]}</b><small>{item[2]}</small></div>)}<ProductNotice>Approved standard cost effective 01 Oct 2026.</ProductNotice></article></section><section className="product-panel revision-panel"><header><h2>Cost revision history</h2><button type="button">View all →</button></header><div>{[["Oct 2026", "+3.0%", "৳ 6.12"], ["Sep 2026", "+1.7%", "৳ 5.94"], ["Aug 2026", "+2.1%", "৳ 5.84"], ["Jul 2026", "−0.8%", "৳ 5.72"]].map((item) => <article key={item[0]}><span><Icon name="calendar" size={17} /></span><strong>{item[0]}</strong><small>{item[1]}</small><b>{item[2]}</b></article>)}</div></section></>;
}

function StatusBoard() {
  const groups = [{ title: "Draft", items: [products[6], products[10], products[11]] }, { title: "Under review", items: [products[4], products[5], products[7]] }, { title: "Active", items: [products[0], products[1], products[2], products[3]] }];
  return <><ProductSummary metrics={summarySets.status} /><section className="status-board">{groups.map((group) => <article key={group.title}><header><h2>{group.title}</h2><b>{group.items.length}</b></header>{group.items.map((product) => <Link href={`/products/${product.code}`} key={product.code}><ProductImage product={product} /><span><strong>{product.name}</strong><small>{product.code} · {group.title}</small></span></Link>)}</article>)}</section><ProductNotice>Activation requires complete specifications, pricing and QA-approved product imagery.</ProductNotice></>;
}

function BulkUpload({ notify }: { notify: Notify }) {
  const [file, setFile] = useState("product_catalog_oct_2026.xlsx");
  return <><ProductSummary metrics={summarySets.upload} /><section className="upload-grid"><article className="product-panel upload-card"><h2>Upload product file</h2><label className="upload-dropzone"><Icon name="download" size={27} /><strong>Drag your XLSX or CSV file here</strong><span>or choose a file from your computer · max 10 MB</span><input type="file" accept=".xlsx,.csv" onChange={(event) => setFile(event.target.files?.[0]?.name ?? file)} /></label><div className="upload-file"><span>Selected file: {file}</span><Status value="Validated" /></div><div className="upload-progress"><i /></div><footer><span>95% of rows can be imported</span><b>238 / 250 ready</b></footer></article><article className="product-panel validation-card"><h2>Validation summary</h2>{[["check", "238 valid product records"], ["clock", "9 missing optional attributes"], ["close", "3 duplicate product codes"], ["check", "Images matched by SKU"]].map(([icon, text]) => <div key={text}><span><Icon name={icon as IconName} size={14} /></span>{text}</div>)}<button type="button" className="primary-button" onClick={() => notify("238 valid records imported")}><Icon name="check" size={15} />Import valid records</button></article></section><section className="product-panel upload-preview"><header><h2>Preview rows</h2><button type="button" onClick={() => notify("Error report downloaded")}>Download error report →</button></header><div>{products.slice(0, 3).map((product) => <ProductIdentity key={product.code} product={product} />)}</div></section></>;
}

function ChangeHistory() {
  const events = [["List price updated · PET Beverage Bottle 500ml", "Sadia Rahman changed ৳ 8.25 → ৳ 8.50 · PDT-1001", "07 Oct · 10:42"], ["Specification v3.2 approved · PET Beverage Bottle", "Nusrat Jahan approved neck-finish tolerance", "07 Oct · 09:56"], ["New variant created · HDPE Chemical Can 5L", "Mahmud Rahman added amber 5L SKU", "06 Oct · 16:30"], ["Product image replaced · PP Food Container 1L", "Farhana Islam uploaded approved catalog photo", "06 Oct · 15:08"], ["Batch released · PET Preform 28mm", "QA team released BCH-261004-015", "06 Oct · 13:22"], ["Customer price agreement updated", "Arif Chowdhury approved Fresh Drinks rate", "05 Oct · 11:45"], ["Product status changed · HDPE Storage Crate", "Review → Active after master-data check", "05 Oct · 10:12"]];
  return <><ProductSummary metrics={summarySets.history} /><section className="product-panel history-panel"><header><h2>Latest product changes</h2><b>All users · Last 7 days</b></header>{events.map((event) => <article key={event[0]}><i /><span><strong>{event[0]}</strong><small>{event[1]}</small></span><time>{event[2]}</time></article>)}</section><ProductNotice>Every change records the actor, timestamp, old value, new value and approval outcome.</ProductNotice></>;
}

function ProductMasterMain({ screen, notify }: { screen: ProductScreen; notify: Notify }) {
  let body: ReactNode;
  if (screen === 1) body = <ProductDashboard notify={notify} />;
  else if (screen === 2) body = <ProductDirectory notify={notify} />;
  else if (screen === 3) body = <ProductForm notify={notify} />;
  else if (screen === 4) body = <ProductDetails notify={notify} />;
  else if (screen === 5) body = <ProductForm edit notify={notify} />;
  else if (screen === 7) body = <CategoryForm notify={notify} />;
  else if ([6, 9, 10, 13, 15].includes(screen)) body = <CatalogCards screen={screen as 6 | 9 | 10 | 13 | 15} notify={notify} />;
  else if ([8, 11, 12, 14, 16, 21, 22, 23, 25, 26, 28].includes(screen)) body = <SimpleDirectory screen={screen} notify={notify} />;
  else if (screen === 17) body = <Specification />;
  else if (screen === 18) body = <Packaging />;
  else if (screen === 19) body = <CodesPage notify={notify} />;
  else if (screen === 20) body = <CodesPage qr notify={notify} />;
  else if (screen === 24) body = <CostHistory />;
  else if (screen === 27) body = <StatusBoard />;
  else if (screen === 29) body = <BulkUpload notify={notify} />;
  else body = <ChangeHistory />;
  return <main className="main-content product-master-main" id="main-content"><ProductHeader screen={screen} notify={notify} />{body}</main>;
}

export function ProductMasterScreen({ screen }: { screen: ProductScreen }) {
  return <AppShell section="products">{(notify) => <ProductMasterMain screen={screen} notify={notify} />}</AppShell>;
}
