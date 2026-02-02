import { CSSProperties } from "react";

export const COLORS = {
  darkBg: "#0a0e1a",
  cardBg: "#111827",
  cardBorder: "#1e293b",
  accentTeal: "#06b6d4",
  accentBlue: "#3b82f6",
  accentPurple: "#8b5cf6",
  accentPink: "#ec4899",
  accentOrange: "#f97316",
  accentGreen: "#10b981",
  accentRed: "#ef4444",
  accentYellow: "#eab308",
  textPrimary: "#f1f5f9",
  textSecondary: "#94a3b8",
  textMuted: "#64748b",
  gradientStart: "#06b6d4",
  gradientEnd: "#8b5cf6",
};

export const PHASE_COLORS: Record<string, string> = {
  sources: "#3b82f6",
  ingestion: "#8b5cf6",
  storage: "#10b981",
  historical: "#f97316",
  predictive: "#ec4899",
  output: "#06b6d4",
  orchestration: "#eab308",
  insights: "#ef4444",
};

export const fullScreen: CSSProperties = {
  width: 1920,
  height: 1080,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  overflow: "hidden",
};
