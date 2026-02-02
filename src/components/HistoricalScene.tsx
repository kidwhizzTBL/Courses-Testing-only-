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
  AnimatedBullet,
  PhaseNumber,
  AnimatedSubtitle,
} from "./AnimatedText";

export const HistoricalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const color = PHASE_COLORS.historical;

  // Animated chart bars
  const bars = [
    { height: 120, label: "Q1" },
    { height: 180, label: "Q2" },
    { height: 90, label: "Q3" },
    { height: 210, label: "Q4" },
    { height: 150, label: "Q5" },
    { height: 240, label: "Q6" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color={color} />
      <FloatingOrbs colors={[color, "#ea580c", "#fdba74"]} />

      <div
        style={{
          display: "flex",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left side - Content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 60px 60px 100px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 8 }}>
            <PhaseNumber number="4" color={color} />
            <div>
              <AnimatedTitle
                text="Query & Processing"
                color={color}
                fontSize={52}
                delay={5}
              />
            </div>
          </div>

          <div
            style={{
              opacity: interpolate(frame - 15, [0, 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              display: "inline-flex",
              background: `${color}15`,
              border: `1px solid ${color}30`,
              borderRadius: 30,
              padding: "8px 24px",
              marginBottom: 8,
              alignSelf: "flex-start",
              marginLeft: 100,
            }}
          >
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color,
                letterSpacing: "0.05em",
              }}
            >
              HISTORICAL
            </span>
          </div>

          <div style={{ marginLeft: 100 }}>
            <AnimatedSubtitle
              text="Retrospective analytics capabilities"
              fontSize={26}
              delay={20}
              color={COLORS.textSecondary}
            />

            <GradientLine from={color} to={`${color}33`} delay={25} />
          </div>

          <div style={{ marginTop: 16, marginLeft: 100 }}>
            <AnimatedBullet
              text="Provide interfaces for analysts and data scientists to derive insights"
              index={0}
              accentColor={color}
              delay={30}
            />
            <AnimatedBullet
              text="Execute queries and data models using distributed compute"
              index={1}
              accentColor={color}
              delay={30}
            />
            <AnimatedBullet
              text='Focus: "Describe what happened in the past"'
              index={2}
              accentColor={color}
              delay={30}
            />
            <AnimatedBullet
              text="Supports BI, reporting, and exploratory data analysis"
              index={3}
              accentColor={color}
              delay={30}
            />
          </div>
        </div>

        {/* Right side - Animated chart */}
        <div
          style={{
            width: 560,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 80px 60px 20px",
          }}
        >
          <div
            style={{
              opacity: interpolate(frame - 40, [0, 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              background: `${color}06`,
              border: `1.5px solid ${color}20`,
              borderRadius: 24,
              padding: "40px 36px",
              width: "100%",
            }}
          >
            {/* Mini chart title */}
            <div
              style={{
                fontSize: 18,
                color: COLORS.textMuted,
                marginBottom: 32,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Historical Performance Analysis
            </div>

            {/* Bar chart */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-around",
                height: 260,
                borderBottom: `2px solid ${COLORS.textMuted}30`,
                paddingBottom: 8,
              }}
            >
              {bars.map((bar, i) => {
                const barDelay = 50 + i * 8;
                const barHeight = interpolate(
                  frame - barDelay,
                  [0, 25],
                  [0, bar.height],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.cubic),
                  }
                );

                return (
                  <div
                    key={bar.label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: barHeight,
                        background: `linear-gradient(180deg, ${color}, ${color}60)`,
                        borderRadius: "8px 8px 0 0",
                        boxShadow: `0 0 20px ${color}30`,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 14,
                        color: COLORS.textMuted,
                        fontWeight: 500,
                      }}
                    >
                      {bar.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Chart label */}
            <div
              style={{
                textAlign: "center",
                marginTop: 20,
                fontSize: 16,
                color: COLORS.textMuted,
                fontStyle: "italic",
              }}
            >
              "What happened?" — Descriptive Analytics
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
