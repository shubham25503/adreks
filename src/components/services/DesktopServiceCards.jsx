import React from "react";
import { ServiceCardBody } from "./ServiceCardBody";

/**
 * 5 horizontal glass service cards arranged symmetrically around the phone on desktop & laptop.
 */
export function DesktopServiceCards({
  services,
  step,
  targets,
  hoveredIndex,
  setHoveredIndex,
  selectService,
  isLaptop,
}) {
  return services.map((service, i) => {
    const isCardOut = step >= i + 2;
    const target = targets[i];
    const isHovered = hoveredIndex === i;

    return (
      <div
        key={service.n}
        className="service-card-slot"
        onMouseEnter={() => setHoveredIndex(i)}
        onMouseLeave={() => setHoveredIndex(null)}
        onClick={() => selectService(service.title)}
        style={{
          position: "absolute",
          width: isLaptop ? "clamp(260px, 22vw, 305px)" : "clamp(290px, 24vw, 340px)",
          transform: isCardOut
            ? `translate3d(${target.x}px, ${target.y}px, 0) scale(1)`
            : "translate3d(0, 0, 0) scale(0.25)",
          opacity: isCardOut ? 1 : 0,
          pointerEvents: isCardOut ? "auto" : "none",
          zIndex: isHovered ? 20 : i === 4 ? 7 : 5,
          cursor: "pointer",
          transition: "transform 0.75s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease",
        }}
      >
        <div
          className="service-floating-card"
          style={{
            width: "100%",
            padding: isLaptop ? "16px 18px" : "20px 22px",
            borderRadius: "1.15rem",
            background: isHovered
              ? "linear-gradient(145deg, rgba(32, 12, 54, 0.96) 0%, rgba(15, 5, 28, 0.96) 100%)"
              : "linear-gradient(145deg, rgba(22, 8, 38, 0.92) 0%, rgba(12, 4, 22, 0.92) 100%)",
            border: isHovered
              ? "1px solid rgba(214, 255, 117, 0.45)"
              : "1px solid rgba(192, 132, 252, 0.22)",
            boxShadow: isHovered
              ? "0 24px 60px -10px rgba(0, 0, 0, 0.9), 0 0 24px rgba(168, 85, 247, 0.16)"
              : "0 18px 45px -10px rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            transform: isHovered ? "translateY(-5px) scale(1.02)" : "translateY(0) scale(1)",
            transition:
              "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
          }}
        >
          <ServiceCardBody service={service} index={i} isHovered={isHovered} isLaptop={isLaptop} />
        </div>
      </div>
    );
  });
}
