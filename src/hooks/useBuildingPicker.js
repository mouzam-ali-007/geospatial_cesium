import { useEffect, useState } from "react";
import {
  Cesium3DTileFeature,
  Color,
  ScreenSpaceEventHandler,
  ScreenSpaceEventType,
} from "cesium";

import { readFeatureProperties } from "../utils/features";

const HIGHLIGHT_COLOR = Color.YELLOW;

/**
 * Lets the user click a building in the given tileset.
 * Highlights it and returns its properties (or null when nothing is selected).
 */
export function useBuildingPicker(viewer, tileset) {
  const [selectedProperties, setSelectedProperties] = useState(null);

  useEffect(() => {
    if (!viewer || !tileset) return;

    let highlighted = null;

    function clearHighlight() {
      if (highlighted && !viewer.isDestroyed()) {
        highlighted.feature.color = highlighted.originalColor;
      }
      highlighted = null;
    }

    function handleClick({ position }) {
      clearHighlight();

      const picked = viewer.scene.pick(position);
      const isBuilding =
        picked instanceof Cesium3DTileFeature && picked.tileset === tileset;

      if (!isBuilding) {
        setSelectedProperties(null);
        return;
      }

      highlighted = {
        feature: picked,
        originalColor: Color.clone(picked.color),
      };
      picked.color = HIGHLIGHT_COLOR;

      setSelectedProperties(readFeatureProperties(picked));
    }

    const handler = new ScreenSpaceEventHandler(viewer.scene.canvas);
    handler.setInputAction(handleClick, ScreenSpaceEventType.LEFT_CLICK);

    return () => {
      clearHighlight();
      handler.destroy();
      setSelectedProperties(null);
    };
  }, [viewer, tileset]);

  return selectedProperties;
}
