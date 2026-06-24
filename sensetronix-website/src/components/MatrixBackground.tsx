import React from "react";
import "./MatrixBackground.css";

export function MatrixBackground() {
  return (
    <div className="matrix-container absolute inset-0 z-0">
      <div className="matrix-pattern">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="matrix-column"></div>
        ))}
      </div>
      <div className="matrix-pattern">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={`dup-${i}`} className="matrix-column"></div>
        ))}
      </div>
    </div>
  );
}
