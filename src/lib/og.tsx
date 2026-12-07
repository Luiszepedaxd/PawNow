import type { ReactElement } from "react";

/**
 * Piezas visuales compartidas por las imágenes Open Graph (WhatsApp, etc.).
 * Se dibujan con divs porque ImageResponse (satori) no soporta todo el CSS ni emojis.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;

export const OG_COLORS = {
  cream: "#FFF3E1",
  brand: "#C2410C",
  coral: "#FF8A68",
  cafe: "#3B2418",
  cafeSoft: "#6B4A3A",
  track: "#FBE4C5",
} as const;

export function OgPaw({ size }: { size: number }): ReactElement {
  const pad = (w: number, h: number, left: number, top: number) => (
    <div
      style={{
        position: "absolute",
        width: size * w,
        height: size * h,
        left: size * left,
        top: size * top,
        borderRadius: "50%",
        background: "#FFFFFF",
      }}
    />
  );
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: size,
        height: size,
        borderRadius: size * 0.26,
        background: OG_COLORS.brand,
      }}
    >
      {pad(0.4, 0.34, 0.3, 0.5)}
      {pad(0.16, 0.22, 0.12, 0.3)}
      {pad(0.16, 0.24, 0.28, 0.14)}
      {pad(0.16, 0.24, 0.56, 0.14)}
      {pad(0.16, 0.22, 0.72, 0.3)}
    </div>
  );
}
