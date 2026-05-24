import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { accent, bg } = business.brand;
  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 20 60 L 60 20 L 100 60"
            stroke={accent}
            strokeWidth="12"
            fill="none"
            strokeLinecap="square"
          />
          <path
            d="M 20 100 L 60 60 L 100 100"
            stroke={accent}
            strokeWidth="12"
            fill="none"
            strokeLinecap="square"
            opacity="0.5"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
