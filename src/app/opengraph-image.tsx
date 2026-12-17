import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — nettoyage intérieur auto & canapé à domicile`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Logo officiel (fond transparent), lu une seule fois au build.
const logoData = await readFile(join(process.cwd(), "public/brand/logo-full.png"), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 72px",
          background: "linear-gradient(135deg, #000000 0%, #0d1117 40%, #222d52 100%)",
          color: "#fdffff",
          borderBottom: "12px solid #d2b68a",
          fontFamily: "sans-serif",
        }}
      >
        <img src={logoSrc} width={451} height={279} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1 }}>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1 }}>
            Nettoyage intérieur auto & canapé à domicile
          </div>
          <div style={{ fontSize: 28, color: "#eee5d9" }}>Haute-Savoie · Ain · Savoie</div>
          <div style={{ fontSize: 28, color: "#d2b68a" }}>Intérieur Complet 110 € · Mobilier sur devis</div>
        </div>
      </div>
    ),
    size,
  );
}
