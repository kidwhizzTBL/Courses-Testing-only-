import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { COLORS } from "../styles";
import { GridBackground, FloatingOrbs } from "./Background";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const titleY = interpolate(frame, [10, 35], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subtitleOpacity = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subtitleY = interpolate(frame, [30, 55], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const lineWidth = interpolate(frame, [50, 80], [0, 400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const badgeOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgeScale = interpolate(frame, [60, 80, 88], [0.8, 1.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Animated diagram boxes appearing
  const diagramOpacity = interpolate(frame, [75, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phases = [
    { label: "Sources", color: "#3b82f6" },
    { label: "Ingest", color: "#8b5cf6" },
    { label: "Storage", color: "#10b981" },
    { label: "Query", color: "#f97316" },
    { label: "ML/AI", color: "#ec4899" },
    { label: "Output", color: "#06b6d4" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color={COLORS.accentTeal} />
      <FloatingOrbs
        colors={[COLORS.accentTeal, COLORS.accentPurple, COLORS.accentBlue]}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: "0 120px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Badge */}
        <div
          style={{
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
            background: "rgba(6, 182, 212, 0.1)",
            border: "1px solid rgba(6, 182, 212, 0.3)",
            borderRadius: 50,
            padding: "10px 28px",
            marginBottom: 32,
          }}
        >
          <span
            style={{
              color: COLORS.accentTeal,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Enterprise Data Architecture
          </span>
        </div>

        {/* Main title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            fontSize: 82,
            fontWeight: 800,
            background: `linear-gradient(135deg, ${COLORS.textPrimary} 0%, ${COLORS.accentTeal} 50%, ${COLORS.accentPurple} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
          }}
        >
          Core Architecture Phases
        </div>

        {/* Gradient line */}
        <div
          style={{
            width: lineWidth,
            height: 4,
            background: `linear-gradient(90deg, ${COLORS.accentTeal}, ${COLORS.accentPurple})`,
            borderRadius: 2,
            margin: "28px 0",
            boxShadow: `0 0 20px ${COLORS.accentTeal}44`,
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            fontSize: 30,
            color: COLORS.textSecondary,
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.5,
          }}
        >
          From raw data generation to actionable insights — a complete framework
          for modern data platforms
        </div>

        {/* Phase preview boxes */}
        <div
          style={{
            opacity: diagramOpacity,
            display: "flex",
            gap: 16,
            marginTop: 56,
          }}
        >
          {phases.map((phase, i) => {
            const boxDelay = 75 + i * 5;
            const boxScale = interpolate(
              frame - boxDelay,
              [0, 12, 18],
              [0, 1.1, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            return (
              <div
                key={phase.label}
                style={{
                  transform: `scale(${boxScale})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 16,
                    background: `${phase.color}18`,
                    border: `2px solid ${phase.color}40`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    boxShadow: `0 0 20px ${phase.color}22`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 700,
                      color: phase.color,
                    }}
                  >
                    {i + 1}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 16,
                    color: COLORS.textMuted,
                    fontWeight: 500,
                  }}
                >
                  {phase.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
