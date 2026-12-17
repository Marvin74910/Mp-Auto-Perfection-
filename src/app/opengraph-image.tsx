import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — nettoyage intérieur auto & canapé à domicile`;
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
          padding: 72,
          background: "linear-gradient(135deg, #09090b 0%, #1a1a1e 60%, #b01824 140%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 20,
              background: "#ef2b3a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 900,
            }}
          >
            MP
          </div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>MP Auto Perfection</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 66, fontWeight: 900, lineHeight: 1.05 }}>
            Nettoyage intérieur auto & canapé à domicile
          </div>
          <div style={{ fontSize: 32, color: "#d4d4d8" }}>
            Haute-Savoie · Ain · Savoie — Intérieur Complet 110 € · Mobilier sur devis
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: "#ff5a66" }}>{site.phoneDisplay}</div>
      </div>
    ),
    size,
  );
}
