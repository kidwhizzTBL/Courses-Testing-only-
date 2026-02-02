import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

export const GridBackground: React.FC<{
  color?: string;
  opacity?: number;
}> = ({ color = "#06b6d4", opacity: baseOpacity = 0.04 }) => {
  const frame = useCurrentFrame();

  const drift = interpolate(frame, [0, 300], [0, 30], {
    extrapolateRight: "extend",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
      }}
    >
      {/* Grid pattern */}
      <svg
        width="1920"
        height="1080"
        style={{
          position: "absolute",
          inset: 0,
          opacity: baseOpacity,
          transform: `translate(${drift}px, ${drift * 0.5}px)`,
        }}
      >
        <defs>
          <pattern
            id="grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke={color}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="2200" height="1400" fill="url(#grid)" />
      </svg>

      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}15 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
    </div>
  );
};

export const FloatingOrbs: React.FC<{
  colors?: string[];
}> = ({ colors = ["#06b6d4", "#8b5cf6", "#ec4899"] }) => {
  const frame = useCurrentFrame();

  const orbs = colors.map((color, i) => {
    const speed = 0.008 + i * 0.003;
    const radius = 200 + i * 100;
    const x = 960 + Math.sin(frame * speed + i * 2) * radius;
    const y = 540 + Math.cos(frame * speed * 0.7 + i * 1.5) * (radius * 0.6);
    const size = 300 + i * 80;

    const pulse = interpolate(
      Math.sin(frame * 0.03 + i),
      [-1, 1],
      [0.8, 1.2]
    );

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}12 0%, transparent 70%)`,
          left: x - size / 2,
          top: y - size / 2,
          transform: `scale(${pulse})`,
          filter: "blur(40px)",
        }}
      />
    );
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {orbs}
    </div>
  );
};

export const GradientLine: React.FC<{
  from: string;
  to: string;
  delay?: number;
}> = ({ from, to, delay = 0 }) => {
  const frame = useCurrentFrame();

  const width = interpolate(frame - delay, [0, 30], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        width,
        height: 4,
        background: `linear-gradient(90deg, ${from}, ${to})`,
        borderRadius: 2,
        marginTop: 16,
        marginBottom: 16,
        boxShadow: `0 0 20px ${from}44`,
      }}
    />
  );
};
