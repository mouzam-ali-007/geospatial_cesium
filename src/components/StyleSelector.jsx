import { BUILDING_STYLES } from "../config/buildingStyles";

/** Dropdown for choosing how buildings are colored. */
export function StyleSelector({ value, onChange, disabled }) {
  return (
    <select
      className="select"
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
    >
      {Object.entries(BUILDING_STYLES).map(([key, { label }]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </select>
  );
}
