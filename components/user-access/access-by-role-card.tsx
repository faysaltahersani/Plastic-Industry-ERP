import { Icon } from "@/components/icons";
import { roleGroups } from "./user-access-data";

export function AccessByRoleCard() {
  return (
    <article className="panel user-role-card">
      <div className="card-header"><div><h2>Access by role</h2><p>Assigned users across role groups</p></div></div>
      <div className="role-distribution-content">
        <div className="role-donut" role="img" aria-label="86 assigned users across four role groups"><div><strong>86</strong><span>assigned users</span></div></div>
        <dl className="distribution-legend">{roleGroups.map((item) => <div key={item.label}><dt><i className={`legend-${item.tone}`} />{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
      <footer className="role-policy-note"><Icon name="shield" size={15} /><span>9 roles follow least-privilege policy</span></footer>
    </article>
  );
}
