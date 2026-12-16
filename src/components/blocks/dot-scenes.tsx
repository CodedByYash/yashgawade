"use client";

import { useCallback, useMemo } from "react";
import { DotMatrix, type FrameFn } from "@/components/blocks/dot-matrix";

/* Two pictures drawn in code onto a tiny canvas, then shown as glowing dots.
 * The front-view temple is redrawn from scratch (the reference shows it from a
 * corner), and the gorge has two waterfalls that keep falling. */

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

type C = CanvasRenderingContext2D;
const rect = (c: C, x: number, y: number, w: number, h: number, col: string) => {
  c.fillStyle = col;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};
const poly = (c: C, pts: [number, number][], col: string) => {
  c.fillStyle = col;
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fill();
};

/** A hip roof seen from the front, with upturned corners, in two tones. */
function roof(c: C, cx: number, top: number, topW: number, botW: number, h: number) {
  const tip = 3;
  poly(
    c,
    [
      [cx - topW / 2, top],
      [cx + topW / 2, top],
      [cx + botW / 2 - 4, top + h * 0.55],
      [cx + botW / 2 + tip, top + h - 2],
      [cx + botW / 2, top + h],
      [cx - botW / 2, top + h],
      [cx - botW / 2 - tip, top + h - 2],
      [cx - botW / 2 + 4, top + h * 0.55],
    ],
    "#4d9a7a",
  );
  // lighter ridge band and the dark eave underneath
  rect(c, cx - topW / 2, top, topW, 1, "#8fd3b0");
  for (let i = 1; i < h - 1; i += 2) rect(c, cx - botW / 2 + i * 1.4, top + i, botW - i * 2.8, 1, i % 4 === 1 ? "#43876a" : "#4d9a7a");
  rect(c, cx - botW / 2, top + h, botW, 2, "#7a2a2a");
  for (let x = cx - botW / 2 + 1; x < cx + botW / 2; x += 3) rect(c, x, top + h, 1, 1, "#f2d48a");
}

function pillarsAndWalls(c: C, cx: number, y: number, w: number, h: number, count: number) {
  rect(c, cx - w / 2, y, w, h, "#efe6d8");
  const gap = w / (count - 1);
  for (let i = 0; i < count - 1; i++) {
    const x = cx - w / 2 + i * gap;
    // purple panel with a pale window
    rect(c, x + 2, y + 1, gap - 3, h - 2, "#5b4a9a");
    rect(c, x + 3, y + 2, gap - 5, Math.max(1, h - 5), "#f3ecdf");
  }
  for (let i = 0; i < count; i++) rect(c, cx - w / 2 + i * gap - 0.5, y - 1, 2, h + 2, "#c43a2a");
}

function railing(c: C, cx: number, y: number, w: number) {
  rect(c, cx - w / 2, y, w, 1, "#c43a2a");
  for (let x = cx - w / 2 + 1; x < cx + w / 2; x += 2) rect(c, x, y + 1, 1, 2, "#c43a2a");
  rect(c, cx - w / 2, y + 3, w, 1, "#c43a2a");
}

function lantern(c: C, x: number, y: number, glow: number) {
  rect(c, x - 2, y, 5, 1, "#3a3d52");
  rect(c, x - 1, y + 1, 3, 3, glow > 0.5 ? "#ffd27a" : "#e8b45a");
  rect(c, x - 2, y + 4, 5, 1, "#3a3d52");
  rect(c, x, y + 5, 1, 4, "#4a4e66");
  rect(c, x - 1, y + 9, 3, 1, "#4a4e66");
}

const TEMPLE = { cols: 64, rows: 64 };

/** A front-view two-storey pagoda hall on a stone terrace, with lanterns and drifting petals. */
export function TempleDots() {
  const canvas = useMemo(() => {
    if (typeof document === "undefined") return null;
    const cv = document.createElement("canvas");
    cv.width = TEMPLE.cols;
    cv.height = TEMPLE.rows;
    return cv;
  }, []);

  const frame: FrameFn = useCallback(
    (t, out) => {
      if (!canvas) return;
      const c = canvas.getContext("2d", { willReadFrequently: true })!;
      c.clearRect(0, 0, 64, 64);
      const cx = 32;
      // finial
      rect(c, cx, 1, 1, 5, "#f2c14e");
      for (let i = 0; i < 4; i++) rect(c, cx - 1, 2 + i * 1.5, 3, 1, "#f2c14e");
      // upper roof and storey
      roof(c, cx, 6, 10, 38, 10);
      pillarsAndWalls(c, cx, 17, 28, 9, 5);
      railing(c, cx, 26, 32);
      // lower roof and storey
      roof(c, cx, 30, 30, 58, 10);
      pillarsAndWalls(c, cx, 41, 46, 10, 7);
      // dark doorway in the middle bay
      rect(c, cx - 3, 43, 7, 8, "#2a1f2e");
      rect(c, cx - 2, 44, 5, 7, "#3b2a3f");
      railing(c, cx, 51, 52);
      // stone terrace and steps
      rect(c, 8, 55, 48, 5, "#7c82a0");
      for (let x = 8; x < 56; x += 6) rect(c, x, 55, 1, 5, "#656b88");
      rect(c, 8, 55, 48, 1, "#a4a9c4");
      poly(c, [[24, 60], [40, 60], [44, 63], [20, 63]], "#c9b79a");
      rect(c, 22, 61, 20, 1, "#a8967a");
      // lanterns flicker out of step
      lantern(c, 8, 41, Math.sin(t * 5) + 0.2);
      lantern(c, 56, 41, Math.sin(t * 5 + 2) + 0.2);
      // string of eave lamps
      for (let x = 14; x < 52; x += 4) if (Math.sin(t * 3 + x) > -0.3) rect(c, x, 40, 1, 1, "#ffd27a");
      const img = c.getImageData(0, 0, 64, 64).data;
      for (let i = 0; i < img.length; i += 4) {
        const on = img[i + 3] > 110;
        out[i] = img[i];
        out[i + 1] = img[i + 1];
        out[i + 2] = img[i + 2];
        out[i + 3] = on ? 255 : 0;
      }
      // petals fall past the front
      for (let p = 0; p < 16; p++) {
        const x = Math.floor((hash(p) * 70 + Math.sin(t * 0.8 + p) * 3 + t * 1.5) % 64);
        const y = Math.floor((hash(p + 40) * 64 + t * (4 + hash(p + 8) * 4)) % 64);
        const o = (y * 64 + x) * 4;
        out[o] = 255;
        out[o + 1] = 160 + hash(p + 3) * 50;
        out[o + 2] = 190;
        out[o + 3] = 230;
      }
    },
    [canvas],
  );

  return (
    <div className="mx-auto w-full max-w-sm">
      <DotMatrix cols={TEMPLE.cols} rows={TEMPLE.rows} frame={frame} reveal={3} glow={0.8} dot={0.4} label="A front-view pagoda hall made of glowing dots" />
    </div>
  );
}

const G = { cols: 56, rows: 96 };

function blob(c: C, x: number, y: number, r: number, col: string) {
  c.fillStyle = col;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

function sakura(c: C, x: number, y: number, r: number, seed: number) {
  const cols = ["#f4a9c4", "#f7bfd2", "#e98ab0", "#fbd5e2"];
  for (let i = 0; i < r * 5; i++) {
    const a = hash(seed + i) * Math.PI * 2;
    const d = Math.sqrt(hash(seed + i + 50)) * r;
    blob(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, 1.4 + hash(seed + i + 90) * 1.2, cols[i % 4]);
  }
}

function pagoda(c: C, x: number, y: number, w: number) {
  rect(c, x + 2, y + 5, w - 4, 6, "#d6483a");
  rect(c, x + 4, y + 6, w - 8, 3, "#f3ecdf");
  poly(c, [[x, y + 5], [x + w, y + 5], [x + w - 3, y + 1], [x + 3, y + 1]], "#4a5468");
  rect(c, x - 1, y + 5, w + 2, 1, "#d6483a");
}

/** A gorge with two waterfalls, red pavilions and blossom, in colour dots. */
export function WaterfallDots() {
  const canvas = useMemo(() => {
    if (typeof document === "undefined") return null;
    const cv = document.createElement("canvas");
    cv.width = G.cols;
    cv.height = G.rows;
    return cv;
  }, []);

  // The still picture is painted once and copied on each frame; only water moves.
  const still = useMemo(() => {
    if (typeof document === "undefined") return null;
    const cv = document.createElement("canvas");
    cv.width = G.cols;
    cv.height = G.rows;
    const c = cv.getContext("2d")!;
    c.fillStyle = "#858a9e";
    c.fillRect(0, 0, G.cols, G.rows);
    const sky = c.createLinearGradient(0, 0, 0, 30);
    sky.addColorStop(0, "#5fb5ee");
    sky.addColorStop(1, "#cfeadf");
    c.fillStyle = sky;
    c.fillRect(0, 0, G.cols, 30);
    // forested ridge
    for (let x = 0; x < G.cols; x += 2) blob(c, x, 14 + hash(x) * 5, 5 + hash(x + 3) * 3, hash(x) > 0.5 ? "#3f9a52" : "#2f7f45");
    for (let x = 4; x < G.cols; x += 9) poly(c, [[x, 6], [x - 3, 16], [x + 3, 16]], "#236b3c");
    // rock faces
    rect(c, 0, 24, 14, 40, "#9a9aa6");
    poly(c, [[16, 22], [32, 20], [34, 60], [14, 60]], "#8c8d99");
    poly(c, [[38, 24], [56, 24], [56, 56], [38, 56]], "#8f909c");
    for (let i = 0; i < 90; i++) {
      const x = hash(i) * 56;
      const y = 24 + hash(i + 70) * 36;
      rect(c, x, y, 2 + hash(i + 5) * 3, 1, hash(i) > 0.5 ? "#7d7e8b" : "#aeaebb");
    }
    for (let i = 0; i < 34; i++) blob(c, hash(i + 200) * 56, 26 + hash(i + 230) * 34, 1.5, "#4aa85c");
    // upper pavilion and the red bridge
    pagoda(c, 30, 18, 14);
    rect(c, 22, 60, 16, 2, "#d6483a");
    rect(c, 22, 62, 2, 4, "#a8362b");
    rect(c, 36, 62, 2, 4, "#a8362b");
    // the two big halls
    pagoda(c, 3, 40, 22);
    rect(c, 4, 52, 20, 7, "#d6483a");
    rect(c, 6, 53, 3, 5, "#f3ecdf");
    rect(c, 11, 53, 3, 5, "#f3ecdf");
    rect(c, 16, 53, 3, 5, "#f3ecdf");
    pagoda(c, 36, 56, 20);
    rect(c, 37, 68, 18, 7, "#d6483a");
    rect(c, 39, 69, 3, 5, "#f3ecdf");
    rect(c, 45, 69, 3, 5, "#f3ecdf");
    rect(c, 51, 69, 3, 5, "#f3ecdf");
    // lower cliffs and river pool
    rect(c, 0, 66, 20, 26, "#8d8e9b");
    rect(c, 34, 76, 22, 16, "#8a8b97");
    for (let i = 0; i < 40; i++) blob(c, hash(i + 300) * 56, 68 + hash(i + 340) * 24, 1.4, "#4aa85c");
    const river = c.createLinearGradient(0, 88, 0, 96);
    river.addColorStop(0, "#37c2c0");
    river.addColorStop(1, "#1f8f9a");
    c.fillStyle = river;
    c.fillRect(0, 88, G.cols, 8);
    // blossom
    sakura(c, 6, 10, 9, 1);
    sakura(c, 4, 70, 11, 40);
    sakura(c, 48, 80, 10, 80);
    sakura(c, 36, 54, 7, 120);
    sakura(c, 50, 38, 5, 160);
    // foreground rocks
    blob(c, 8, 94, 6, "#8d8e9b");
    blob(c, 50, 94, 6, "#7a7b88");
    return cv;
  }, []);

  const frame: FrameFn = useCallback(
    (t, out) => {
      if (!canvas || !still) return;
      const c = canvas.getContext("2d", { willReadFrequently: true })!;
      c.clearRect(0, 0, G.cols, G.rows);
      c.drawImage(still, 0, 0);
      // water falls down in streaks; brightness bands slide with time
      const fall = (x0: number, x1: number, y0: number, y1: number) => {
        for (let y = y0; y < y1; y++) {
          for (let x = x0; x < x1; x++) {
            const edge = Math.min(x - x0, x1 - 1 - x);
            const streak = hash(x * 7.3) * 6;
            const v = Math.sin((y * 0.9 - t * (10 + hash(x) * 5) + streak) * 1.3) * 0.5 + 0.5;
            const l = 190 + v * 65 - (edge === 0 ? 40 : 0);
            c.fillStyle = `rgb(${l * 0.86 | 0},${l * 0.94 | 0},${l | 0})`;
            c.fillRect(x, y, 1, 1);
          }
        }
      };
      fall(33, 38, 24, 58);
      fall(22, 32, 64, 89);
      // mist at the foot of each fall
      for (let i = 0; i < 12; i++) {
        const a = Math.sin(t * 1.6 + i) * 0.5 + 0.5;
        c.globalAlpha = 0.35 + a * 0.4;
        blob(c, 27 + Math.sin(i * 2.1 + t) * 6, 88 - a * 3, 2.2, "#ffffff");
        blob(c, 35.5 + Math.sin(i * 1.7 + t) * 3, 59 - a * 2, 1.6, "#ffffff");
      }
      c.globalAlpha = 1;
      // ripples on the river
      for (let i = 0; i < 8; i++) {
        const x = (hash(i) * 56 + t * 3) % 56;
        c.fillStyle = "#9ff0e8";
        c.fillRect(x, 90 + (i % 5), 3, 1);
      }
      const img = c.getImageData(0, 0, G.cols, G.rows).data;
      for (let i = 0; i < img.length; i += 4) {
        out[i] = img[i];
        out[i + 1] = img[i + 1];
        out[i + 2] = img[i + 2];
        out[i + 3] = img[i + 3] > 110 ? 255 : 0;
      }
      for (let p = 0; p < 18; p++) {
        const x = Math.floor((hash(p) * 60 + Math.sin(t * 0.7 + p) * 3 + t * 1.2) % G.cols);
        const y = Math.floor((hash(p + 40) * G.rows + t * (3 + hash(p + 8) * 4)) % G.rows);
        const o = (y * G.cols + x) * 4;
        out[o] = 255;
        out[o + 1] = 175;
        out[o + 2] = 205;
        out[o + 3] = 235;
      }
    },
    [canvas, still],
  );

  return (
    <div className="mx-auto w-full max-w-[19rem]">
      <DotMatrix cols={G.cols} rows={G.rows} frame={frame} reveal={4.5} glow={0.7} dot={0.4} label="A gorge with two waterfalls, red pavilions and cherry blossom in glowing dots" />
    </div>
  );
}
