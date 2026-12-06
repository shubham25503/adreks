import React from "react";
import { NinjaStar } from "../Primitives";
import { ServiceIcon } from "./ServiceIcon";

/**
 * Center smartphone mockup with soft purple halo, elliptical pedestal ring,
 * and background orbital connection ring.
 */
export function ServicesPhoneMockup({ services, step, hoveredIndex, phoneUp, isLaptop, isMobile }) {
  const orbitSizeW = isLaptop ? 560 : 680;
  const orbitSizeH = isLaptop ? 390 : 460;

  return (
    <div
      className="services-center-unit"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: isLaptop ? "182px" : "clamp(192px, 15.5vw, 222px)",
        height: isLaptop ? "332px" : "clamp(352px, 29vw, 392px)",
        marginTop: isMobile ? "0px" : isLaptop ? "-74px" : "-86px",
      }}
    >
      {/* Large subtle circular orbital ring connecting the 5 cards around the phone */}
      {!isMobile && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "58%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: `${orbitSizeW}px`,
            height: `${orbitSizeH}px`,
            borderRadius: "50%",
            border: "1px solid rgba(192, 132, 252, 0.15)",
            pointerEvents: "none",
            zIndex: 0,
            opacity: step >= 2 ? 1 : 0.25,
            transition: "opacity 0.7s ease",
          }}
        >
          {/* Subtle lime anchor nodes on the ring */}
          {[
            { top: "24%", left: "3.5%" },
            { top: "24%", right: "3.5%" },
            { top: "68%", left: "3.5%" },
            { top: "68%", right: "3.5%" },
            { bottom: "-4px", left: "50%", transform: "translateX(-50%)" },
          ].map((pos, idx) => (
            <span
              key={idx}
              style={{
                position: "absolute",
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: step >= idx + 2 || hoveredIndex === idx ? "var(--acid-lime, #D6FF75)" : "rgba(214, 255, 117, 0.35)",
                boxShadow: hoveredIndex === idx ? "0 0 10px rgba(214, 255, 117, 0.7)" : "none",
                transition: "all 0.35s ease",
                ...pos,
              }}
            />
          ))}
        </div>
      )}

      {/* Soft ambient purple glow behind the phone */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-60px",
          background: "radial-gradient(circle at 50% 48%, rgba(168, 85, 247, 0.28) 0%, rgba(88, 28, 135, 0.1) 45%, transparent 72%)",
          filter: "blur(18px)",
          zIndex: 0,
          pointerEvents: "none",
          opacity: phoneUp ? 1 : 0.3,
          transition: "opacity 0.6s ease",
        }}
      />

      {/* Sleek elliptical pedestal glow ring under the phone */}
      <div
        aria-hidden="true"
        className="services-circle-base"
        style={{
          position: "absolute",
          bottom: isLaptop ? "-18px" : "-22px",
          left: "50%",
          transform: "translateX(-50%)",
          width: isLaptop ? "260px" : "300px",
          height: "36px",
          borderRadius: "50%",
          border: "1px solid rgba(192, 132, 252, 0.35)",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(168, 85, 247, 0.24) 0%, rgba(18, 5, 34, 0.4) 65%, transparent 100%)",
          boxShadow: "0 10px 30px rgba(139, 92, 246, 0.18)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Smartphone rising out from pedestal */}
      <div
        className="services-phone-frame"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: isLaptop ? "34px" : "38px",
          background: "linear-gradient(180deg, #130624 0%, #090213 100%)",
          border: "1.5px solid rgba(192, 132, 252, 0.28)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
          transform: phoneUp ? "translate3d(0, 0, 0) scale(1)" : "translate3d(0, 140px, 0) scale(0.8)",
          opacity: phoneUp ? 1 : 0.2,
          zIndex: 3,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Dynamic Island */}
        <div
          style={{
            width: isLaptop ? "62px" : "70px",
            height: isLaptop ? "16px" : "18px",
            background: "#000000",
            borderRadius: "9999px",
            margin: isLaptop ? "8px auto 0" : "10px auto 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: "6px",
            zIndex: 6,
          }}
        >
          <div
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "#161616",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          />
        </div>

        {/* Status bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: isLaptop ? "3px 16px 0" : "4px 20px 0",
            fontSize: isLaptop ? "0.6rem" : "0.65rem",
            fontWeight: 600,
            color: "#ffffff",
          }}
        >
          <span>9:41</span>
          <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
            <span style={{ fontSize: "0.56rem" }}>5G</span>
            <div
              style={{
                width: "16px",
                height: "8px",
                border: "1px solid #fff",
                borderRadius: "2.5px",
                padding: "1px",
              }}
            >
              <div style={{ width: "80%", height: "100%", background: "#fff", borderRadius: "1px" }} />
            </div>
          </div>
        </div>

        {/* In-Phone App Nav */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: isLaptop ? "8px 14px 6px" : "10px 16px 8px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <span style={{ fontSize: "0.85rem", color: "var(--brand-bright)", fontWeight: 700 }}>‹</span>
          <span
            className="font-display"
            style={{ fontSize: isLaptop ? "0.75rem" : "0.82rem", fontWeight: 700, color: "#fff", letterSpacing: "0.08em" }}
          >
            ADREXKS
          </span>
          <NinjaStar style={{ width: "11px", height: "11px", color: "var(--acid-lime)" }} />
        </div>

        {/* Stack Header */}
        <div style={{ padding: isLaptop ? "8px 12px 4px" : "10px 14px 6px" }}>
          <h4 className="font-display" style={{ fontSize: isLaptop ? "0.8rem" : "0.88rem", color: "#fff", fontWeight: 600 }}>
            Growth Suite
          </h4>
        </div>

        {/* 5 Clean Icon + Title + Chevron Rows */}
        <div
          style={{
            padding: isLaptop ? "2px 9px" : "2px 10px",
            display: "flex",
            flexDirection: "column",
            gap: isLaptop ? "4px" : "5px",
            flex: 1,
          }}
        >
          {services.map((srv, idx) => {
            const isActive = step >= idx + 2 || hoveredIndex === idx;
            const isHighlighted = hoveredIndex === idx;
            return (
              <div
                key={srv.n}
                style={{
                  padding: isLaptop ? "5px 8px" : "6px 10px",
                  borderRadius: "11px",
                  background: isHighlighted
                    ? "rgba(168, 85, 247, 0.18)"
                    : isActive
                      ? "rgba(255, 255, 255, 0.06)"
                      : "rgba(255, 255, 255, 0.02)",
                  border: isHighlighted
                    ? "1px solid rgba(214, 255, 117, 0.45)"
                    : isActive
                      ? "1px solid rgba(255, 255, 255, 0.14)"
                      : "1px solid rgba(255, 255, 255, 0.05)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.3s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
                  <span style={{ flexShrink: 0, display: "flex", opacity: isActive ? 1 : 0.55 }}>
                    <ServiceIcon
                      index={idx}
                      size={isLaptop ? 12 : 13}
                      color={isHighlighted ? "var(--acid-lime, #D6FF75)" : "#e9d5ff"}
                    />
                  </span>
                  <span
                    style={{
                      fontSize: isLaptop ? "0.62rem" : "0.68rem",
                      color: isActive ? "#fff" : "rgba(255, 255, 255, 0.65)",
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {srv.title}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: isHighlighted ? "var(--acid-lime, #D6FF75)" : "rgba(255, 255, 255, 0.4)",
                    lineHeight: 1,
                    flexShrink: 0,
                  }}
                >
                  ›
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Home Indicator */}
        <div style={{ padding: "8px 0 10px", display: "flex", justifyContent: "center" }}>
          <div style={{ width: "86px", height: "3.5px", background: "rgba(255, 255, 255, 0.25)", borderRadius: "2px" }} />
        </div>
      </div>
    </div>
  );
}
