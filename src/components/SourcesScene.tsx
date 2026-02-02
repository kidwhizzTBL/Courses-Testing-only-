import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { COLORS, PHASE_COLORS } from "../styles";
import { GridBackground, FloatingOrbs } from "./Background";
import {
  AnimatedTitle,
  AnimatedBullet,
  PhaseNumber,
  AnimatedSubtitle,
} from "./AnimatedText";
import { GradientLine } from "./Background";

const SOURCE_ICONS = [
  { label: "Transactional\nSystems", icon: "💳", x: 140, y: 200 },
  { label: "Customer\nInteractions", icon: "👥", x: 140, y: 440 },
  { label: "IoT Devices", icon: "📡", x: 140, y: 680 },
  { label: "External\nData Feeds", icon: "🌐", x: 140, y: 880 },
];

export const SourcesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const color = PHASE_COLORS.sources;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color={color} />
      <FloatingOrbs colors={[color, "#1e40af", "#06b6d4"]} />

      <div
        style={{
          display: "flex",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left side - Source icons */}
        <div
          style={{
            width: 380,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            padding: "60px 30px",
          }}
        >
          {SOURCE_ICONS.map((source, i) => {
            const itemDelay = 15 + i * 10;
            const opacity = interpolate(frame - itemDelay, [0, 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const scale = interpolate(
              frame - itemDelay,
              [0, 15, 22],
              [0, 1.1, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            // Pulse effect for connecting lines
            const lineWidth = interpolate(
              frame - itemDelay - 10,
              [0, 20],
              [0, 100],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            return (
              <div
                key={source.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  opacity,
                }}
              >
                <div
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 20,
                    background: `${color}15`,
                    border: `2px solid ${color}35`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: 36,
                    transform: `scale(${scale})`,
                    boxShadow: `0 0 24px ${color}20`,
                  }}
                >
                  {source.icon}
                </div>
                <div
                  style={{
                    width: lineWidth,
                    height: 3,
                    background: `linear-gradient(90deg, ${color}80, ${color}20)`,
                    borderRadius: 2,
                  }}
                />
                <div
                  style={{
                    fontSize: 15,
                    color: COLORS.textSecondary,
                    fontWeight: 500,
                    whiteSpace: "pre-line",
                    lineHeight: 1.3,
                  }}
                >
                  {source.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right side - Content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 80px 60px 40px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 12 }}>
            <PhaseNumber number="1" color={color} />
            <AnimatedTitle text="Sources" color={color} fontSize={64} delay={5} />
          </div>

          <AnimatedSubtitle
            text="The foundation layer where data originates"
            fontSize={30}
            delay={15}
            color={COLORS.textSecondary}
          />

          <GradientLine from={color} to={`${color}33`} delay={20} />

          <div style={{ marginTop: 20 }}>
            <AnimatedBullet
              text="Generate relevant business and operational data from various touchpoints"
              index={0}
              accentColor={color}
              delay={30}
            />
            <AnimatedBullet
              text="Encompasses transactional systems, customer interactions, IoT devices, and external data feeds"
              index={1}
              accentColor={color}
              delay={30}
            />
            <AnimatedBullet
              text="Acts as the raw material input for the entire data ecosystem"
              index={2}
              accentColor={color}
              delay={30}
            />
          </div>

          {/* Data flow indicator */}
          <div
            style={{
              marginTop: 40,
              display: "flex",
              alignItems: "center",
              gap: 16,
              opacity: interpolate(frame - 80, [0, 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                background: `${color}15`,
                border: `1px solid ${color}30`,
                borderRadius: 12,
                padding: "12px 24px",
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
                  background: color,
                  boxShadow: `0 0 8px ${color}`,
                }}
              />
              <span
                style={{
                  fontSize: 18,
                  color: COLORS.textMuted,
                  fontWeight: 500,
                }}
              >
                Raw data flows into the ingestion pipeline →
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
