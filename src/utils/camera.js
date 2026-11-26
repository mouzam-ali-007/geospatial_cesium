import { Cartesian3, Math as CesiumMath } from "cesium";

/** Moves the camera to a viewpoint. Use duration 0 to jump instantly. */
export function flyToViewpoint(viewer, viewpoint, duration = 2.5) {
  if (!viewer || viewer.isDestroyed()) return;

  const { lon, lat, height, heading, pitch } = viewpoint;

  viewer.camera.flyTo({
    destination: Cartesian3.fromDegrees(lon, lat, height),
    orientation: {
      heading: CesiumMath.toRadians(heading),
      pitch: CesiumMath.toRadians(pitch),
      roll: 0,
    },
    duration,
  });
}
