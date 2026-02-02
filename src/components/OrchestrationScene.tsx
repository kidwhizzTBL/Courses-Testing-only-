import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { COLORS, PHASE_COLORS } from "../styles";
import { GridBackground, FloatingOrbs, GradientLine } from "./Background";
import {
  AnimatedTitle,
  AnimatedSubtitle,
} from "./AnimatedText";

const ORCHESTRATION_PILLARS = [
  {
    icon: "🔗",
    title: "Data Flow Coordination",
    description:
      "Coordinate the flow of data and execution of computations across the full lifecycle",
    color: "#eab308",
  },
  {
    icon: "✅",
    title: "Data Quality",
    description:
      "Ensure proper data quality through validation, profiling, and monitoring",
    color: "#22c55e",
  },
  {
    icon: "⚡",
    title: "Performance",
    description:
      "Maintain performance through resource optimization and query tuning",
    color: "#f97316",
  },
  {
    icon: "🛡️",
    title: "Governance",
    description:
      "Enforce governance through access controls, lineage tracking, and compliance frameworks",
    color: "#8b5cf6",
  },
];

export const OrchestrationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const color = PHASE_COLORS.orchestration;

  // Animated flow line that connects all pillars
  const flowProgress = interpolate(frame - 50, [0, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color={color} />
      <FloatingOrbs colors={[color, "#a16207", "#facc15"]} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "60px 100px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header with foundation badge */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              opacity: interpolate(frame, [5, 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              background: `${color}12`,
              border: `1.5px solid ${color}30`,
              borderRadius: 30,
              padding: "8px 24px",
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Foundation Layer
            </span>
          </div>

          <AnimatedTitle
            text="Orchestration"
            color={color}
            fontSize={68}
            delay={8}
          />

          <AnimatedSubtitle
            text="The critical coordination function underpinning every phase"
            fontSize={28}
            delay={18}
            color={COLORS.textSecondary}
          />

          <GradientLine from={color} to={`${color}33`} delay={22} />
        </div>

        {/* Pillar cards in a row */}
        <div
          style={{
            display: "flex",
            gap: 28,
            flex: 1,
            marginTop: 20,
            position: "relative",
          }}
        >
          {/* Connecting line underneath */}
          <div
            style={{
              position: "absolute",
              bottom: 30,
              left: "5%",
              width: `${flowProgress * 90}%`,
              height: 4,
              background: `linear-gradient(90deg, ${ORCHESTRATION_PILLARS[0].color}, ${ORCHESTRATION_PILLARS[1].color}, ${ORCHESTRATION_PILLARS[2].color}, ${ORCHESTRATION_PILLARS[3].color})`,
              borderRadius: 2,
              boxShadow: `0 0 16px ${color}44`,
            }}
          />

          {ORCHESTRATION_PILLARS.map((pillar, i) => {
            const cardDelay = 28 + i * 12;
            const opacity = interpolate(frame - cardDelay, [0, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const translateY = interpolate(
              frame - cardDelay,
              [0, 20],
              [50, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            const iconPulse = interpolate(
              Math.sin((frame - cardDelay) * 0.05),
              [-1, 1],
              [0.95, 1.05]
            );

            return (
              <div
                key={pillar.title}
                style={{
                  flex: 1,
                  opacity,
                  transform: `translateY(${translateY}px)`,
                  background: `${pillar.color}08`,
                  border: `1.5px solid ${pillar.color}25`,
                  borderRadius: 24,
                  padding: "40px 28px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  position: "relative",
                  boxShadow: `0 0 30px ${pillar.color}10`,
                }}
              >
                {/* Top glow */}
                <div
                  style={{
                    position: "absolute",
                    top: -2,
                    left: "20%",
                    right: "20%",
                    height: 3,
                    background: `linear-gradient(90deg, transparent, ${pillar.color}, transparent)`,
                    borderRadius: 2,
                  }}
                />

                <div
                  style={{
                    fontSize: 52,
                    marginBottom: 20,
                    transform: `scale(${iconPulse})`,
                  }}
                >
                  {pillar.icon}
                </div>

                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: pillar.color,
                    marginBottom: 16,
                    lineHeight: 1.3,
                  }}
                >
                  {pillar.title}
                </div>

                <div
                  style={{
                    width: 40,
                    height: 3,
                    background: pillar.color,
                    borderRadius: 2,
                    marginBottom: 18,
                    opacity: 0.5,
                  }}
                />

                <div
                  style={{
                    fontSize: 19,
                    color: COLORS.textSecondary,
                    lineHeight: 1.55,
                  }}
                >
                  {pillar.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
