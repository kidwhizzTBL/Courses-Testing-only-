import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { COLORS } from "../styles";
import { GridBackground, FloatingOrbs } from "./Background";
import { AnimatedTitle, AnimatedSubtitle } from "./AnimatedText";
import { GradientLine } from "./Background";

const INSIGHTS = [
  {
    title: "Separation of Concerns",
    description:
      "Historical (descriptive) and Predictive (prescriptive) analytics are architecturally distinct but share common storage and ingestion layers.",
    icon: "🔀",
    color: "#3b82f6",
  },
  {
    title: "Optimization Trade-offs",
    description:
      "Storage is explicitly optimized for cost, scalability, and workload patterns rather than transactional consistency.",
    icon: "⚖️",
    color: "#10b981",
  },
  {
    title: "End-to-End Lifecycle",
    description:
      "The architecture emphasizes the complete journey from raw data generation to actionable insights embedded in operations.",
    icon: "🔄",
    color: "#f97316",
  },
  {
    title: "Foundation of Governance",
    description:
      "Orchestration isn't an afterthought but a foundational capability ensuring quality, performance, and compliance across all phases.",
    icon: "🏛️",
    color: "#8b5cf6",
  },
];

export const InsightsScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color="#ef4444" opacity={0.03} />
      <FloatingOrbs colors={["#ef4444", "#3b82f6", "#10b981"]} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "50px 100px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <AnimatedTitle
            text="Key Architectural Insights"
            color="#ef4444"
            fontSize={60}
            delay={5}
          />

          <AnimatedSubtitle
            text="Principles that define modern enterprise data architecture"
            fontSize={26}
            delay={15}
            color={COLORS.textSecondary}
          />

          <GradientLine from="#ef4444" to="#ef444433" delay={18} />
        </div>

        {/* Insight cards - 2x2 grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 28,
            flex: 1,
            alignContent: "center",
          }}
        >
          {INSIGHTS.map((insight, i) => {
            const cardDelay = 25 + i * 12;
            const opacity = interpolate(frame - cardDelay, [0, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const scale = interpolate(
              frame - cardDelay,
              [0, 20, 28],
              [0.92, 1.02, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            const numberOpacity = interpolate(
              frame - cardDelay - 5,
              [0, 12],
              [0, 0.08],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );

            return (
              <div
                key={insight.title}
                style={{
                  opacity,
                  transform: `scale(${scale})`,
                  background: `${insight.color}06`,
                  border: `1.5px solid ${insight.color}22`,
                  borderRadius: 24,
                  padding: "36px 36px",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: `0 0 40px ${insight.color}08`,
                }}
              >
                {/* Background number */}
                <div
                  style={{
                    position: "absolute",
                    top: -10,
                    right: 10,
                    fontSize: 140,
                    fontWeight: 900,
                    color: insight.color,
                    opacity: numberOpacity,
                    lineHeight: 1,
                  }}
                >
                  {i + 1}
                </div>

                {/* Top accent line */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: `linear-gradient(90deg, ${insight.color}, transparent)`,
                  }}
                />

                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                  <div style={{ fontSize: 36 }}>{insight.icon}</div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 700,
                      color: insight.color,
                    }}
                  >
                    {insight.title}
                  </div>
                </div>

                <div
                  style={{
                    fontSize: 21,
                    color: COLORS.textSecondary,
                    lineHeight: 1.55,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {insight.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
