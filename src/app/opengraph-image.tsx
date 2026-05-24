import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — e-bike collective`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 64,
          color: ink,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top row with mark + eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 32,
              color: ink,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 36 36">
              <path d="M 5 18 L 18 5 L 31 18" stroke={accent} strokeWidth="4" fill="none" />
              <path d="M 5 29 L 18 16 L 31 29" stroke={accent} strokeWidth="4" fill="none" opacity="0.55" />
            </svg>
            {business.name.toLowerCase()}
          </div>
          <span
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: "0.22em",
              color: accent,
              fontFamily: "monospace",
              textTransform: "uppercase",
            }}
          >
            ▸ PDX · EST. 2020 · 612 RIDERS
          </span>
        </div>

        {/* Massive headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            textTransform: "uppercase",
          }}
        >
          <div style={{ display: "flex", fontSize: 200, color: ink }}>Ride</div>
          <div style={{ display: "flex", fontSize: 200, color: accent, fontStyle: "italic", marginLeft: 40 }}>
            electric
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 200,
              color: ink,
              alignSelf: "flex-end",
              marginRight: 40,
            }}
          >
            together
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginTop: 40,
            fontSize: 20,
            color: inkMuted,
            fontFamily: "monospace",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          <span>BUILDS · SERVICE · GROUP RIDES</span>
          <span style={{ color: accent }}>{new URL(business.url).hostname}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
