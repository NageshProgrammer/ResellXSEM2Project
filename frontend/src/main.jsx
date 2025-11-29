// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement); // Create root once

// Render the app (call this only once, or use root.render() for updates)
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);