import React from "react";

/**
 * Crisp stroke icons matching the 5 core ADREXKS services.
 */
export function ServiceIcon({ index, size = 20, color = "#ffffff" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (index === 0) {
    // Stacked layers (Social Media & Content)
    return (
      <svg {...common}>
        <polygon points="12 3 3 8 12 13 21 8 12 3" />
        <polyline points="3 12.5 12 17.5 21 12.5" />
        <polyline points="3 17 12 22 21 17" />
      </svg>
    );
  }

  if (index === 1) {
    // Ascending bar chart (Performance Marketing)
    return (
      <svg {...common}>
        <line x1="6" y1="20" x2="6" y2="14" />
        <line x1="12" y1="20" x2="12" y2="9" />
        <line x1="18" y1="20" x2="18" y2="4" />
      </svg>
    );
  }

  if (index === 2) {
    // Magnifying glass (Search & Digital Growth)
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="7" />
        <line x1="20" y1="20" x2="16.2" y2="16.2" />
      </svg>
    );
  }

  if (index === 3) {
    // Pen nib (Branding & Creative Design)
    return (
      <svg {...common}>
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    );
  }

  // Code brackets </> (Website Design & Development)
  return (
    <svg {...common}>
      <polyline points="8 7 3 12 8 17" />
      <polyline points="16 7 21 12 16 17" />
      <line x1="13.5" y1="5.5" x2="10.5" y2="18.5" />
    </svg>
  );
}
