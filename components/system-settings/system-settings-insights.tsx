import { Icon, type IconName } from "@/components/icons";

const insights: Array<{ label: string; detail: string; value: string; icon: IconName; tone: string }> = [
  { label: "Backup schedule", detail: "Automatic daily backup", value: "02:00", icon: "shield", tone: "blue" },
  { label: "Last configuration update", detail: "System Administrator", value: "04 Oct", icon: "clock", tone: "mint" },
  { label: "Environment", detail: "Production workspace", value: "Healthy", icon: "document", tone: "orange" },
];

export function SystemSettingsInsights() {
  return (
    <section className="company-insights system-settings-insights" aria-label="System configuration insights">
      {insights.map((item) => (
        <article key={item.label}>
          <span className={`insight-icon insight-${item.tone}`}><Icon name={item.icon} size={19} /></span>
          <div><strong>{item.label}</strong><small>{item.detail}</small></div>
          <span className="insight-value">{item.value}</span>
        </article>
      ))}
    </section>
  );
}
