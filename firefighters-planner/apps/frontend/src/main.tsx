import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Disable React Router warnings in development
if (process.env.NODE_ENV === 'development') {
  console.warn = (message) => {
    if (typeof message === 'string' && message.includes('React Router Future Flag Warning')) {
      return;
    }
    console.warn(message);
  };
}

console.log("🚀 Starting Firefighters Planner Frontend");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);