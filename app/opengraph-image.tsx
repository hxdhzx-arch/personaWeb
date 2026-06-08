import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "personaWeb — your corner of the net";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default share card for the marketing pages.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 70, right: 84, width: 170, height: 170, background: "#FF4DBE", transform: "rotate(45deg)", borderRadius: 40 }} />
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 800, color: "#F4F4F4" }}>
          <div style={{ width: 20, height: 20, background: "#2E8BFF", borderRadius: 5, transform: "rotate(45deg)", marginRight: 14 }} /> personaWeb
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 900, color: "#F4F4F4", lineHeight: 1, letterSpacing: "-3px", textTransform: "uppercase" }}>
            <span>your corner</span>
            <span>of the net<span style={{ color: "#FF4DBE" }}>.</span></span>
          </div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 30, color: "#8C8C8C" }}>Make your own bold personal homepage in minutes.</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
