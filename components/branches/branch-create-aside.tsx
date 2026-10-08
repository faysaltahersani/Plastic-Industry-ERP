import { Icon } from "@/components/icons";

export function BranchCreateAside() {
  return (
    <aside className="company-create-aside" aria-label="Branch setup guidance">
      <section className="company-guidance-card branch-create-guidance-card">
        <span className="guidance-icon"><Icon name="shield" size={23} /></span>
        <h2>Branch setup</h2>
        <p>Branches organize transactions and teams by location. Each branch belongs to one company.</p>
        <ul>
          <li><Icon name="check" size={14} />Select the correct legal entity</li>
          <li><Icon name="check" size={14} />Use a unique branch code</li>
          <li><Icon name="check" size={14} />Assign staff after creating the branch</li>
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
