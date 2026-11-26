# New York City 3D – React + CesiumJS

Interactive 3D view of New York City built with React, Vite and CesiumJS.

- **NYC 3D Buildings** (Cesium ion asset `75343`) on **Cesium World Terrain**
- Camera presets: Manhattan, Lower Manhattan, Midtown, Central Park, Brooklyn Bridge
- Building styles: plain, color by height, highlight towers
- Click any building to see its properties (height, area, etc.)
- Optional **Google Photorealistic 3D Tiles** toggle

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Cesium ion token

By default the app uses the **evaluation (test) token bundled with CesiumJS**. It's
fine for local development, but Cesium shows a small notice and may rate-limit it.

To use your own free account:
1. Sign up at https://ion.cesium.com/signup and copy a token from **Access Tokens**.
2. `cp .env.example .env` and paste it into `VITE_CESIUM_ION_TOKEN=`.
3. Restart `npm run dev`.

The Google Photorealistic toggle needs your own token (add the *Google Photorealistic
3D Tiles* asset to your ion account from the Asset Depot).

## Project structure

```
src/
├── main.jsx                  # entry: sets the ion token, renders <App />
├── App.jsx                   # wires hooks and components together
├── styles.css
├── config/
│   ├── cesium.js             # ion token + NYC asset id
│   ├── viewpoints.js         # camera presets
│   └── buildingStyles.js     # 3D Tiles styles + height legend bands
├── hooks/
│   ├── useCesiumViewer.js    # creates/destroys the Cesium Viewer
│   ├── useNycBuildings.js    # loads NYC buildings, applies style/visibility
│   ├── useBuildingPicker.js  # click-to-select + highlight
│   └── usePhotorealisticTiles.js
├── components/
│   ├── ControlPanel.jsx      # floating panel shell
│   ├── PanelSection.jsx
│   ├── ViewpointList.jsx
│   ├── StyleSelector.jsx
│   ├── HeightLegend.jsx
│   ├── PhotorealToggle.jsx
│   ├── StatusMessage.jsx
│   └── BuildingInfo.jsx
└── utils/
    ├── camera.js             # flyToViewpoint()
    └── features.js           # read/format feature properties
```

All Cesium logic lives in `hooks/`; components only render UI and receive props.

## Formatting

```bash
npm run format        # rewrite files with Prettier
npm run format:check  # check without changing
```

## Build

```bash
npm run build && npm run preview
```
