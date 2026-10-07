import { Icon } from "@/components/icons";

export function CompanyEditAside() {
  return (
    <aside className="company-create-aside" aria-label="Company update guidance">
      <section className="company-guidance-card company-edit-guidance-card">
        <span className="guidance-icon"><Icon name="shield" size={23} /></span>
        <h2>Changes and approvals</h2>
        <p>Updating legal information may require review before it appears on official documents.</p>
        <ul>
          <li><Icon name="check" size={14} />Changes are recorded in the audit log</li>
          <li><Icon name="check" size={14} />Existing transaction history is preserved</li>
          <li><Icon name="check" size={14} />Documents can be updated separately</li>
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
