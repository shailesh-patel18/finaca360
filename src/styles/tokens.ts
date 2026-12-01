export const STATUS_ORB_GRADIENTS = {
  mint: "radial-gradient(circle at 35% 30%, #A8E6CF 0%, #7FD1AE 100%)",
  amber: "radial-gradient(circle at 35% 30%, #F6C667 0%, #F2A93B 100%)",
  coral: "radial-gradient(circle at 35% 30%, #F5A097 0%, #EE7F73 100%)",
} as const;

export const DESIGN_TOKENS = {
  colors: {
    navy: "#061333",
    navyLighter: "#0C2052",
    cobalt: "#0629B6",
    cobaltBright: "#7AA2FF",
    ice: "#F5F8FF",
    white: "#FFFFFF",
    mintLight: "#A8E6CF",
    mintDark: "#7FD1AE",
    amberLight: "#F6C667",
    amberDark: "#F2A93B",
    coralLight: "#F5A097",
    coralDark: "#EE7F73",
  },
  radius: {
    card: "20px",
    button: "999px",
    input: "14px",
  },
  layout: {
    maxContentWidth: "1200px",
    sectionPaddingDesktop: "96px",
    sectionPaddingMobile: "64px",
    gridUnit: "8px",
  },
} as const;
