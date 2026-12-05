import { ImageResponse } from "next/og";

export const alt = "Muh Fawwaz — Digital Designer & Creative Developer";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          color: "#09090b",
          padding: "48px 56px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Meta Bar */}
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "flex-start",
            fontSize: 16,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span>Muh Fawwaz</span>
            <span style={{ fontWeight: 500, color: "#a1a1aa", marginTop: 2 }}>
              Digital Designer
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span>Designing at</span>
            <span style={{ fontWeight: 500, color: "#a1a1aa", marginTop: 2 }}>
              Visions Design
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: "#ef4444", fontWeight: 500 }}>(01)</span>
            <span>Portfolio</span>
          </div>
        </div>

        {/* Center Giant F/ /WZ */}
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 196,
            fontWeight: 500,
            letterSpacing: "-0.06em",
            lineHeight: 0.9,
            color: "#18181b",
          }}
        >
          <span>F/</span>
          <span>/WZ</span>
        </div>

        {/* Bottom Statement */}
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <p
            style={{
              margin: 0,
              maxWidth: 560,
              fontSize: 28,
              fontWeight: 400,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#09090b",
            }}
          >
            Designing impactful digital experiences through UI/UX, branding,
            interactions, and motion graphics.
          </p>
          <span
            style={{
              fontSize: 15,
              color: "#71717a",
              letterSpacing: "-0.01em",
            }}
          >
            muhfawwaz.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
