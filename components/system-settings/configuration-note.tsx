import { Icon } from "@/components/icons";

export function ConfigurationNote() {
  return (
    <aside className="system-settings-panel configuration-note-panel">
      <span className="configuration-note-icon"><Icon name="shield" size={21} /></span>
      <h2>Configuration note</h2>
      <p>Changes to numbering and fiscal defaults affect new documents only.</p>
      <ul>
        <li><Icon name="check" size={15} />Review before saving</li>
        <li><Icon name="check" size={15} />Admin permission required</li>
      </ul>
    </aside>
  );
}
