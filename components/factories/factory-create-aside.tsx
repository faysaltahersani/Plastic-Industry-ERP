import { Icon } from "@/components/icons";

export function FactoryCreateAside() {
  return (
    <aside className="company-create-aside" aria-label="Factory setup guidance">
      <section className="company-guidance-card branch-create-guidance-card factory-create-guidance-card">
        <span className="guidance-icon"><Icon name="shield" size={23} /></span>
        <h2>Factory structure</h2>
        <p>Machine, mold, production and maintenance records will link to this factory.</p>
        <ul>
          <li><Icon name="check" size={14} />Select the owning company</li>
          <li><Icon name="check" size={14} />Choose the main production process</li>
          <li><Icon name="check" size={14} />Add machines after creating the site</li>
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
