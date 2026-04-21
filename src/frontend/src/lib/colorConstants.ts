// Victorium Capital — Centralized Color Constants
// Simplified palette: gold for highlights only,
// green=positive, red=negative, blue=neutral, grey=secondary

export const COLORS = {
  // Brand — dark mode (default)
  gold: "oklch(0.675 0.115 62)",
  goldSubtle: "oklch(0.675 0.115 62 / 0.15)",
  goldBorder: "oklch(0.675 0.115 62 / 0.18)",
  goldLight: "oklch(0.42 0.12 62)", // for light mode — darkened for contrast
  goldDim: "oklch(0.675 0.115 62 / 0.75)",

  // Status / Semantic
  positive: "oklch(0.62 0.18 145)", // green
  positiveSubtle: "oklch(0.62 0.18 145 / 0.15)",
  positiveBright: "oklch(0.72 0.15 145)",
  negative: "oklch(0.58 0.22 22)", // red
  negativeSubtle: "oklch(0.58 0.22 22 / 0.15)",
  warning: "oklch(0.68 0.17 70)", // amber
  warningSubtle: "oklch(0.68 0.17 70 / 0.15)",
  neutral: "oklch(0.55 0.15 250)", // blue
  neutralSubtle: "oklch(0.55 0.15 250 / 0.15)",
  secondary: "oklch(0.55 0 0)", // grey

  // Chart palette (semantic)
  chartGold: "oklch(0.675 0.115 62)",
  chartBlue: "oklch(0.55 0.15 250)",
  chartGreen: "oklch(0.62 0.18 145)",
  chartRed: "oklch(0.58 0.22 22)",
  chartGrey: "oklch(0.55 0 0)",

  // Text — dark mode
  textPrimary: "oklch(0.93 0 0)",
  textSecondary: "oklch(0.62 0 0)",
  // Text — light mode
  textLight: "oklch(0.1 0 0)",
  textSecondaryLight: "oklch(0.35 0 0)",
  textMid: "oklch(0.45 0 0)",

  // Backgrounds — dark
  bgDark: "oklch(0.10 0.003 60)",
  bgCard: "oklch(0.15 0.003 60)",
  bgCardAlpha: "oklch(0.15 0.003 60 / 0.6)",
  // Backgrounds — light
  bgLight: "oklch(0.955 0.005 60)",
  bgCardLight: "oklch(0.93 0.005 60)",
  bgSurface: "oklch(0.12 0.003 60)",
  bgSurfaceHi: "oklch(0.155 0.003 60)",
  bgInner: "oklch(0.09 0.001 60)",

  // Borders
  borderDark: "oklch(0.675 0.115 62 / 0.18)",
  borderHover: "oklch(0.675 0.115 62 / 0.35)",
  borderLight: "oklch(0.82 0.01 60)",
  borderDivider: "oklch(0.675 0.115 62 / 0.08)",
  borderGrid: "oklch(0.18 0 0)",

  // Tooltip
  tooltipBg: "oklch(0.13 0.003 60 / 0.97)",
  tooltipBorder: "oklch(0.675 0.115 62 / 0.25)",

  // Tick / axis
  tick: "oklch(0.52 0 0)",
} as const;

// Chart color arrays for Recharts
export const CHART_COLORS = [
  COLORS.chartGold,
  COLORS.chartBlue,
  COLORS.chartGreen,
  COLORS.chartRed,
  COLORS.chartGrey,
];

// Semantic chart line colors (hex for Recharts compatibility)
export const CHART_HEX = {
  gold: "#C4A84A",
  blue: "#4A7FC4",
  green: "#4AC475",
  red: "#C44A4A",
  grey: "#808080",
} as const;

// Semantic status colors
export const STATUS_COLORS = {
  stabilized: {
    bg: COLORS.positiveSubtle,
    text: COLORS.positive,
    border: "oklch(0.62 0.18 145 / 0.3)",
  },
  renovation: {
    bg: COLORS.warningSubtle,
    text: COLORS.warning,
    border: "oklch(0.68 0.17 70 / 0.3)",
  },
  construction: {
    bg: "oklch(0.55 0.15 250 / 0.15)",
    text: COLORS.neutral,
    border: "oklch(0.55 0.15 250 / 0.3)",
  },
  acquisition: {
    bg: COLORS.goldSubtle,
    text: COLORS.gold,
    border: COLORS.goldBorder,
  },
  exit: {
    bg: COLORS.negativeSubtle,
    text: COLORS.negative,
    border: "oklch(0.58 0.22 22 / 0.3)",
  },
  pipeline: {
    bg: "oklch(0.55 0 0 / 0.15)",
    text: COLORS.secondary,
    border: "oklch(0.55 0 0 / 0.3)",
  },
} as const;

// Tooltip style object for Recharts
export const TOOLTIP_STYLE = {
  background: COLORS.tooltipBg,
  border: `1px solid ${COLORS.tooltipBorder}`,
  borderRadius: 8,
  fontSize: 12,
  fontFamily: "var(--font-display)",
  backdropFilter: "blur(8px)",
} as const;
