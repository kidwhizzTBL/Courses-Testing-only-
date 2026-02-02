import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

export const AnimatedTitle: React.FC<{
  text: string;
  color?: string;
  fontSize?: number;
  delay?: number;
}> = ({ text, color = "#f1f5f9", fontSize = 72, delay = 0 }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const translateY = interpolate(frame - delay, [0, 20], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        fontSize,
        fontWeight: 800,
        color,
        textAlign: "center",
        lineHeight: 1.2,
        letterSpacing: "-0.02em",
      }}
    >
      {text}
    </div>
  );
};

export const AnimatedSubtitle: React.FC<{
  text: string;
  color?: string;
  fontSize?: number;
  delay?: number;
  maxWidth?: number;
}> = ({
  text,
  color = "#94a3b8",
  fontSize = 28,
  delay = 10,
  maxWidth = 1200,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const translateY = interpolate(frame - delay, [0, 20], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        fontSize,
        fontWeight: 400,
        color,
        textAlign: "center",
        lineHeight: 1.6,
        maxWidth,
      }}
    >
      {text}
    </div>
  );
};

export const AnimatedBullet: React.FC<{
  text: string;
  index: number;
  accentColor: string;
  delay?: number;
}> = ({ text, index, accentColor, delay = 0 }) => {
  const frame = useCurrentFrame();
  const itemDelay = delay + index * 12;

  const opacity = interpolate(frame - itemDelay, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const translateX = interpolate(frame - itemDelay, [0, 15], [-40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const dotScale = interpolate(frame - itemDelay, [0, 15, 20], [0, 1.3, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        display: "flex",
        alignItems: "flex-start",
        gap: 16,
        marginBottom: 16,
      }}
    >
      <div
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: accentColor,
          marginTop: 8,
          transform: `scale(${dotScale})`,
          flexShrink: 0,
          boxShadow: `0 0 12px ${accentColor}66`,
        }}
      />
      <div
        style={{
          fontSize: 26,
          color: "#cbd5e1",
          lineHeight: 1.5,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const PhaseNumber: React.FC<{
  number: string;
  color: string;
  delay?: number;
}> = ({ number, color, delay = 0 }) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame - delay, [0, 15, 22], [0, 1.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 80,
        height: 80,
        borderRadius: 20,
        background: `linear-gradient(135deg, ${color}, ${color}99)`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: 36,
        fontWeight: 800,
        color: "#fff",
        transform: `scale(${scale})`,
        opacity,
        boxShadow: `0 0 30px ${color}44, 0 8px 32px rgba(0,0,0,0.3)`,
      }}
    >
      {number}
    </div>
  );
};
