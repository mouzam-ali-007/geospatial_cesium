import { useEffect, useRef, useState } from "react";

import { DEFAULT_STYLE_KEY } from "./config/buildingStyles";
import { VIEWPOINTS } from "./config/viewpoints";
import { useBuildingPicker } from "./hooks/useBuildingPicker";
import { useCesiumViewer } from "./hooks/useCesiumViewer";
import { useNycBuildings } from "./hooks/useNycBuildings";
import { usePhotorealisticTiles } from "./hooks/usePhotorealisticTiles";
import { flyToViewpoint } from "./utils/camera";

import { BuildingInfo } from "./components/BuildingInfo";
import { ControlPanel } from "./components/ControlPanel";
import { HeightLegend } from "./components/HeightLegend";
import { PanelSection } from "./components/PanelSection";
import { PhotorealToggle } from "./components/PhotorealToggle";
import { StatusMessage } from "./components/StatusMessage";
import { StyleSelector } from "./components/StyleSelector";
import { ViewpointList } from "./components/ViewpointList";

const PHOTOREAL_ERROR_MESSAGE =
  "Photorealistic tiles are not available with this token. " +
  "Add your own Cesium ion token in .env to enable them.";

export default function App() {
  const containerRef = useRef(null);

  const [styleKey, setStyleKey] = useState(DEFAULT_STYLE_KEY);
  const [photorealEnabled, setPhotorealEnabled] = useState(false);

  // --- Cesium scene ---
  const viewer = useCesiumViewer(containerRef);
  const photorealStatus = usePhotorealisticTiles(viewer, photorealEnabled);
  const showPhotoreal = photorealEnabled && photorealStatus === "ready";

  const buildings = useNycBuildings(viewer, {
    styleKey,
    visible: !showPhotoreal,
  });

  const selectedBuilding = useBuildingPicker(viewer, buildings.tileset);

  // Google tiles include their own terrain, so hide the globe while they are on
  useEffect(() => {
    if (viewer) {
      viewer.scene.globe.show = !showPhotoreal;
    }
  }, [viewer, showPhotoreal]);

  // Untick the toggle if the Google tiles could not be loaded
  useEffect(() => {
    if (photorealStatus === "error") {
      setPhotorealEnabled(false);
    }
  }, [photorealStatus]);

  // --- Status text ---
  let statusMessage = null;

  if (buildings.error) {
    statusMessage = `Could not load NYC buildings: ${buildings.error.message}`;
  } else if (buildings.isLoading) {
    statusMessage = "Loading New York 3D buildings…";
  } else if (photorealStatus === "error") {
    statusMessage = PHOTOREAL_ERROR_MESSAGE;
  }

  return (
    <div className="app">
      <div ref={containerRef} className="cesium-container" />

      <ControlPanel title="New York City 3D" subtitle="CesiumJS · React · Cesium ion">
        <PanelSection title="Fly to">
          <ViewpointList
            viewpoints={VIEWPOINTS}
            onSelect={(viewpoint) => flyToViewpoint(viewer, viewpoint)}
          />
        </PanelSection>

        <PanelSection title="Building style">
          <StyleSelector
            value={styleKey}
            onChange={setStyleKey}
            disabled={showPhotoreal}
          />
          {styleKey === "height" && !showPhotoreal && <HeightLegend />}
        </PanelSection>

        <PanelSection>
          <PhotorealToggle
            checked={photorealEnabled}
            loading={photorealStatus === "loading"}
            onChange={setPhotorealEnabled}
          />
        </PanelSection>

        <StatusMessage message={statusMessage} />

        <PanelSection title="Selected building">
          <BuildingInfo properties={selectedBuilding} />
        </PanelSection>
      </ControlPanel>
    </div>
  );
}
