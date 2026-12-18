import { ImageResponse } from "next/og";

// The YG pixel logo: 1 = lit square (same grid as components/pixel-grid.tsx).
const ROWS = ["1111111111", "1111111111", "1010100011", "1010101111", "1000101001", "1101101011", "1101100011", "1111111111", "1111111111"];

/** Square icon: the pixel logo, white on near-black. */
export function logoImage(size: number) {
  const pad = Math.round(size * 0.12);
  const cell = (size - pad * 2) / 10;
  const gap = Math.max(1, Math.round(cell * 0.18));
  const h = ROWS.length * cell;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#09090b", borderRadius: size * 0.18 }}>
        <div style={{ display: "flex", flexDirection: "column", width: size - pad * 2, height: h }}>
          {ROWS.map((row, y) => (
            <div key={y} style={{ display: "flex", height: cell }}>
              {[...row].map((c, x) => (
                <div key={x} style={{ width: cell, height: cell, padding: gap / 2, display: "flex" }}>
                  <div style={{ flex: 1, background: c === "1" ? "#fafafa" : "transparent" }} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
