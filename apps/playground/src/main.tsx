import React from "react";
import ReactDOM from "react-dom/client";

import "@infinity/ui/styles.css";
import "./playground.css";

import DocumentationApp from "./documentation/DocumentationApp";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <DocumentationApp />
  </React.StrictMode>
);