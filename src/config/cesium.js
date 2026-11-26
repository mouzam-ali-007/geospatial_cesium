import { Ion } from "cesium";

// Cesium ion asset: "New York City 3D Buildings"
export const NYC_BUILDINGS_ASSET_ID = 75343;

/**
 * Uses the token from .env when present. Otherwise CesiumJS keeps its
 * bundled evaluation (test) token, which is fine for local development.
 */
export function configureCesiumIon() {
  const token = import.meta.env.VITE_CESIUM_ION_TOKEN;

  if (token) {
    Ion.defaultAccessToken = token;
  }
}
