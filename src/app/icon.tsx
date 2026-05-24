import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  const { accent, ink, bg } = business.brand;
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
          color: ink,
          position: "relative",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 3 11 L 11 3 L 19 11"
            stroke={accent}
            strokeWidth="3"
            fill="none"
            strokeLinecap="square"
          />
          <path
            d="M 3 18 L 11 10 L 19 18"
            stroke={accent}
            strokeWidth="3"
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
