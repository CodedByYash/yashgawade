"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Fills `rgba` (cols * rows * 4 bytes) with the picture for time `t`, in seconds. */
export type FrameFn = (t: number, rgba: Uint8ClampedArray) => void;

type Props = {
  cols: number;
  rows: number;
  frame: FrameFn;
  /** Seconds the top-to-bottom ignition takes; 0 shows the picture at once. */
  reveal?: number;
  /** Dot radius as a share of the cell. */
  dot?: number;
  /** Glow strength, 0 to 1. */
  glow?: number;
  /** Optional drift applied to the whole picture, in cells. */
  drift?: (t: number) => [number, number];
  label: string;
  className?: string;
};

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * A canvas dot matrix. A frame function paints a low-resolution picture and
 * this draws it as round glowing dots. With `reveal` the dots ignite from the
 * top down: a warm flash sweeps the rows, and each dot settles from gold to
 * its real colour. Click or press Enter to play the reveal again.
 */
export function DotMatrix({ cols, rows, frame, reveal = 0, dot = 0.38, glow = 0.7, drift, label, className }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const restart = useRef<() => void>(() => {});
  const reduce = !!useReducedMotion();

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d")!;
    const layer = document.createElement("canvas");
    const lctx = layer.getContext("2d")!;
    const buf = new Uint8ClampedArray(cols * rows * 4);
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = false;
    let started = -1;
    const t0 = performance.now();

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = Math.round((w * rows) / cols);
      el.style.height = `${h}px`;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      layer.width = el.width;
      layer.height = el.height;
    };

    const paint = (now: number) => {
      const t = (now - t0) / 1000;
      const rt = started < 0 ? 0 : (now - started) / 1000;
      frame(t, buf);
      const cw = el.width / cols;
      const ch = el.height / rows;
      const base = Math.min(cw, ch) * dot;
      const [dx, dy] = drift ? drift(t) : [0, 0];
      lctx.clearRect(0, 0, layer.width, layer.height);
      lctx.save();
      lctx.translate(dx * cw, dy * ch);
      const front = reveal ? (rt / reveal) * (rows + 6) - 3 : rows + 6;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const a = buf[i + 3];
          if (a < 8) continue;
          // how far the wave has got past this row, with a little per-dot jitter
          const k = front - y - hash(y * cols + x) * 2.2;
          if (k <= 0) continue;
          const flash = Math.max(0, 1 - k / 5);
          const s = base * (0.55 + 0.45 * Math.min(1, k)) * (1 + flash * 0.5);
          let r = buf[i];
          let g = buf[i + 1];
          let b = buf[i + 2];
          if (flash > 0) {
            r += (255 - r) * flash;
            g += (214 - g) * flash;
            b += (130 - b) * flash;
          }
          lctx.globalAlpha = (a / 255) * Math.min(1, k * 1.5);
          lctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
          lctx.beginPath();
          lctx.arc((x + 0.5) * cw, (y + 0.5) * ch, s, 0, Math.PI * 2);
          lctx.fill();
        }
      }
      lctx.restore();
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.drawImage(layer, 0, 0);
      if (glow > 0) {
        ctx.globalCompositeOperation = "lighter";
        ctx.filter = `blur(${Math.max(2, cw * 0.9)}px)`;
        ctx.globalAlpha = glow;
        ctx.drawImage(layer, 0, 0);
        ctx.filter = "none";
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      // the bright line that leads the reveal
      if (reveal && front > -2 && front < rows + 2) {
        const yy = (front + dy) * ch;
        const grad = ctx.createLinearGradient(0, yy - ch * 2, 0, yy + ch);
        grad.addColorStop(0, "rgba(255,214,130,0)");
        grad.addColorStop(0.7, "rgba(255,214,130,0.35)");
        grad.addColorStop(1, "rgba(255,214,130,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, yy - ch * 2, el.width, ch * 3);
      }
    };

    const loop = (now: number) => {
      if (visible) paint(now);
      raf = requestAnimationFrame(loop);
    };

    size();
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (entry.isIntersecting && started < 0) started = performance.now();
    });
    io.observe(el);
    const ro = new ResizeObserver(() => {
      size();
      paint(performance.now());
    });
    ro.observe(el);
    restart.current = () => {
      started = performance.now();
    };
    if (reduce) {
      started = performance.now() - 1e6;
      paint(t0 + 2000);
    } else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [cols, rows, frame, reveal, dot, glow, drift, reduce]);

  return (
    <button
      type="button"
      onClick={() => restart.current()}
      aria-label={`${label}. Activate to replay the reveal.`}
      className={`block w-full cursor-pointer bg-[#06060c] ${className ?? ""}`}
    >
      <canvas ref={canvas} aria-hidden className="block w-full" />
    </button>
  );
}
