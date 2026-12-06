import React, { useEffect, useRef, useState } from "react";
import { RollText } from "./Primitives";
import { ServicesPhoneMockup } from "./services/ServicesPhoneMockup";
import { DesktopServiceCards } from "./services/DesktopServiceCards";
import { MobileServicesDeck } from "./services/MobileServicesDeck";
import { useBidirectionalScrollLock } from "../hooks/useBidirectionalScrollLock";

export const SERVICES = [
  {
    n: "01",
    title: "Social Media & Content",
    body: "Build presence and engage the right audience.",
    tag: "Social · Content",
  },
  {
    n: "02",
    title: "Performance Marketing",
    body: "Run targeted campaigns that drive real results.",
    tag: "Google · Meta Ads",
  },
  {
    n: "03",
    title: "Search & Digital Growth",
    body: "Get discovered and attract high-intent clients.",
    tag: "SEO · AEO · GEO",
  },
  {
    n: "04",
    title: "Branding & Creative Design",
    body: "Create a memorable and consistent brand identity.",
    tag: "Visual Identity",
  },
  {
    n: "05",
    title: "Website Design & Development",
    body: "Modern, fast, and conversion-focused websites.",
    tag: "Modern Web · UI/UX",
  },
];

export function Services() {
  const sectionRef = useRef(null);
  const { step, setStep, unlockScroll } = useBidirectionalScrollLock({ sectionRef, maxStep: 6 });
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [windowDimensions, setWindowDimensions] = useState({
    w: typeof window !== "undefined" ? window.innerWidth : 1200,
    h: typeof window !== "undefined" ? window.innerHeight : 800,
  });

  const selectService = (title) => {
    unlockScroll();
    window.dispatchEvent(new CustomEvent("adrexks:service", { detail: title }));
    const contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const onResize = () => {
      setWindowDimensions({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = windowDimensions.w < 860;
  const isLaptop = !isMobile && (windowDimensions.w < 1340 || windowDimensions.h < 820);
  const scaleRatio = Math.min(windowDimensions.w / 1440, 1) * Math.min(windowDimensions.h / 900, 1);

  // Desktop & Laptop target coordinates: symmetrical 2-left, 2-right, and Card 05 clearly below the phone
  const desktopCardTargets = isLaptop
    ? [
        { x: -340, y: -125 }, // 01 Top Left
        { x: 340, y: -125 },  // 02 Top Right
        { x: -355, y: 45 },   // 03 Bottom Left
        { x: 355, y: 45 },    // 04 Bottom Right
        { x: 0, y: 185 },     // 05 Bottom Center (below phone pedestal)
      ]
    : [
        { x: -420 * scaleRatio, y: -140 * scaleRatio }, // 01 Top Left
        { x: 420 * scaleRatio, y: -140 * scaleRatio },  // 02 Top Right
        { x: -435 * scaleRatio, y: 55 * scaleRatio },   // 03 Bottom Left
        { x: 435 * scaleRatio, y: 55 * scaleRatio },    // 04 Bottom Right
        { x: 0, y: 215 * scaleRatio },                  // 05 Bottom Center (below phone pedestal)
      ];

  const phoneUp = step >= 1;

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        position: "relative",
        background:
          "radial-gradient(ellipse 70% 55% at 50% 54%, rgba(109, 40, 217, 0.22) 0%, rgba(28, 7, 52, 0.25) 48%, transparent 78%), var(--bg-deep)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: "clamp(28px, 4vw, 48px)",
        paddingBottom: "clamp(20px, 3vw, 34px)",
        overflow: "hidden",
        perspective: "1200px",
      }}
    >
      {/* Section Header */}
      <div className="container-custom" style={{ textAlign: "center", zIndex: 10, width: "100%" }}>
        <div
          className="label-mono"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "14px",
            color: "rgba(248, 247, 251, 0.72)",
            letterSpacing: "0.22em",
            fontSize: "0.72rem",
          }}
        >
          <span style={{ width: "36px", height: "1px", background: "rgba(216, 180, 254, 0.35)" }} />
          <span>OUR SERVICES</span>
          <span style={{ width: "36px", height: "1px", background: "rgba(216, 180, 254, 0.35)" }} />
        </div>

        <RollText
          as="h2"
          className="font-display"
          emClassName="serif-em"
          style={{
            marginTop: "14px",
            fontSize: "clamp(2rem, 4vw, 3.8rem)",
            color: "#ffffff",
            lineHeight: 1.06,
          }}
          parts={["A connected set", { em: "of growth services." }]}
        />

        <p
          style={{
            marginTop: "10px",
            marginBottom: 0,
            fontSize: "clamp(0.88rem, 1.1vw, 0.98rem)",
            color: "rgba(248, 247, 251, 0.65)",
            maxWidth: "580px",
            marginInline: "auto",
            lineHeight: 1.5,
          }}
        >
          Five core services that work together to build your brand, grow your audience, and drive results.
        </p>
      </div>

      {/* Central 3D Showcase Stage */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: isMobile ? "460px" : isLaptop ? "490px" : "560px",
        }}
      >
        <ServicesPhoneMockup
          services={SERVICES}
          step={step}
          hoveredIndex={hoveredIndex}
          phoneUp={phoneUp}
          isLaptop={isLaptop}
          isMobile={isMobile}
        />

        {!isMobile && (
          <DesktopServiceCards
            services={SERVICES}
            step={step}
            targets={desktopCardTargets}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            selectService={selectService}
            isLaptop={isLaptop}
          />
        )}

        {isMobile && (
          <MobileServicesDeck
            services={SERVICES}
            step={step}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            selectService={selectService}
          />
        )}
      </div>

      {/* Footer Step Indicator & Navigation */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 10,
        }}
      >
        {/* Navigation Indicator Dots */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {[0, 1, 2, 3, 4, 5, 6].map((st) => {
            const isCurrent = step === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStep(st)}
                aria-label={`Jump to stage ${st}`}
                style={{
                  width: isCurrent ? "24px" : "6px",
                  height: "6px",
                  borderRadius: "9999px",
                  background: isCurrent ? "#ffffff" : "rgba(255, 255, 255, 0.2)",
                  boxShadow: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />
            );
          })}
        </div>
      </div>

      <style>{`
        .service-floating-card {
          transition: transform 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.5s ease,
                      box-shadow 0.35s ease,
                      border-color 0.35s ease;
          will-change: transform, opacity;
        }
        .service-compact-card {
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.5s ease,
                      box-shadow 0.35s ease,
                      border-color 0.35s ease;
          will-change: transform, opacity;
        }
        .services-phone-frame {
          transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.6s ease;
          will-change: transform, opacity;
        }
        .services-circle-base {
          transition: box-shadow 0.7s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: box-shadow;
        }
        .service-floating-card:hover,
        .service-compact-card:hover {
          border-color: rgba(255, 255, 255, 0.24) !important;
          box-shadow: 0 28px 65px rgba(0, 0, 0, 0.9) !important;
        }
        .service-card-btn:hover {
          color: var(--acid-lime) !important;
        }
      `}</style>
    </section>
  );
}
