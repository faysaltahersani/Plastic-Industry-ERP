import { Icon } from "@/components/icons";

export function CompanyCreateAside() {
  return (
    <aside className="company-create-aside" aria-label="Company setup guidance">
      <section className="company-guidance-card">
        <span className="guidance-icon"><Icon name="shield" size={23} /></span>
        <h2>Before you create a company</h2>
        <p>Company identity appears on invoices, purchase orders, import/export documents and financial reports.</p>
        <ul>
          <li><Icon name="check" size={14} />Use the registered legal name</li>
          <li><Icon name="check" size={14} />Verify tax and registration details</li>
          <li><Icon name="check" size={14} />You can add branches and factories after saving</li>
        </ul>
      </section>

      <section className="setup-checklist-card">
        <header><strong><i />Setup checklist</strong><span>2 / 3</span></header>
        <ul>
          <li><Icon name="check" size={14} />Identity fields prepared</li>
          <li><Icon name="check" size={14} />Location fields prepared</li>
          <li><Icon name="clock" size={14} />Final review pending</li>
        </ul>
        <div className="checklist-progress"><i /></div>
      </section>
    </aside>
  );
}
