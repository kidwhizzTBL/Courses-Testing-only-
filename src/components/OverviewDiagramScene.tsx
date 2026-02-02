import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { COLORS } from "../styles";
import { GridBackground, FloatingOrbs } from "./Background";
import { AnimatedTitle } from "./AnimatedText";

const PHASES = [
  { num: "1", label: "Sources", color: "#3b82f6", y: 0 },
  { num: "2", label: "Ingestion & Transformation", color: "#8b5cf6", y: 0 },
  { num: "3", label: "Storage", color: "#10b981", y: 0 },
  { num: "4", label: "Historical Analytics", color: "#f97316", y: -1 },
  { num: "5", label: "Predictive Analytics", color: "#ec4899", y: 1 },
  { num: "6", label: "Output", color: "#06b6d4", y: 0 },
];

export const OverviewDiagramScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color="#06b6d4" opacity={0.03} />
      <FloatingOrbs colors={["#06b6d4", "#8b5cf6", "#10b981"]} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "100%",
          padding: "50px 80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <AnimatedTitle
          text="Architecture Overview"
          color={COLORS.accentTeal}
          fontSize={52}
          delay={5}
        />

        {/* Main diagram area */}
        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            marginTop: 24,
          }}
        >
          {/* Pipeline flow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              position: "relative",
            }}
          >
            {PHASES.map((phase, i) => {
              const boxDelay = 15 + i * 10;
              const opacity = interpolate(
                frame - boxDelay,
                [0, 18],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              );
              const scale = interpolate(
                frame - boxDelay,
                [0, 18, 25],
                [0.7, 1.05, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }
              );

              // For phases 4 & 5, offset vertically to show branching
              const yOffset = phase.y * 80;

              // Arrow opacity
              const arrowOpacity =
                i < PHASES.length - 1
                  ? interpolate(frame - boxDelay - 12, [0, 10], [0, 0.6], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 0;

              return (
                <React.Fragment key={phase.label}>
                  <div
                    style={{
                      opacity,
                      transform: `scale(${scale}) translateY(${yOffset}px)`,
                      background: `${phase.color}10`,
                      border: `2px solid ${phase.color}35`,
                      borderRadius: 20,
                      padding: "24px 22px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                      minWidth: 180,
                      boxShadow: `0 0 30px ${phase.color}15`,
                      position: "relative",
                    }}
                  >
                    {/* Number badge */}
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: `linear-gradient(135deg, ${phase.color}, ${phase.color}88)`,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontSize: 24,
                        fontWeight: 800,
                        color: "#fff",
                        boxShadow: `0 0 16px ${phase.color}44`,
                      }}
                    >
                      {phase.num}
                    </div>
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 600,
                        color: COLORS.textPrimary,
                        textAlign: "center",
                        lineHeight: 1.3,
                      }}
                    >
                      {phase.label}
                    </span>
                  </div>

                  {/* Arrow */}
                  {i < PHASES.length - 1 && (
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 28 28"
                      style={{ opacity: arrowOpacity, flexShrink: 0 }}
                    >
                      <path
                        d="M4 14 L20 14 M14 8 L22 14 L14 20"
                        stroke={COLORS.textMuted}
                        strokeWidth="2.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Orchestration bar at bottom */}
          <div
            style={{
              marginTop: 60,
              opacity: interpolate(frame - 85, [0, 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              width: "90%",
            }}
          >
            <div
              style={{
                background:
                  "linear-gradient(90deg, #eab30810, #eab30815, #eab30810)",
                border: "1.5px solid #eab30825",
                borderRadius: 16,
                padding: "20px 40px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#eab308",
                  boxShadow: "0 0 12px #eab308",
                }}
              />
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#eab308",
                  letterSpacing: "0.04em",
                }}
              >
                ORCHESTRATION & GOVERNANCE
              </span>
              <span
                style={{
                  fontSize: 18,
                  color: COLORS.textMuted,
                }}
              >
                — Quality, Performance, Compliance across all phases
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
