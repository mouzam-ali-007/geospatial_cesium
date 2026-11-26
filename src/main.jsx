import React from "react";
import ReactDOM from "react-dom/client";

import "cesium/Build/Cesium/Widgets/widgets.css";
import "./styles.css";

import App from "./App";
import { configureCesiumIon } from "./config/cesium";

configureCesiumIon();

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
