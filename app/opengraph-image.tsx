import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt = `${site.name} — IT Support, Training & Business Development`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#f7f6f2",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", color: "#3f6b5a", fontSize: 26, letterSpacing: 4 }}>
          {site.roleLine}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            color: "#1f2a2e",
            fontSize: 96,
            lineHeight: 1.05,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            color: "#5b6b70",
            fontSize: 36,
            maxWidth: 900,
          }}
        >
          Educator turned IT and business professional, now based in Boston.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            width: 160,
            height: 8,
            borderRadius: 9999,
            backgroundColor: "#3f6b5a",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
