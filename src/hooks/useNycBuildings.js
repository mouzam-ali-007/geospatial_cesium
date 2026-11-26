import { useEffect, useState } from "react";
import { Cesium3DTileset } from "cesium";

import { NYC_BUILDINGS_ASSET_ID } from "../config/cesium";
import { BUILDING_STYLES } from "../config/buildingStyles";

/**
 * Loads the NYC 3D Buildings tileset into the viewer and keeps its style
 * and visibility in sync with the given options.
 */
export function useNycBuildings(viewer, { styleKey, visible }) {
  const [tileset, setTileset] = useState(null);
  const [error, setError] = useState(null);

  // Load the tileset once the viewer exists
  useEffect(() => {
    if (!viewer) return;

    let cancelled = false;
    let loadedTileset = null;

    async function loadTileset() {
      try {
        loadedTileset = await Cesium3DTileset.fromIonAssetId(NYC_BUILDINGS_ASSET_ID);

        if (cancelled || viewer.isDestroyed()) return;

        viewer.scene.primitives.add(loadedTileset);
        setTileset(loadedTileset);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError(err);
      }
    }

    loadTileset();

    return () => {
      cancelled = true;
      setTileset(null);

      if (loadedTileset && !viewer.isDestroyed()) {
        viewer.scene.primitives.remove(loadedTileset);
      }
    };
  }, [viewer]);

  // Apply the selected style
  useEffect(() => {
    if (tileset) {
      tileset.style = BUILDING_STYLES[styleKey].style;
    }
  }, [tileset, styleKey]);

  // Show or hide the buildings
  useEffect(() => {
    if (tileset) {
      tileset.show = visible;
    }
  }, [tileset, visible]);

  return {
    tileset,
    error,
    isLoading: !tileset && !error,
  };
}
