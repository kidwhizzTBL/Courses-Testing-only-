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

const STORAGE_TYPES = [
  {
    name: "Data Lake",
    description: "Raw, unstructured storage at massive scale",
    icon: "🌊",
    features: ["Low cost", "Schema-on-read", "All formats"],
  },
  {
    name: "Data Warehouse",
    description: "Structured, optimized for analytics",
    icon: "🏛️",
    features: ["Columnar", "ACID", "SQL-native"],
  },
  {
    name: "Lakehouse",
    description: "Best of both — open format + warehouse features",
    icon: "⚡",
    features: ["Delta/Iceberg", "Scalable", "Unified"],
  },
];

export const StorageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const color = PHASE_COLORS.storage;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color={color} />
      <FloatingOrbs colors={[color, "#047857", "#34d399"]} />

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
          <PhaseNumber number="3" color={color} />
          <AnimatedTitle text="Storage" color={color} fontSize={64} delay={5} />
        </div>

        <AnimatedSubtitle
          text="The persistence layer optimized for different workloads"
          fontSize={28}
          delay={15}
          color={COLORS.textSecondary}
        />

        <GradientLine from={color} to={`${color}33`} delay={20} />

        {/* Main content: two columns */}
        <div
          style={{
            display: "flex",
            gap: 60,
            marginTop: 32,
            flex: 1,
          }}
        >
          {/* Left: bullets */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <AnimatedBullet
              text="Store data in query-accessible and processing-friendly formats"
              index={0}
              accentColor={color}
              delay={25}
            />
            <AnimatedBullet
              text="Optimize for low cost, scalability, and specific analytic workloads"
              index={1}
              accentColor={color}
              delay={25}
            />
            <AnimatedBullet
              text="Commonly uses columnar storage for analytical performance"
              index={2}
              accentColor={color}
              delay={25}
            />
            <AnimatedBullet
              text="May provide ACID compliance for data consistency guarantees"
              index={3}
              accentColor={color}
              delay={25}
            />
          </div>

          {/* Right: Storage type cards */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 24,
              justifyContent: "center",
            }}
          >
            {STORAGE_TYPES.map((type, i) => {
              const cardDelay = 40 + i * 15;
              const opacity = interpolate(
                frame - cardDelay,
                [0, 18],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              );
              const translateX = interpolate(
                frame - cardDelay,
                [0, 18],
                [60, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }
              );

              return (
                <div
                  key={type.name}
                  style={{
                    opacity,
                    transform: `translateX(${translateX}px)`,
                    background: `${color}08`,
                    border: `1.5px solid ${color}25`,
                    borderRadius: 20,
                    padding: "24px 28px",
                    display: "flex",
                    gap: 20,
                    alignItems: "center",
                    boxShadow: `0 0 30px ${color}08`,
                  }}
                >
                  <div style={{ fontSize: 44 }}>{type.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 700,
                        color: COLORS.textPrimary,
                        marginBottom: 6,
                      }}
                    >
                      {type.name}
                    </div>
                    <div
                      style={{
                        fontSize: 17,
                        color: COLORS.textSecondary,
                        marginBottom: 10,
                      }}
                    >
                      {type.description}
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      {type.features.map((f) => (
                        <span
                          key={f}
                          style={{
                            fontSize: 13,
                            background: `${color}18`,
                            color,
                            padding: "4px 12px",
                            borderRadius: 20,
                            fontWeight: 600,
                          }}
                        >
                          {f}
                        </span>
                      ))}
                    </div>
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
