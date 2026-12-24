import { ImageResponse } from "next/og";

export const alt = "Webby — Modern websites built in days, not months";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#060710",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(79,124,255,0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(168,85,247,0.35), transparent 45%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              marginRight: 18,
              background: "linear-gradient(135deg,#22d3ee,#4f7cff,#a855f7,#f472b6)",
            }}
          />
          <div style={{ display: "flex", color: "#f4f6ff", fontSize: 40, fontWeight: 700 }}>
            Webby
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            marginTop: 40,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 960,
          }}
        >
          <span style={{ color: "#f4f6ff" }}>Modern websites that&nbsp;</span>
          <span style={{ color: "#22d3ee" }}>win customers</span>
          <span style={{ color: "#f4f6ff" }}>&nbsp;— built in days.</span>
        </div>

        <div style={{ display: "flex", marginTop: 28, color: "#9aa3bd", fontSize: 30, maxWidth: 860 }}>
          Free custom demo ready in a week. No commitment. You own everything.
        </div>
      </div>
    ),
    { ...size },
  );
}
