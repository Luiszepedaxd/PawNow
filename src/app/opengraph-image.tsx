import { ImageResponse } from "next/og";
import { OG_COLORS, OG_SIZE, OgPaw } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "PawNow: apadrina un lomito en 10 segundos";
export const size = OG_SIZE;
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
          justifyContent: "center",
          padding: "0 90px",
          background: OG_COLORS.cream,
          color: OG_COLORS.cafe,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <OgPaw size={96} />
          <div style={{ fontSize: 56, fontWeight: 700 }}>{SITE_NAME}</div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.05,
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          Apadrina un&nbsp;<span style={{ color: OG_COLORS.brand }}>lomito</span>&nbsp;en 10 segundos
        </div>
        <div style={{ marginTop: 36, fontSize: 36, color: OG_COLORS.cafeSoft }}>
          Dona con CoDi desde tu celular · Sin comisión
        </div>
      </div>
    ),
    { ...size },
  );
}
