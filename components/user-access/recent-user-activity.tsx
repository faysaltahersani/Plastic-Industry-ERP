"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { recentUserActivity } from "./user-access-data";

export function RecentUserActivity() {
  const [showAll, setShowAll] = useState(false);
  const rows = showAll ? recentUserActivity : recentUserActivity.slice(0, 3);
  return (
    <section className="panel recent-user-activity-card" aria-label="Recent user activity">
      <header><div><h2>Recent user activity</h2><p>Latest access and role changes across the organization</p></div><button type="button" className="primary-button" onClick={() => setShowAll((current) => !current)}><Icon name="arrow-right" size={17} />{showAll ? "Show recent activity" : "View all activity"}</button></header>
      <div className="recent-user-table-wrap"><table className="recent-user-table"><thead><tr><th scope="col">User</th><th scope="col">Event</th><th scope="col">Module</th><th scope="col">Time</th><th scope="col">Result</th></tr></thead><tbody>{rows.map((activity) => <tr key={activity.id}><td data-label="User"><div className="recent-user-identity"><span>{activity.initials}</span><div><strong>{activity.name}</strong><small>{activity.email}</small></div></div></td><td data-label="Event">{activity.event}</td><td data-label="Module">{activity.module}</td><td data-label="Time">{activity.time}</td><td data-label="Result"><span className={`company-status status-${activity.result.toLowerCase()}`}><i />{activity.result}</span></td></tr>)}</tbody></table></div>
    </section>
  );
}
