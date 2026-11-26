import { useEffect, useRef, useState } from "react";
import { createGooglePhotorealistic3DTileset } from "cesium";

/**
 * Loads Google Photorealistic 3D Tiles the first time they are enabled,
 * then just shows or hides them.
 *
 * Returns a status: "idle" | "loading" | "ready" | "error".
 * Needs a Cesium ion token with access to the Google tiles asset.
 */
export function usePhotorealisticTiles(viewer, enabled) {
  const tilesetRef = useRef(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (!viewer) return;

    // Turned off: hide the tiles, but keep an error visible until the next try
    if (!enabled) {
      if (tilesetRef.current) tilesetRef.current.show = false;
      setStatus((current) => (current === "error" ? current : "idle"));
      return;
    }

    // Already loaded: just show them
    if (tilesetRef.current) {
      tilesetRef.current.show = true;
      setStatus("ready");
      return;
    }

    let cancelled = false;
    setStatus("loading");

    async function loadTiles() {
      try {
        const tileset = await createGooglePhotorealistic3DTileset();

        if (cancelled || viewer.isDestroyed()) return;

        viewer.scene.primitives.add(tileset);
        tilesetRef.current = tileset;
        setStatus("ready");
      } catch (err) {
        console.error(err);
        if (!cancelled) setStatus("error");
      }
    }

    loadTiles();

    return () => {
      cancelled = true;
    };
  }, [viewer, enabled]);

  return status;
}
