"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BETTAS } from "@/components/blocks/betta-frames";
import { DotMatrix, type FrameFn } from "@/components/blocks/dot-matrix";

const COLS = 80;
const ROWS = 60;
type Name = keyof typeof BETTAS;
const NAMES: Name[] = ["blue", "yellow", "red"];
const SWATCH: Record<Name, string> = { blue: "#2f8cff", yellow: "#ffc211", red: "#ff4a4a" };

const hex = (s: string) => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];

/** Turns the stored run-length string back into 80x60 brightness levels. */
function decode(s: string) {
  const out = new Uint8Array(COLS * ROWS);
  let i = 0;
  for (const ch of s) {
    if (ch >= "g") i += ch.charCodeAt(0) - 102;
    else out[i++] = parseInt(ch, 16);
  }
  return out;
}

const hash = (n: number) => {
  const s = Math.sin(n * 91.7 + 17.3) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * A halfmoon betta drawn in glowing dots, sampled from real footage: the video
 * frames were reduced to 80x60 brightness maps and given each fish's own colour
 * ramp. The fins ripple by blending between frames; the fish drifts, and
 * dissolves into the next colour every few seconds or when you pick a swatch.
 */
export function BettaTank() {
  const [name, setName] = useState<Name>("blue");
  const fish = useMemo(
    () =>
      Object.fromEntries(
        NAMES.map((n) => [n, { ramp: BETTAS[n].ramp.map(hex), frames: BETTAS[n].frames.map(decode) }]),
      ) as Record<Name, { ramp: number[][]; frames: Uint8Array[] }>,
    [],
  );
  const state = useRef({ from: "blue" as Name, to: "blue" as Name, at: 0 });

  const choose = useCallback((n: Name) => {
    setName(n);
    state.current = { from: state.current.to, to: n, at: performance.now() };
  }, []);

  useEffect(() => {
    const id = setInterval(() => choose(NAMES[(NAMES.indexOf(state.current.to) + 1) % NAMES.length]), 9000);
    return () => clearInterval(id);
  }, [choose]);

  const frame: FrameFn = useCallback(
    (t, out) => {
      const st = state.current;
      const p = Math.min(1, (performance.now() - st.at) / 1400);
      const n = fish.blue.frames.length;
      // play the clip forwards then backwards so it loops without a jump
      const pos = (t * 2.4) % (2 * (n - 1));
      const f = pos < n - 1 ? pos : 2 * (n - 1) - pos;
      const i0 = Math.floor(f);
      const i1 = Math.min(n - 1, i0 + 1);
      const mix = f - i0;
      out.fill(0);
      for (let c = 0; c < COLS * ROWS; c++) {
        const which: Name = p >= 1 || hash(c) < p ? st.to : st.from;
        const fs = fish[which];
        const lv = fs.frames[i0][c] * (1 - mix) + fs.frames[i1][c] * mix;
        if (lv < 0.6) continue;
        const lo = Math.floor(lv);
        const hi = Math.min(15, lo + 1);
        const k = lv - lo;
        const a = fs.ramp[lo];
        const b = fs.ramp[hi];
        const o = c * 4;
        out[o] = a[0] + (b[0] - a[0]) * k;
        out[o + 1] = a[1] + (b[1] - a[1]) * k;
        out[o + 2] = a[2] + (b[2] - a[2]) * k;
        out[o + 3] = Math.min(255, 70 + lv * 13);
      }
      // a few specks of plankton rising through the water
      const col = fish[st.to].ramp[10];
      for (let s = 0; s < 14; s++) {
        const x = Math.floor(hash(s) * COLS);
        const y = ROWS - 1 - Math.floor(((t * (1.2 + hash(s + 9)) + hash(s + 3) * ROWS) % ROWS));
        const o = (y * COLS + x) * 4;
        if (out[o + 3] === 0) {
          out[o] = col[0];
          out[o + 1] = col[1];
          out[o + 2] = col[2];
          out[o + 3] = 90;
        }
      }
    },
    [fish],
  );

  const drift = useCallback((t: number): [number, number] => [Math.sin(t * 0.5) * 2.2, Math.sin(t * 0.8) * 1.2], []);

  return (
    <div className="mx-auto w-full max-w-xl">
      <DotMatrix cols={COLS} rows={ROWS} frame={frame} drift={drift} reveal={2.4} glow={0.9} dot={0.4} label={`Glowing ${name} betta fish in dots`} />
      <div className="mt-3 flex items-center justify-center gap-2" role="radiogroup" aria-label="Fish colour">
        {NAMES.map((n) => (
          <button
            key={n}
            role="radio"
            aria-checked={name === n}
            aria-label={`${n} betta`}
            onClick={() => choose(n)}
            className={`size-5 rounded-full border transition-transform ${name === n ? "scale-125 border-foreground" : "border-transparent opacity-70 hover:opacity-100"}`}
            style={{ background: SWATCH[n], boxShadow: name === n ? `0 0 12px ${SWATCH[n]}` : "none" }}
          />
        ))}
      </div>
    </div>
  );
}
