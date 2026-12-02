import { ImageResponse } from "next/og";
import { COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/content/site";

export const alt = `${SITE_CONFIG.name} — ${COPY.hero.heading}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#061333",
          backgroundImage:
            "radial-gradient(circle at 82% 50%, rgba(122, 162, 255, 0.24) 0%, rgba(6, 41, 182, 0.20) 38%, transparent 68%)",
          padding: "64px 72px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Left copy + official Cobalt Finaca mark */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "700px",
            height: "100%",
          }}
        >
          {/* Logo mark + Finaca divider + name */}
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "16px",
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                <path
                  d="M27.5 11.5H20.5C16.8 11.5 15.6 15.2 14.8 21.2C14.1 27.6 12.6 32.5 8.8 32.5C5.6 32.5 5.4 27.2 9.2 24.4C12.2 22.1 16.5 21.8 27.5 21.8"
                  stroke="#0629B6"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="34.2" cy="21.8" r="2.7" fill="#0629B6" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "36px",
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  color: "#FFFFFF",
                }}
              >
                {SITE_CONFIG.name}
              </span>
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#7AA2FF",
                  letterSpacing: "0.02em",
                }}
              >
                {COPY.hero.badge}
              </span>
            </div>
          </div>

          {/* Main headline + tagline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                fontSize: "64px",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
              }}
            >
              {COPY.hero.heading}
            </div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: 500,
                lineHeight: 1.4,
                color: "#D4DEF2",
              }}
            >
              {SITE_CONFIG.tagline}
            </div>
          </div>

          {/* Waitlist pill */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#1E4EE8",
                color: "#FFFFFF",
                borderRadius: "999px",
                padding: "14px 28px",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {COPY.hero.primaryCta}
            </div>
            <span style={{ fontSize: "18px", color: "#B8C7E5" }}>
              3 months of Pro free at launch
            </span>
          </div>
        </div>

        {/* Right visual: glowing mint orb & safe to spend preview */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "320px",
            height: "440px",
            borderRadius: "36px",
            backgroundColor: "#0C2052",
            border: "2px solid rgba(122, 162, 255, 0.35)",
            boxShadow: "0 24px 64px rgba(3, 10, 28, 0.6)",
            padding: "36px 28px",
            gap: "28px",
          }}
        >
          <div
            style={{
              width: "164px",
              height: "164px",
              borderRadius: "999px",
              background:
                "radial-gradient(circle at 35% 30%, #A8E6CF 0%, #7FD1AE 70%, #58B58E 100%)",
              boxShadow: "0 0 56px rgba(127, 209, 174, 0.55)",
              display: "flex",
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "18px", color: "#D4DEF2", fontWeight: 500 }}>
              {COPY.finalCta.phonePreview.safeToSpendLabel}
            </span>
            <span
              style={{
                fontSize: "54px",
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
              }}
            >
              {COPY.finalCta.phonePreview.safeToSpendValue}
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                color: "#A8E6CF",
                fontWeight: 600,
              }}
            >
              <span>Healthy cash</span>
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "999px",
                  backgroundColor: "#A8E6CF",
                }}
              />
              <span>Read-only &amp; private</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
