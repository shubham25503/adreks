import React from "react";
import { AdrexksLogo } from "../Primitives";

/**
 * Center smartphone mockup with ADREXKS splash screen, flowing purple wave,
 * elliptical pedestal ring, and background orbital connection ring.
 */
export function ServicesPhoneMockup({ step, hoveredIndex, phoneUp, isLaptop, isMobile }) {
  const orbitSizeW = isLaptop ? 560 : 680;
  const orbitSizeH = isLaptop ? 360 : 420;

  return (
    <div
      className="services-center-unit"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: isLaptop ? "172px" : "clamp(182px, 14.5vw, 208px)",
        height: isLaptop ? "295px" : "clamp(310px, 25vw, 350px)",
        marginTop: isMobile ? "0px" : isLaptop ? "-115px" : "-130px",
      }}
    >
      {/* Large subtle circular orbital ring connecting the 5 cards around the phone */}
      {!isMobile && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "68%",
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
                background:
                  step >= idx + 2 || hoveredIndex === idx
                    ? "var(--acid-lime, #D6FF75)"
                    : "rgba(214, 255, 117, 0.35)",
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
          inset: "-55px",
          background:
            "radial-gradient(circle at 50% 48%, rgba(168, 85, 247, 0.3) 0%, rgba(88, 28, 135, 0.12) 45%, transparent 72%)",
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
          width: isLaptop ? "245px" : "280px",
          height: "34px",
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
          borderRadius: isLaptop ? "32px" : "36px",
          background: "linear-gradient(180deg, #120522 0%, #070110 100%)",
          border: "1.5px solid rgba(192, 132, 252, 0.32)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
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
            width: isLaptop ? "56px" : "64px",
            height: isLaptop ? "14px" : "16px",
            background: "#000000",
            borderRadius: "9999px",
            margin: isLaptop ? "8px auto 0" : "10px auto 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: "5px",
            zIndex: 6,
          }}
        >
          <div
            style={{
              width: "6px",
              height: "6px",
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
            padding: isLaptop ? "3px 16px 0" : "4px 18px 0",
            fontSize: isLaptop ? "0.58rem" : "0.62rem",
            fontWeight: 600,
            color: "#ffffff",
            position: "relative",
            zIndex: 4,
          }}
        >
          <span>9:41</span>
          <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
            <span style={{ fontSize: "0.54rem" }}>5G</span>
            <div
              style={{
                width: "15px",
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

        {/* Centered Brand Splash + Growth Suite */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: "38px",
            position: "relative",
            zIndex: 4,
            textAlign: "center",
          }}
        >
          <AdrexksLogo size={isLaptop ? 36 : 42} showText={false} subtitle={null} />
          <span
            className="font-display"
            style={{
              marginTop: "8px",
              fontSize: isLaptop ? "0.86rem" : "0.96rem",
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: "#ffffff",
            }}
          >
            ADREXKS
          </span>
          <p
            style={{
              marginTop: isLaptop ? "12px" : "16px",
              marginBottom: 0,
              fontSize: isLaptop ? "1.02rem" : "1.14rem",
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.92)",
              letterSpacing: "-0.02em",
            }}
          >
            Growth Suite
          </p>
        </div>

        {/* Luminous Purple Wave SVG across Bottom of Phone Screen */}
        <svg
          viewBox="0 0 220 110"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            width: "100%",
            height: "105px",
            pointerEvents: "none",
            zIndex: 2,
          }}
        >
          <defs>
            <linearGradient id="phone-wave-grad-1" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="phone-wave-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7e22ce" stopOpacity="0.1" />
              <stop offset="55%" stopColor="#c084fc" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6b21a8" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <path
            d="M0 95 C55 88, 120 42, 220 22 L220 110 L0 110 Z"
            fill="url(#phone-wave-grad-2)"
          />
          <path
            d="M0 105 C70 96, 130 58, 220 34"
            fill="none"
            stroke="url(#phone-wave-grad-1)"
            strokeWidth="3"
          />
          <path
            d="M0 92 C60 80, 125 46, 220 20"
            fill="none"
            stroke="rgba(233, 213, 255, 0.55)"
            strokeWidth="1.4"
          />
        </svg>

        {/* Bottom Home Indicator */}
        <div
          style={{
            padding: "8px 0 9px",
            display: "flex",
            justifyContent: "center",
            position: "relative",
            zIndex: 4,
          }}
        >
          <div style={{ width: "78px", height: "3px", background: "rgba(255, 255, 255, 0.28)", borderRadius: "2px" }} />
        </div>
      </div>
    </div>
  );
}
