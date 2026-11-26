import { Cesium3DTileStyle } from "cesium";

/** Height bands used by the "Color by height" style and its legend. */
export const HEIGHT_BANDS = [
  { min: 300, color: "#7b2cbf", label: "300 m+" },
  { min: 200, color: "#c0392b", label: "200–300 m" },
  { min: 100, color: "#e67e22", label: "100–200 m" },
  { min: 50, color: "#f1c40f", label: "50–100 m" },
  { min: 25, color: "#2ecc71", label: "25–50 m" },
  { min: 0, color: "#3498db", label: "Under 25 m" },
];

const TOWER_MIN_HEIGHT = 150;

function buildHeightConditions() {
  return HEIGHT_BANDS.map(({ min, color }) => {
    const condition = min > 0 ? `\${Height} >= ${min}` : "true";
    return [condition, `color('${color}')`];
  });
}

export const BUILDING_STYLES = {
  plain: {
    label: "Plain white",
    style: new Cesium3DTileStyle({
      color: "color('white')",
    }),
  },
  height: {
    label: "Color by height",
    style: new Cesium3DTileStyle({
      color: { conditions: buildHeightConditions() },
    }),
  },
  towers: {
    label: `Highlight towers (${TOWER_MIN_HEIGHT} m+)`,
    style: new Cesium3DTileStyle({
      color: {
        conditions: [
          [`\${Height} >= ${TOWER_MIN_HEIGHT}`, "color('#ff3b30')"],
          ["true", "color('white', 0.25)"],
        ],
      },
    }),
  },
};

export const DEFAULT_STYLE_KEY = "height";
