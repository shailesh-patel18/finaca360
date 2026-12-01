import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#061333",
          lighter: "#0C2052",
          muted: "#3D4C6B",
          subtle: "#586785",
        },
        cobalt: {
          DEFAULT: "#0629B6",
          hover: "#041E8A",
          electric: "#1E4EE8",
          bright: "#7AA2FF",
          soft: "#E8EEFF",
        },
        ice: {
          DEFAULT: "#F5F8FF",
          dark: "#E8EFFC",
        },
        white: "#FFFFFF",
        mint: {
          light: "#A8E6CF",
          DEFAULT: "#93DCBE",
          dark: "#7FD1AE",
        },
        amberOrb: {
          light: "#F6C667",
          DEFAULT: "#F4B851",
          dark: "#F2A93B",
        },
        coral: {
          light: "#F5A097",
          DEFAULT: "#F18F85",
          dark: "#EE7F73",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      borderRadius: {
        card: "20px",
        pill: "999px",
        input: "14px",
      },
      maxWidth: {
        content: "1200px",
      },
      spacing: {
        "section-sm": "64px",
        "section-lg": "96px",
      },
      letterSpacing: {
        tightest: "-0.02em",
      },
      boxShadow: {
        soft: "0 4px 14px rgba(6, 19, 51, 0.04), 0 12px 32px rgba(6, 41, 182, 0.05)",
        card: "0 2px 8px rgba(6, 19, 51, 0.04), 0 16px 40px rgba(6, 19, 51, 0.07)",
        "card-dark": "0 10px 36px rgba(3, 10, 28, 0.42)",
        "cobalt-glow":
          "0 10px 28px rgba(6, 41, 182, 0.30), 0 2px 8px rgba(6, 41, 182, 0.18)",
        "orb-mint": "0 0 28px rgba(127, 209, 174, 0.55)",
        "orb-amber": "0 0 28px rgba(242, 169, 59, 0.50)",
        "orb-coral": "0 0 28px rgba(238, 127, 115, 0.50)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.95" },
          "50%": { transform: "scale(1.06)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        breathe: "breathe 4s ease-in-out infinite",
        shimmer: "shimmer 2.8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
