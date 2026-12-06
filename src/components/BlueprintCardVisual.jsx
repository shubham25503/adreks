import React from "react";

/**
 * Custom decorative vector visuals for the 4 ADREXKS Blueprint cards.
 */
export function BlueprintCardVisual({ index }) {
  if (index === 0) {
    // AD: Sculptural glossy purple ribbon fold
    return (
      <svg viewBox="0 0 180 130" fill="none" style={{ width: "100%", height: "100%" }} aria-hidden="true">
        <defs>
          <linearGradient id="ad-wave-1" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6b21a8" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#c084fc" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f3e8ff" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="ad-wave-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3b0764" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M15 118 C45 65, 95 95, 168 18 C135 65, 118 102, 72 122 Z"
          fill="url(#ad-wave-1)"
        />
        <path
          d="M28 115 C60 85, 108 62, 164 24 C122 52, 82 55, 38 112 Z"
          fill="url(#ad-wave-2)"
        />
        <path
          d="M15 118 C45 65, 95 95, 168 18"
          stroke="rgba(243, 232, 255, 0.7)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (index === 1) {
    // RE: Target & dart
    return (
      <svg viewBox="0 0 160 140" fill="none" style={{ width: "100%", height: "100%" }} aria-hidden="true">
        <defs>
          <radialGradient id="re-target-ring" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#581c87" />
          </radialGradient>
        </defs>
        <ellipse cx="86" cy="118" rx="34" ry="8" fill="rgba(88, 28, 135, 0.14)" />
        <circle cx="84" cy="76" r="42" fill="#ffffff" stroke="url(#re-target-ring)" strokeWidth="8" />
        <circle cx="84" cy="76" r="24" fill="#ffffff" stroke="#7e22ce" strokeWidth="7" />
        <circle cx="84" cy="76" r="9" fill="#581c87" />
        {/* Dart */}
        <line x1="84" y1="76" x2="128" y2="26" stroke="#4c1d95" strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="122,33 136,14 142,20 128,39" fill="#9333ea" />
        <polygon points="122,33 128,12 120,18 116,32" fill="#6b21a8" />
      </svg>
    );
  }

  if (index === 2) {
    // X: Translucent stacked glass cubes
    return (
      <svg viewBox="0 0 180 140" fill="none" style={{ width: "100%", height: "100%" }} aria-hidden="true">
        {[
          { x: 38, y: 74 },
          { x: 92, y: 74 },
          { x: 65, y: 36 },
        ].map((c, idx) => (
          <g key={idx} transform={`translate(${c.x}, ${c.y})`}>
            <polygon points="28,0 56,15 28,30 0,15" fill="rgba(255, 255, 255, 0.7)" stroke="rgba(126, 34, 206, 0.4)" />
            <polygon points="0,15 28,30 28,58 0,43" fill="rgba(168, 85, 247, 0.42)" stroke="rgba(126, 34, 206, 0.35)" />
            <polygon points="56,15 28,30 28,58 56,43" fill="rgba(126, 34, 206, 0.52)" stroke="rgba(107, 33, 168, 0.45)" />
          </g>
        ))}
      </svg>
    );
  }

  // KS: Ascending growth bars + curved arrow
  return (
    <svg viewBox="0 0 180 140" fill="none" style={{ width: "100%", height: "100%" }} aria-hidden="true">
      <defs>
        <linearGradient id="ks-bar" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e9d5ff" />
          <stop offset="45%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#581c87" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {[
        { x: 30, y: 92, h: 32 },
        { x: 54, y: 80, h: 44 },
        { x: 78, y: 66, h: 58 },
        { x: 102, y: 50, h: 74 },
        { x: 126, y: 34, h: 90 },
      ].map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width="16" height={b.h} rx="4" fill="url(#ks-bar)" />
      ))}
      <path
        d="M24 84 C65 76, 102 52, 138 14"
        stroke="#e9d5ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <polygon points="142,10 127,14 137,24" fill="#e9d5ff" />
    </svg>
  );
}
