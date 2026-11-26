/** Returns a plain object of a 3D Tiles feature's non-empty properties. */
export function readFeatureProperties(feature) {
  const properties = {};

  for (const name of feature.getPropertyIds()) {
    const value = feature.getProperty(name);
    const isEmpty = value === undefined || value === null || value === "";

    if (!isEmpty) {
      properties[name] = value;
    }
  }

  return properties;
}

/** Formats a property value for display. */
export function formatPropertyValue(value) {
  if (typeof value === "number") {
    return Math.round(value * 100) / 100;
  }

  return String(value);
}
