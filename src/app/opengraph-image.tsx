import { ImageResponse } from "next/og";

export const alt = "Karaflys — Cruises, International Flights & Vacation Packages";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #154d45 0%, #0a2622 100%)",
          color: "#fdfaf4",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 8, textTransform: "uppercase", color: "#d9c08e" }}>Karaflys</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontFamily: "serif", maxWidth: 900 }}>
            Cruises, international flights and vacation packages
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#d9c08e" }}>+1 (855) 253-3640</div>
        </div>
      </div>
    ),
    size,
  );
}
