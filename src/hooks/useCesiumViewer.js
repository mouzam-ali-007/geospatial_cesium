import { useEffect, useState } from "react";
import { Terrain, Viewer } from "cesium";

import { INITIAL_VIEWPOINT } from "../config/viewpoints";
import { flyToViewpoint } from "../utils/camera";

const VIEWER_OPTIONS = {
  animation: false,
  timeline: false,
  baseLayerPicker: true,
  geocoder: true,
  sceneModePicker: false,
  navigationHelpButton: false,
  infoBox: false,
  selectionIndicator: false,
};

/** Creates a Cesium Viewer inside the given container and destroys it on unmount. */
export function useCesiumViewer(containerRef) {
  const [viewer, setViewer] = useState(null);

  useEffect(() => {
    const newViewer = new Viewer(containerRef.current, {
      ...VIEWER_OPTIONS,
      terrain: Terrain.fromWorldTerrain(),
    });

    newViewer.scene.globe.depthTestAgainstTerrain = true;
    flyToViewpoint(newViewer, INITIAL_VIEWPOINT, 0);

    setViewer(newViewer);

    return () => {
      if (!newViewer.isDestroyed()) {
        newViewer.destroy();
      }
      setViewer(null);
    };
  }, [containerRef]);

  return viewer;
}
