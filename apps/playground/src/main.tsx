import React from "react";
import ReactDOM from "react-dom/client";

import "@infinity/ui/styles.css";
import "./playground.css";

import App from "./App.tsx";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);