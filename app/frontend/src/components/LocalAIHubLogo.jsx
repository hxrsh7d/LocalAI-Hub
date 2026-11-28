import React from "react";

// Primary LocalAI Hub brand mark. All in-app logo surfaces use this shared artwork.
const LOGO_ASPECT_RATIO = 531 / 470;

export default function LocalAIHubLogo({ size = 24, className, title = "LocalAI Hub" }) {
  const height = Math.max(1, Math.round(size));
  const width = Math.max(1, Math.round(height * LOGO_ASPECT_RATIO));

  return (
    <img
      className={className}
      src="/localai-hub-logo.svg"
      alt={title}
      title={title}
      width={width}
      height={height}
      style={{ width: `${width}px`, height: `${height}px`, objectFit: "contain" }}
      draggable="false"
    />
  );
}
