import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0629B6",
          borderRadius: 40,
        }}
      >
        <svg width="136" height="136" viewBox="0 0 44 44" fill="none">
          <path
            d="M27.5 11.5H20.5C16.8 11.5 15.6 15.2 14.8 21.2C14.1 27.6 12.6 32.5 8.8 32.5C5.6 32.5 5.4 27.2 9.2 24.4C12.2 22.1 16.5 21.8 27.5 21.8"
            stroke="#FFFFFF"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="34.2" cy="21.8" r="2.7" fill="#FFFFFF" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
