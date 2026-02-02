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
  PhaseNumber,
  AnimatedSubtitle,
} from "./AnimatedText";

const ETL_STEPS = [
  {
    letter: "E",
    title: "Extract",
    description:
      "Pull data from operational systems using various extraction methods (batch, real-time, CDC)",
    color: "#a78bfa",
  },
  {
    letter: "L",
    title: "Load",
    description:
      "Deliver data to storage destinations, aligning schemas between source and target systems",
    color: "#8b5cf6",
  },
  {
    letter: "T",
    title: "Transform",
    description:
      "Convert raw data into analysis-ready structures through cleansing, normalization, enrichment, and aggregation",
    color: "#7c3aed",
  },
];

export const IngestionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const color = PHASE_COLORS.ingestion;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color={color} />
      <FloatingOrbs colors={[color, "#6d28d9", "#a78bfa"]} />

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
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 8 }}>
          <PhaseNumber number="2" color={color} />
          <AnimatedTitle
            text="Ingestion & Transformation"
            color={color}
            fontSize={58}
            delay={5}
          />
        </div>

        <AnimatedSubtitle
          text="The critical processing gateway with three key functions"
          fontSize={28}
          delay={15}
          color={COLORS.textSecondary}
        />

        <GradientLine from={color} to={`${color}33`} delay={20} />

        {/* ELT Cards */}
        <div
          style={{
            display: "flex",
            gap: 36,
            marginTop: 40,
            flex: 1,
            alignItems: "stretch",
          }}
        >
          {ETL_STEPS.map((step, i) => {
            const cardDelay = 30 + i * 15;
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
            const letterScale = interpolate(
              frame - cardDelay - 5,
              [0, 15, 22],
              [0, 1.3, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            // Connecting arrow between cards
            const arrowOpacity =
              i < 2
                ? interpolate(frame - cardDelay - 15, [0, 10], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 0;

            return (
              <React.Fragment key={step.letter}>
                <div
                  style={{
                    flex: 1,
                    opacity,
                    transform: `translateY(${translateY}px)`,
                    background: `${step.color}08`,
                    border: `2px solid ${step.color}25`,
                    borderRadius: 24,
                    padding: "48px 36px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    position: "relative",
                    boxShadow: `0 0 40px ${step.color}10, inset 0 1px 0 ${step.color}15`,
                  }}
                >
                  {/* Large letter */}
                  <div
                    style={{
                      fontSize: 100,
                      fontWeight: 900,
                      color: step.color,
                      lineHeight: 1,
                      transform: `scale(${letterScale})`,
                      textShadow: `0 0 40px ${step.color}44`,
                      marginBottom: 16,
                    }}
                  >
                    {step.letter}
                  </div>

                  {/* Title */}
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 700,
                      color: COLORS.textPrimary,
                      marginBottom: 20,
                    }}
                  >
                    {step.title}
                  </div>

                  {/* Separator */}
                  <div
                    style={{
                      width: 60,
                      height: 3,
                      background: `linear-gradient(90deg, transparent, ${step.color}, transparent)`,
                      marginBottom: 24,
                      borderRadius: 2,
                    }}
                  />

                  {/* Description */}
                  <div
                    style={{
                      fontSize: 22,
                      color: COLORS.textSecondary,
                      lineHeight: 1.6,
                    }}
                  >
                    {step.description}
                  </div>
                </div>

                {/* Arrow between cards */}
                {i < 2 && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      opacity: arrowOpacity,
                    }}
                  >
                    <svg width="32" height="32" viewBox="0 0 32 32">
                      <path
                        d="M4 16 L24 16 M18 8 L26 16 L18 24"
                        stroke={color}
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={0.5}
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom note */}
        <div
          style={{
            marginTop: 32,
            opacity: interpolate(frame - 85, [0, 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: `${color}10`,
              border: `1px solid ${color}25`,
              borderRadius: 12,
              padding: "14px 32px",
              fontSize: 20,
              color: COLORS.textMuted,
              fontWeight: 500,
            }}
          >
            Modern architectures favor ELT over ETL — loading raw data first,
            then transforming in-place
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
