import { ImageResponse } from "next/og";

import { waveforms } from "@/data/waveforms";

export const alt = "Lifesound Productions. Sound that moves. Engineering that delivers.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        backgroundColor: "#101317",
        color: "#ffffff",
        fontSize: 72,
      }}
    >
      <div style={{ display: "flex", fontSize: 36 }}>Lifesound Productions</div>
      <div style={{ display: "flex", alignItems: "center", height: 160, gap: 5 }}>
        {waveforms.sampleMix.slice(0, 106).map((peak, index) => (
          <div
            key={index}
            style={{ width: 5, height: peak * 1.6, backgroundColor: "#38a9e8" }}
          />
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <div>Sound that moves.</div>
        <div style={{ color: "#38a9e8" }}>Engineering that delivers.</div>
      </div>
    </div>,
    size,
  );
}
