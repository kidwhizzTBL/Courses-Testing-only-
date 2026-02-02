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

const OUTPUT_CHANNELS = [
  {
    icon: "📊",
    label: "Dashboards",
    description: "Interactive visual analytics",
  },
  {
    icon: "📋",
    label: "Reports",
    description: "Scheduled business reports",
  },
  {
    icon: "🔔",
    label: "Alerts",
    description: "Real-time notifications",
  },
  {
    icon: "⚙️",
    label: "Operational Systems",
    description: "Embedded intelligence",
  },
  {
    icon: "📱",
    label: "Applications",
    description: "Data-driven products",
  },
  {
    icon: "🔄",
    label: "Feedback Loop",
    description: "Insights back to processes",
  },
];

export const OutputScene: React.FC = () => {
  const frame = useCurrentFrame();
  const color = PHASE_COLORS.output;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color={color} />
      <FloatingOrbs colors={[color, "#0891b2", "#67e8f9"]} />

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
          <PhaseNumber number="6" color={color} />
          <AnimatedTitle text="Output" color={color} fontSize={64} delay={5} />
        </div>

        <AnimatedSubtitle
          text="The delivery and activation layer"
          fontSize={28}
          delay={15}
          color={COLORS.textSecondary}
        />

        <GradientLine from={color} to={`${color}33`} delay={20} />

        {/* Two columns */}
        <div
          style={{
            display: "flex",
            gap: 60,
            flex: 1,
            marginTop: 24,
          }}
        >
          {/* Left: Bullets */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <AnimatedBullet
              text="Present results through dashboards, reports, and alerts to internal and external users"
              index={0}
              accentColor={color}
              delay={25}
            />
            <AnimatedBullet
              text="Embed data models into operational systems for operational intelligence"
              index={1}
              accentColor={color}
              delay={25}
            />
            <AnimatedBullet
              text="Close the loop by feeding insights back into business processes"
              index={2}
              accentColor={color}
              delay={25}
            />
          </div>

          {/* Right: Output channel grid */}
          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              alignContent: "center",
            }}
          >
            {OUTPUT_CHANNELS.map((channel, i) => {
              const cardDelay = 35 + i * 8;
              const opacity = interpolate(
                frame - cardDelay,
                [0, 15],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              );
              const scale = interpolate(
                frame - cardDelay,
                [0, 15, 22],
                [0.85, 1.03, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }
              );

              return (
                <div
                  key={channel.label}
                  style={{
                    opacity,
                    transform: `scale(${scale})`,
                    background: `${color}08`,
                    border: `1.5px solid ${color}20`,
                    borderRadius: 16,
                    padding: "20px 20px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 6,
                    boxShadow: `0 0 20px ${color}08`,
                  }}
                >
                  <div style={{ fontSize: 32 }}>{channel.icon}</div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: COLORS.textPrimary,
                    }}
                  >
                    {channel.label}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: COLORS.textMuted,
                    }}
                  >
                    {channel.description}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
