/**
 * Camera presets around New York City.
 * lon/lat in degrees, height in metres, heading/pitch in degrees.
 */
export const VIEWPOINTS = [
  {
    id: "manhattan",
    label: "Manhattan overview",
    lon: -74.0185,
    lat: 40.6735,
    height: 1800,
    heading: 20,
    pitch: -25,
  },
  {
    id: "downtown",
    label: "Lower Manhattan / One WTC",
    lon: -74.0205,
    lat: 40.6985,
    height: 650,
    heading: 25,
    pitch: -20,
  },
  {
    id: "midtown",
    label: "Midtown / Empire State",
    lon: -73.9935,
    lat: 40.735,
    height: 650,
    heading: 30,
    pitch: -22,
  },
  {
    id: "central-park",
    label: "Central Park",
    lon: -73.99,
    lat: 40.755,
    height: 1100,
    heading: 30,
    pitch: -30,
  },
  {
    id: "brooklyn-bridge",
    label: "Brooklyn Bridge",
    lon: -73.99,
    lat: 40.699,
    height: 420,
    heading: -45,
    pitch: -18,
  },
];

export const INITIAL_VIEWPOINT = VIEWPOINTS[0];
