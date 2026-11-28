import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/inter";
// Shared styles load before App's components so each screen's own stylesheet
// (src/styles/*.css) comes later in the cascade and can refine the shared classes
import "./App.css";
import App from "./App";
async function bootstrapNetworkAuth(){try{const r=await window.fetch("/api/auth/status",{cache:"no-store"});const st=await r.json();if(!st?.required||st?.authenticated)return;const token=window.prompt("LocalAI Hub network access is protected. Enter the access token from the token file shown by the launcher:");if(!token)return;const login=await window.fetch("/api/auth/login",{method:"POST",headers:{Authorization:`Bearer ${token.trim()}`}});if(!login.ok){window.alert("Invalid LocalAI Hub access token.");return}window.location.reload()}catch(_){}}
bootstrapNetworkAuth();


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
