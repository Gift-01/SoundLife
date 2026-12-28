import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { waveforms } from "@/data/waveforms";
import { palette } from "@/lib/palette";

export const alt = "Lifesound Production. Sound that moves. Engineering that delivers.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/brand/lifesound-logo.png"), "base64");

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        backgroundColor: palette.charcoal,
        color: palette.offWhite,
        fontSize: 72,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not work in ImageResponse */}
      <img src={`data:image/png;base64,${logo}`} alt="" width={456} height={96} />
      <div style={{ display: "flex", alignItems: "center", height: 160, gap: 5 }}>
        {waveforms.sampleMix.slice(0, 106).map((peak, index) => (
          <div
            key={index}
            style={{ width: 5, height: peak * 1.6, backgroundColor: palette.brand }}
          />
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <div>Sound that moves.</div>
        <div>Engineering that delivers.</div>
      </div>
    </div>,
    size,
  );
}
