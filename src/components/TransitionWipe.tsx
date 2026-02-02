import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";

export const TransitionWipe: React.FC<{
  color?: string;
}> = ({ color = "#06b6d4" }) => {
  const frame = useCurrentFrame();

  // Wipe in then wipe out
  const progress = interpolate(frame, [0, 12, 18, 30], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0e1a",
        zIndex: 100,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, ${color}15, #0a0e1a)`,
          transform: `scaleX(${progress})`,
          transformOrigin: "left",
        }}
      />

      {/* Center glow during transition */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}30 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${progress * 2})`,
          opacity: progress,
        }}
      />
    </AbsoluteFill>
  );
};
