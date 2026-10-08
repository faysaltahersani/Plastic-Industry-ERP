import { Icon } from "@/components/icons";
import type { Notify } from "@/components/layout/app-shell";
import { accessQuickActions } from "./user-access-data";

export function AccessQuickActions({ notify }: { notify: Notify }) {
  return (
    <article className="panel user-access-quick-card">
      <div className="card-header"><div><h2>Quick actions</h2><p>Manage access in one step</p></div></div>
      <div className="quick-grid">{accessQuickActions.map((action) => <button type="button" className={`quick-action quick-${action.tone}`} key={action.label} onClick={() => notify(`${action.label} selected`)}><Icon name={action.icon} size={22} /><span>{action.label}</span></button>)}</div>
    </article>
  );
}
