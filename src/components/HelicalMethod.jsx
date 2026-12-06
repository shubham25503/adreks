import React, { useEffect, useRef, useState } from "react";
import { RollText } from "./Primitives";
import { BlueprintCardVisual } from "./BlueprintCardVisual";
import { useBidirectionalScrollLock } from "../hooks/useBidirectionalScrollLock";

const CARDS = [
  {
    key: "AD",
    acronym: "AD",
    title: "Advertising & Design",
    angle: -25,
    dark: true,
    bg: "linear-gradient(155deg, #3c096c 0%, #17042b 100%)",
    border: "1px solid rgba(216, 180, 254, 0.25)",
  },
  {
    key: "RE",
    acronym: "RE",
    title: "Reach & Engagement",
    angle: -8.5,
    dark: false,
    bg: "linear-gradient(155deg, #f6e7e0 0%, #ebd8d1 100%)",
    border: "1px solid rgba(22, 21, 21, 0.08)",
  },
  {
    key: "X",
    acronym: "X",
    title: "Execution",
    angle: 8.5,
    dark: false,
    bg: "linear-gradient(155deg, #edd8ff 0%, #d8b4fe 100%)",
    border: "1px solid rgba(147, 51, 234, 0.18)",
  },
  {
    key: "KS",
    acronym: "KS",
    title: "Keep Scaling",
    angle: 25,
    dark: true,
    bg: "linear-gradient(155deg, #2d064e 0%, #110220 100%)",
    border: "1px solid rgba(216, 180, 254, 0.25)",
  },
];

export function HelicalMethod() {
  const sectionRef = useRef(null);
  const { step, setStep } = useBidirectionalScrollLock({ sectionRef, maxStep: 4 });
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [winSize, setWinSize] = useState({
    w: typeof window !== "undefined" ? window.innerWidth : 1200,
    h: typeof window !== "undefined" ? window.innerHeight : 800,
  });

  useEffect(() => {
    const onResize = () => setWinSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = winSize.w < 840;
  const isLaptop = !isMobile && (winSize.w < 1340 || winSize.h < 800);

  const cardW = isMobile ? 250 : isLaptop ? 225 : 265;
  const cardH = isMobile ? 280 : isLaptop ? 255 : 295;
  const pivotDistance = isLaptop ? 460 : 540;
  const domeW = isMobile ? 340 : isLaptop ? 520 : 620;
  const domeH = isMobile ? 210 : isLaptop ? 300 : 350;

  return (
    <section
      ref={sectionRef}
      id="method"
      data-theme="light"
      style={{
        minHeight: "100vh",
        position: "relative",
        background:
          "radial-gradient(ellipse 80% 55% at 50% 85%, rgba(216, 180, 254, 0.3), transparent 72%), #f3eee6",
        color: "#161515",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: "clamp(32px, 4.5vw, 56px)",
        paddingBottom: "20px",
      }}
    >
      {/* Top Header */}
      <div className="container-custom" style={{ textAlign: "center", position: "relative", zIndex: 12 }}>
        <div
          className="label-mono"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "14px",
            color: "rgba(22, 21, 21, 0.65)",
            letterSpacing: "0.22em",
            fontSize: "0.72rem",
          }}
        >
          <span>THE ADREXKS BLUEPRINT</span>
          <span style={{ width: "28px", height: "1.5px", background: "#b500ff" }} />
        </div>

        <RollText
          as="h2"
          className="font-display"
          emClassName="serif-em text-brand"
          style={{
            marginTop: "12px",
            fontSize: "clamp(2rem, 4.2vw, 3.9rem)",
            color: "#161515",
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
          }}
          parts={["The name behind", { em: "our approach." }]}
        />

        <p
          style={{
            marginTop: "10px",
            marginBottom: 0,
            fontSize: "clamp(0.88rem, 1.1vw, 1rem)",
            color: "rgba(22, 21, 21, 0.68)",
            maxWidth: "620px",
            marginInline: "auto",
            lineHeight: 1.55,
          }}
        >
          ADREXKS brings together strategy, creativity, execution and scale - a complete growth system for modern brands.
        </p>
      </div>

      {/* Revolving Radial Fan Stage */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1320px",
          margin: "0 auto",
          flex: 1,
          minHeight: isMobile ? "410px" : isLaptop ? "430px" : "490px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        {/* 4 Revolving Cards */}
        {CARDS.map((card, idx) => {
          const isHovered = hoveredIdx === idx;
          let transform = "";
          let opacity = 0;
          let pointerEvents = "none";
          let zIndex = idx + 2;

          if (isMobile) {
            const activeIdx = step - 1;
            const isActive = activeIdx === idx;
            const isPast = activeIdx > idx;
            if (isActive) {
              transform = "translate3d(-50%, 0, 0) rotate(0deg) scale(1)";
              opacity = 1;
              pointerEvents = "auto";
              zIndex = 8;
            } else if (isPast) {
              transform = "translate3d(-120%, 28px, 0) rotate(-28deg) scale(0.82)";
              opacity = 0;
            } else {
              transform = "translate3d(20%, 28px, 0) rotate(28deg) scale(0.82)";
              opacity = 0;
            }
          } else {
            const isOut = step >= idx + 1;
            const liftY = isHovered ? -14 : 0;
            transform = isOut
              ? `translate3d(-50%, ${liftY}px, 0) rotate(${card.angle}deg) scale(${isHovered ? 1.03 : 1})`
              : "translate3d(-50%, 50px, 0) rotate(-58deg) scale(0.68)";
            opacity = isOut ? 1 : 0;
            pointerEvents = isOut ? "auto" : "none";
            zIndex = isHovered ? 14 : idx + 2;
          }

          return (
            <div
              key={card.key}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setStep(idx + 1)}
              style={{
                position: "absolute",
                left: "50%",
                bottom: isMobile ? "105px" : isLaptop ? "120px" : "140px",
                width: `${cardW}px`,
                height: `${cardH}px`,
                transformOrigin: isMobile ? "50% 340px" : `50% ${pivotDistance}px`,
                transform,
                opacity,
                pointerEvents,
                zIndex,
                borderRadius: "1.45rem",
                background: card.bg,
                border: card.border,
                boxShadow: isHovered
                  ? "0 28px 60px -12px rgba(22, 21, 21, 0.28)"
                  : "0 18px 42px -14px rgba(22, 21, 21, 0.18)",
                padding: isLaptop ? "20px 18px" : "24px 22px",
                overflow: "hidden",
                cursor: "pointer",
                transition:
                  "transform 0.72s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.48s ease, box-shadow 0.35s ease",
              }}
            >
              <div style={{ position: "relative", zIndex: 2 }}>
                <div
                  className="font-display"
                  style={{
                    fontSize: isLaptop ? "1.65rem" : "1.95rem",
                    fontWeight: 800,
                    lineHeight: 1,
                    color: card.dark ? "#ffffff" : "#161515",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {card.acronym}
                </div>
                <p
                  style={{
                    marginTop: "8px",
                    fontSize: isLaptop ? "0.92rem" : "1.02rem",
                    fontWeight: 500,
                    lineHeight: 1.3,
                    color: card.dark ? "rgba(255, 255, 255, 0.9)" : "rgba(22, 21, 21, 0.85)",
                    maxWidth: "155px",
                  }}
                >
                  {card.title}
                </p>
              </div>

              {/* Decorative Visual */}
              <div
                style={{
                  position: "absolute",
                  right: "-4px",
                  bottom: "-4px",
                  width: isLaptop ? "145px" : "170px",
                  height: isLaptop ? "115px" : "135px",
                  pointerEvents: "none",
                }}
              >
                <BlueprintCardVisual index={idx} />
              </div>
            </div>
          );
        })}

        {/* Center White Semi-Circle Hub with ADREXKS Logo */}
        <div
          style={{
            position: "relative",
            width: `${domeW}px`,
            height: `${domeH}px`,
            marginBottom: isMobile ? "-95px" : isLaptop ? "-145px" : "-170px",
            borderRadius: "50%",
            background: "radial-gradient(circle at 50% 25%, #ffffff 0%, #f9f6f1 80%)",
            border: "1px solid rgba(181, 0, 255, 0.14)",
            boxShadow: "0 -14px 50px rgba(181, 0, 255, 0.1), 0 -2px 20px rgba(255, 255, 255, 0.85)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: isMobile ? "34px" : isLaptop ? "44px" : "52px",
            zIndex: 10,
          }}
        >
          {/* ADREXKS Mark */}
          <svg
            width={isLaptop ? 42 : 48}
            height={isLaptop ? 42 : 48}
            viewBox="0 0 1500 1500"
            aria-hidden="true"
          >
            <path
              fill="#161515"
              d="M 1030.5 1173.488281 C 1029.3125 1173.488281 1028.128906 1173.488281 1026.941406 1173.488281 L 1221.503906 1174.675781 L 788.582031 372.671875 L 777.902344 352.5 L 700.789062 208.945312 L 605.878906 385.128906 L 194.203125 1143.242188 C 232.167969 1096.378906 289.117188 1037.0625 352.589844 983.675781 C 402.417969 941.558594 449.28125 908.339844 486.652344 885.207031 L 605.878906 664.539062 L 697.824219 495.476562 C 698.414062 494.292969 699.007812 493.105469 700.195312 491.917969 C 722.144531 533.441406 743.5 574.371094 765.445312 615.300781 C 799.257812 678.773438 832.476562 742.246094 866.882812 806.3125 L 875.1875 822.921875 C 885.863281 819.363281 896.539062 815.804688 907.8125 812.839844 C 951.707031 798.007812 992.042969 784.367188 1030.5 771.910156 C 1038.210938 786.148438 1045.925781 799.789062 1053.042969 813.433594 L 1063.125 833.007812 C 1020.417969 852.582031 968.214844 880.464844 920.761719 908.9375 L 929.066406 922.582031 C 940.929688 942.75 952.199219 964.699219 963.472656 986.644531 C 986.011719 1029.355469 1007.960938 1072.066406 1029.910156 1114.183594 C 1040.585938 1134.351562 1051.261719 1154.519531 1061.9375 1174.6875 Z"
            />
            <path
              fill="#bf2020"
              d="M 1323.621094 748.800781 C 1288.03125 737.53125 1252.441406 732.195312 1216.257812 731.601562 C 1151.601562 729.230469 1092.285156 731.007812 1047.203125 736.347656 C 979.582031 744.058594 926.195312 754.734375 881.113281 764.816406 C 807.5625 780.832031 754.175781 800.40625 719.773438 814.640625 C 656.300781 835.992188 602.917969 861.5 556.054688 888.191406 C 505.042969 916.660156 457.589844 945.128906 425.558594 966.484375 C 377.511719 999.105469 333.023438 1035.878906 295.058594 1068.503906 C 258.875 1100.53125 224.472656 1137.308594 199.558594 1174.082031 L 416.660156 1174.675781 C 448.691406 1140.867188 475.382812 1111.800781 501.484375 1089.261719 C 521.652344 1072.0625 545.378906 1051.300781 567.917969 1039.441406 C 595.207031 1013.933594 621.304688 1000.292969 648.589844 989.617188 C 677.0625 973.601562 709.09375 956.398438 741.125 942.164062 C 789.765625 919.625 843.152344 898.867188 895.351562 880.480469 L 904.25 884.039062 L 919.671875 908.949219 C 946.363281 894.714844 979.582031 876.328125 1013.984375 859.125 C 1059.066406 835.992188 1105.335938 818.199219 1149.230469 802.183594 C 1193.125 785.578125 1234.644531 771.339844 1273.203125 757.105469 C 1295.148438 753.546875 1311.757812 750.582031 1323.621094 748.800781 Z"
            />
          </svg>

          <span
            className="font-display"
            style={{
              marginTop: "6px",
              fontSize: isLaptop ? "1.15rem" : "1.35rem",
              fontWeight: 800,
              letterSpacing: "0.22em",
              color: "#161515",
            }}
          >
            ADRE<span style={{ color: "#b500ff" }}>X</span>KS
          </span>
        </div>
      </div>

      {/* Step Indicator Dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", position: "relative", zIndex: 12 }}>
        {[0, 1, 2, 3, 4].map((st) => {
          const isCurrent = step === st;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStep(st)}
              aria-label={`Jump to blueprint stage ${st}`}
              style={{
                width: isCurrent ? "24px" : "6px",
                height: "6px",
                borderRadius: "9999px",
                background: isCurrent ? "#b500ff" : "rgba(22, 21, 21, 0.2)",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
