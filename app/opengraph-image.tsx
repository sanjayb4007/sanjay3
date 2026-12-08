import { ImageResponse } from "next/og";
import { CORE_TOKENS, STAGE_TOKENS } from "@/lib/tokens";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { outfit, toFonts } from "@/lib/og-font";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Maeosan — Give your company a memory";

export default async function OgImage() {
  const [regular, medium, logo] = await Promise.all([
    outfit(400),
    outfit(500),
    readFile(join(process.cwd(), "public", "logo.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: CORE_TOKENS.canvas,
          padding: "72px 80px",
          position: "relative",
        }}
      >
        {/* One flat tint shape, bleeding off the right edge. No gradient. */}
        <div
          style={{
            position: "absolute",
            right: -200,
            top: 60,
            width: 620,
            height: 520,
            background: STAGE_TOKENS.listen.tint,
            borderRadius: "220px 90px 280px 130px",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 40,
            fontWeight: 500,
            color: "#1C2A33",
            letterSpacing: "-0.02em",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={56} height={56} alt="" />
          maeosan
        </div>

        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: STAGE_TOKENS.listen.text,
              marginBottom: 28,
            }}
          >
            THE CUSTOMER MEMORY PLATFORM
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 500,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              color: CORE_TOKENS.ink,
              maxWidth: 900,
            }}
          >
            Give your company a memory.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 400,
              lineHeight: 1.45,
              color: CORE_TOKENS.inkSoft,
              marginTop: 32,
              maxWidth: 880,
            }}
          >
            One living story for every customer. Your team never starts over.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: toFonts([
        [400, regular],
        [500, medium],
      ]),
    }
  );
}
