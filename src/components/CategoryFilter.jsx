export default function CategoryFilter({ label, options, value, onChange }) {
  const fieldId = label.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="filter-panel">
      <label htmlFor={fieldId}>{label}</label>
      <select id={fieldId} value={value} onChange={onChange}>
        {options.map((option) => (
          <option key={option.value ?? option} value={option.value ?? option}>
            {option.label ?? option}
          </option>
        ))}
      </select>
    </div>
  )
}
