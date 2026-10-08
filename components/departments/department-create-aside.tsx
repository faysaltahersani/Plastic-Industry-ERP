import { Icon } from "@/components/icons";

export function DepartmentCreateAside() {
  return (
    <aside className="company-create-aside" aria-label="Department setup guidance">
      <section className="company-guidance-card branch-create-guidance-card department-create-guidance-card">
        <span className="guidance-icon"><Icon name="shield" size={23} /></span>
        <h2>Department ownership</h2>
        <p>Departments group employees, approvals and cost center reporting.</p>
        <ul>
          <li><Icon name="check" size={14} />Keep department names clear</li>
          <li><Icon name="check" size={14} />Choose the correct company</li>
          <li><Icon name="check" size={14} />You can assign roles after saving</li>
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
