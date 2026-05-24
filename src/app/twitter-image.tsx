import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — e-bike collective`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted, onAccent } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "40%",
            background: accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: onAccent,
          }}
        >
          <svg width="220" height="220" viewBox="0 0 220 220">
            <path d="M 30 110 L 110 30 L 190 110" stroke={onAccent} strokeWidth="22" fill="none" strokeLinecap="square" />
            <path d="M 30 180 L 110 100 L 190 180" stroke={onAccent} strokeWidth="22" fill="none" strokeLinecap="square" opacity="0.55" />
          </svg>
        </div>
        <div
          style={{
            width: "60%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: 56,
            color: ink,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: accent,
              marginBottom: 24,
              fontFamily: "monospace",
            }}
          >
            ▸ PORTLAND · EST. 2020
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontWeight: 700,
              fontSize: 92,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              marginBottom: 32,
              color: ink,
            }}
          >
            <span>Ride</span>
            <span style={{ color: accent, fontStyle: "italic" }}>electric</span>
            <span style={{ alignSelf: "flex-end" }}>together</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: inkMuted,
              fontFamily: "monospace",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            {new URL(business.url).hostname}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
