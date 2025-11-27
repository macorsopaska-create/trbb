import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import GA4React from "react-ga4";

const basename = import.meta.env.BASE_URL;

// Initialize Google Analytics
GA4React.initialize([
  {
    trackingId: import.meta.env.VITE_GA_MEASUREMENT_ID || "G-XXXXXXXXXX",
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
