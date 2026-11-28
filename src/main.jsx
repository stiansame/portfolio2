import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./index.css";

// Set the theme before the first render: saved choice, otherwise the system setting.
let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch {
  // Storage blocked (e.g. all cookies blocked): fall back to the system setting.
}
document.documentElement.classList.toggle(
  "dark",
  saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches,
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
