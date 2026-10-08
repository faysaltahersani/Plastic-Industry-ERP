import { Icon } from "@/components/icons";

const fields = [
  { id: "default-company", label: "Default company", value: "Delta Polymer Industries Ltd.", options: ["Delta Polymer Industries Ltd.", "Bengal Flexipack Ltd.", "Prime PET Solutions Ltd."] },
  { id: "base-currency", label: "Base currency", value: "BDT · Bangladeshi Taka", options: ["BDT · Bangladeshi Taka", "USD · US Dollar", "EUR · Euro"] },
  { id: "time-zone", label: "Time zone", value: "Asia/Dhaka (GMT+6)", options: ["Asia/Dhaka (GMT+6)", "Asia/Kolkata (GMT+5:30)", "UTC (GMT+0)"] },
  { id: "date-format", label: "Date format", value: "DD MMM YYYY", options: ["DD MMM YYYY", "DD/MM/YYYY", "YYYY-MM-DD"] },
  { id: "language", label: "Language", value: "English", options: ["English", "Bangla"] },
  { id: "financial-year-start", label: "Financial year starts", value: "July", options: ["July", "January", "April"] },
];

export function OrganizationDefaults() {
  return (
    <section className="system-settings-panel organization-defaults-panel">
      <header>
        <h2>Organization defaults</h2>
        <p>Applied across the active company</p>
      </header>
      <div className="organization-defaults-grid">
        {fields.map((field) => (
          <label className="settings-field" key={field.id} htmlFor={field.id}>
            <span>{field.label} <b aria-hidden="true">*</b></span>
            <span className="settings-select-wrap">
              <select id={field.id} name={field.id} defaultValue={field.value}>
                {field.options.map((option) => <option key={option}>{option}</option>)}
              </select>
              <Icon name="chevron-down" size={13} />
            </span>
          </label>
        ))}
      </div>
    </section>
  );
}
