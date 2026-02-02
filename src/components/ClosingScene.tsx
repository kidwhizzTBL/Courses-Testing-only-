import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { COLORS } from "../styles";
import { GridBackground, FloatingOrbs } from "./Background";

const PATTERNS = [
  { name: "Data Mesh", color: "#3b82f6" },
  { name: "Data Fabric", color: "#8b5cf6" },
  { name: "Lakehouse", color: "#10b981" },
];

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const titleScale = interpolate(frame, [10, 35], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const lineWidth = interpolate(frame, [35, 65], [0, 500], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subtitleOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleY = interpolate(frame, [40, 60], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Architecture pattern flow line
  const flowLineGrow = interpolate(frame - 65, [0, 40], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color="#06b6d4" opacity={0.03} />
      <FloatingOrbs colors={["#06b6d4", "#8b5cf6", "#ec4899"]} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          position: "relative",
          zIndex: 1,
          padding: "0 120px",
        }}
      >
        {/* Main title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            fontSize: 64,
            fontWeight: 800,
            background: `linear-gradient(135deg, ${COLORS.accentTeal} 0%, ${COLORS.accentPurple} 50%, ${COLORS.accentPink} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            marginBottom: 4,
          }}
        >
          Modern Data Platform Framework
        </div>

        {/* Gradient line */}
        <div
          style={{
            width: lineWidth,
            height: 4,
            background: `linear-gradient(90deg, ${COLORS.accentTeal}, ${COLORS.accentPurple}, ${COLORS.accentPink})`,
            borderRadius: 2,
            marginTop: 20,
            marginBottom: 28,
            boxShadow: `0 0 20px ${COLORS.accentTeal}44`,
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            fontSize: 28,
            color: COLORS.textSecondary,
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.5,
            marginBottom: 48,
          }}
        >
          Aligns with modern data platform architectures and provides a clear
          mental model for designing enterprise data capabilities
        </div>

        {/* Architecture patterns */}
        <div
          style={{
            display: "flex",
            gap: 32,
            marginBottom: 48,
          }}
        >
          {PATTERNS.map((pattern, i) => {
            const patDelay = 60 + i * 10;
            const opacity = interpolate(frame - patDelay, [0, 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const scale = interpolate(
              frame - patDelay,
              [0, 15, 22],
              [0, 1.08, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            return (
              <div
                key={pattern.name}
                style={{
                  opacity,
                  transform: `scale(${scale})`,
                  background: `${pattern.color}10`,
                  border: `2px solid ${pattern.color}35`,
                  borderRadius: 20,
                  padding: "20px 40px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: pattern.color,
                    boxShadow: `0 0 12px ${pattern.color}`,
                  }}
                />
                <span
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: pattern.color,
                  }}
                >
                  {pattern.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Flow line connecting phases */}
        <div
          style={{
            opacity: interpolate(frame - 65, [0, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            display: "flex",
            alignItems: "center",
            gap: 0,
            marginBottom: 40,
          }}
        >
          {[
            { label: "Sources", color: "#3b82f6" },
            { label: "Ingest", color: "#8b5cf6" },
            { label: "Store", color: "#10b981" },
            { label: "Query", color: "#f97316" },
            { label: "Predict", color: "#ec4899" },
            { label: "Output", color: "#06b6d4" },
          ].map((phase, i) => {
            const phaseDelay = 75 + i * 6;
            const phaseOpacity = interpolate(
              frame - phaseDelay,
              [0, 12],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );

            return (
              <React.Fragment key={phase.label}>
                <div
                  style={{
                    opacity: phaseOpacity,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 14,
                      background: `${phase.color}20`,
                      border: `2px solid ${phase.color}40`,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: 22,
                      fontWeight: 700,
                      color: phase.color,
                    }}
                  >
                    {i + 1}
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      color: COLORS.textMuted,
                      fontWeight: 500,
                    }}
                  >
                    {phase.label}
                  </span>
                </div>
                {i < 5 && (
                  <div
                    style={{
                      width: `${flowLineGrow * 0.8}%`,
                      maxWidth: 80,
                      height: 3,
                      background: `linear-gradient(90deg, ${phase.color}60, ${
                        [
                          "#8b5cf6",
                          "#10b981",
                          "#f97316",
                          "#ec4899",
                          "#06b6d4",
                        ][i]
                      }60)`,
                      borderRadius: 2,
                      marginBottom: 24,
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Al Tayer Group attribution */}
        <div
          style={{
            opacity: interpolate(frame - 100, [0, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            fontSize: 22,
            color: COLORS.textMuted,
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          Designing Enterprise Data Capabilities at{" "}
          <span style={{ color: COLORS.accentTeal, fontWeight: 700 }}>
            Al Tayer Group
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
