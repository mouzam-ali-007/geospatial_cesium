import { HEIGHT_BANDS } from "../config/buildingStyles";

/** Color key for the "Color by height" style. */
export function HeightLegend() {
  return (
    <ul className="legend">
      {HEIGHT_BANDS.map(({ color, label }) => (
        <li key={label} className="legend__item">
          <span className="legend__swatch" style={{ background: color }} />
          {label}
        </li>
      ))}
    </ul>
  );
}
