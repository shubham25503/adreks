import React from "react";
import { ServiceIcon } from "./ServiceIcon";

/**
 * Horizontal glass card layout: rounded-square icon badge on left + title & short copy on right.
 */
export function ServiceCardBody({ service, index, isHovered, isLaptop = false }) {
  const iconBoxSize = isLaptop ? "42px" : "48px";

  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: isLaptop ? "14px" : "16px" }}>
      <div
        style={{
          width: iconBoxSize,
          height: iconBoxSize,
          borderRadius: "13px",
          flexShrink: 0,
          display: "grid",
          placeItems: "center",
          background: isHovered
            ? "linear-gradient(135deg, rgba(168, 85, 247, 0.34) 0%, rgba(88, 28, 135, 0.45) 100%)"
            : "linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(59, 7, 100, 0.32) 100%)",
          border: isHovered
            ? "1px solid rgba(214, 255, 117, 0.45)"
            : "1px solid rgba(192, 132, 252, 0.28)",
          transition: "all 0.3s ease",
        }}
      >
        <ServiceIcon
          index={index}
          size={isLaptop ? 19 : 21}
          color={isHovered ? "var(--acid-lime, #D6FF75)" : "#ffffff"}
        />
      </div>

      <div style={{ minWidth: 0 }}>
        <h3
          className="font-display"
          style={{
            fontSize: isLaptop ? "clamp(1rem, 1.25vw, 1.18rem)" : "clamp(1.1rem, 1.35vw, 1.28rem)",
            letterSpacing: "-0.025em",
            color: "#ffffff",
            lineHeight: 1.22,
            margin: 0,
          }}
        >
          {service.title}
        </h3>

        <p
          style={{
            marginTop: "6px",
            marginBottom: 0,
            fontSize: isLaptop ? "0.78rem" : "0.84rem",
            lineHeight: 1.48,
            color: isHovered ? "rgba(248, 246, 252, 0.9)" : "rgba(248, 246, 252, 0.68)",
            transition: "color 0.3s ease",
          }}
        >
          {service.body}
        </p>
      </div>
    </div>
  );
}
