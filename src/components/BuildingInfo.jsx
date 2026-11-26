import { formatPropertyValue } from "../utils/features";

/** Table of the selected building's properties. */
export function BuildingInfo({ properties }) {
  if (!properties) {
    return <p className="hint">Click a building to see its details.</p>;
  }

  return (
    <table className="info-table">
      <tbody>
        {Object.entries(properties).map(([name, value]) => (
          <tr key={name}>
            <th>{name}</th>
            <td>{formatPropertyValue(value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
