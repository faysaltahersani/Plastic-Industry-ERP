import type { Notify } from "@/components/layout/app-shell";

const numbering = [
  { label: "Purchase order", prefix: "PO-2026-", next: "000148" },
  { label: "Sales invoice", prefix: "INV-2026-", next: "000527" },
  { label: "Production order", prefix: "PRO-2026-", next: "000324" },
  { label: "Goods receipt", prefix: "GRN-2026-", next: "000278" },
];

export function DocumentNumbering({ notify }: { notify: Notify }) {
  return (
    <section className="system-settings-panel document-numbering-panel">
      <header>
        <h2>Document numbering</h2>
        <p>Unique prefixes for business documents</p>
      </header>
      <div className="document-numbering-grid">
        {numbering.map((item) => (
          <button type="button" key={item.label} onClick={() => notify(`${item.label} numbering selected`)}>
            <span>{item.label}</span>
            <strong>{item.prefix}</strong>
            <small>Next: <b>{item.next}</b></small>
          </button>
        ))}
      </div>
    </section>
  );
}
