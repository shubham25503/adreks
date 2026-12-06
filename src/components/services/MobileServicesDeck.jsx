import React from "react";
import { ServiceCardBody } from "./ServiceCardBody";

/**
 * Focused mobile card deck: upcoming emerges from phone, active rests centered, past slides left.
 */
export function MobileServicesDeck({ services, step, hoveredIndex, setHoveredIndex, selectService }) {
  const activeIndex = step - 2;

  return services.map((service, i) => {
    const isPast = activeIndex > i;
    const isActive = activeIndex === i;
    const isHovered = hoveredIndex === i;

    let transform = "translate3d(-50%, -50px, 0) scale(0.3)";
    let opacity = 0;
    let pointerEvents = "none";

    if (isActive) {
      transform = isHovered
        ? "translate3d(-50%, -6px, 0) scale(1.02)"
        : "translate3d(-50%, 0, 0) scale(1)";
      opacity = 1;
      pointerEvents = "auto";
    } else if (isPast) {
      transform = "translate3d(-175%, 0, 0) scale(0.88)";
      opacity = 0;
      pointerEvents = "none";
    }

    return (
      <div
        key={service.n}
        className="service-compact-card"
        onMouseEnter={() => setHoveredIndex(i)}
        onMouseLeave={() => setHoveredIndex(null)}
        onClick={() => selectService(service.title)}
        style={{
          position: "absolute",
          left: "50%",
          bottom: "clamp(12px, 2vh, 26px)",
          width: "clamp(290px, 88vw, 370px)",
          zIndex: isActive ? (isHovered ? 20 : 8) : isPast ? 5 : 6,
          padding: "18px 20px",
          borderRadius: "1.15rem",
          background: isHovered
            ? "linear-gradient(145deg, rgba(32, 12, 54, 0.96) 0%, rgba(15, 5, 28, 0.96) 100%)"
            : "linear-gradient(145deg, rgba(22, 8, 38, 0.94) 0%, rgba(12, 4, 22, 0.94) 100%)",
          border: isHovered
            ? "1px solid rgba(214, 255, 117, 0.45)"
            : "1px solid rgba(192, 132, 252, 0.24)",
          boxShadow: isHovered
            ? "0 24px 60px -8px rgba(0, 0, 0, 0.94)"
            : "0 20px 50px -8px rgba(0, 0, 0, 0.88)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          cursor: "pointer",
          transform,
          opacity,
          pointerEvents,
          transition:
            "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease, background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
        }}
      >
        <ServiceCardBody service={service} index={i} isHovered={isHovered} />
      </div>
    );
  });
}
