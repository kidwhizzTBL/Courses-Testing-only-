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

export const PredictiveScene: React.FC = () => {
  const frame = useCurrentFrame();
  const color = PHASE_COLORS.predictive;

  // Neural network nodes for animation
  const layers = [
    [200, 280, 360, 440, 520],
    [240, 340, 440],
    [280, 380],
    [340],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <GridBackground color={color} />
      <FloatingOrbs colors={[color, "#be185d", "#f472b6"]} />

      <div
        style={{
          display: "flex",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left side - Neural net visualization */}
        <div
          style={{
            width: 520,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 40px 60px 80px",
          }}
        >
          <div
            style={{
              opacity: interpolate(frame - 30, [0, 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              background: `${color}06`,
              border: `1.5px solid ${color}20`,
              borderRadius: 24,
              padding: 40,
              width: "100%",
              height: 480,
              position: "relative",
            }}
          >
            <div
              style={{
                fontSize: 18,
                color: COLORS.textMuted,
                marginBottom: 24,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              ML Model Architecture
            </div>

            {/* Neural network visualization */}
            <svg
              width="360"
              height="340"
              viewBox="0 0 360 340"
              style={{ marginLeft: 10 }}
            >
              {/* Connections */}
              {layers.map((layer, li) =>
                li < layers.length - 1
                  ? layer.map((y1, ni) =>
                      layers[li + 1].map((y2, ni2) => {
                        const connDelay = 40 + li * 10 + ni * 3;
                        const connOpacity = interpolate(
                          frame - connDelay,
                          [0, 15],
                          [0, 0.3],
                          {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                          }
                        );

                        // Pulse traveling along connection
                        const pulseProgress = interpolate(
                          (frame - connDelay - 15) % 60,
                          [0, 60],
                          [0, 1],
                          {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                          }
                        );

                        const x1 = 40 + li * 100;
                        const x2 = 40 + (li + 1) * 100;
                        const scaledY1 = (y1 - 200) * 0.85;
                        const scaledY2 = (y2 - 200) * 0.85;

                        return (
                          <React.Fragment
                            key={`${li}-${ni}-${ni2}`}
                          >
                            <line
                              x1={x1}
                              y1={scaledY1 + 170}
                              x2={x2}
                              y2={scaledY2 + 170}
                              stroke={color}
                              strokeWidth={1.5}
                              opacity={connOpacity}
                            />
                            {frame > connDelay + 15 && (
                              <circle
                                cx={x1 + (x2 - x1) * pulseProgress}
                                cy={
                                  scaledY1 +
                                  170 +
                                  (scaledY2 - scaledY1) * pulseProgress
                                }
                                r={3}
                                fill={color}
                                opacity={0.8}
                              />
                            )}
                          </React.Fragment>
                        );
                      })
                    )
                  : null
              )}

              {/* Nodes */}
              {layers.map((layer, li) =>
                layer.map((y, ni) => {
                  const nodeDelay = 35 + li * 10 + ni * 5;
                  const nodeScale = interpolate(
                    frame - nodeDelay,
                    [0, 12, 18],
                    [0, 1.3, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.out(Easing.cubic),
                    }
                  );
                  const x = 40 + li * 100;
                  const scaledY = (y - 200) * 0.85 + 170;

                  return (
                    <circle
                      key={`node-${li}-${ni}`}
                      cx={x}
                      cy={scaledY}
                      r={12 * nodeScale}
                      fill={`${color}30`}
                      stroke={color}
                      strokeWidth={2}
                    />
                  );
                })
              )}

              {/* Layer labels */}
              {["Input", "Hidden", "Hidden", "Output"].map((label, i) => (
                <text
                  key={label + i}
                  x={40 + i * 100}
                  y={325}
                  textAnchor="middle"
                  fill={COLORS.textMuted}
                  fontSize={12}
                  fontWeight={500}
                >
                  {label}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Right side - Content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 100px 60px 40px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 8 }}>
            <PhaseNumber number="5" color={color} />
            <AnimatedTitle
              text="Query & Processing"
              color={color}
              fontSize={52}
              delay={5}
            />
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
              PREDICTIVE
            </span>
          </div>

          <AnimatedSubtitle
            text="Forward-looking analytics and ML capabilities"
            fontSize={26}
            delay={20}
            color={COLORS.textSecondary}
          />

          <GradientLine from={color} to={`${color}33`} delay={25} />

          <div style={{ marginTop: 16 }}>
            <AnimatedBullet
              text="Apply advanced analytics and machine learning models"
              index={0}
              accentColor={color}
              delay={30}
            />
            <AnimatedBullet
              text='"Predict what will happen in the future"'
              index={1}
              accentColor={color}
              delay={30}
            />
            <AnimatedBullet
              text="Build data-driven and ML applications"
              index={2}
              accentColor={color}
              delay={30}
            />
            <AnimatedBullet
              text="Enable real-time scoring, recommendation engines, and automated decision-making"
              index={3}
              accentColor={color}
              delay={30}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
