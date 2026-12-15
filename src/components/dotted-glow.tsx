"use client";

import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  /** Distance between dot centres, in CSS pixels. */
  gap?: number;
  /** Dot radius, in CSS pixels. */
  radius?: number;
  /** Colour of the glow around bright dots. */
  glowColor?: string;
  /** Slowest and fastest pulse, in radians per second. */
  speedMin?: number;
  speedMax?: number;
  /** Overall opacity of the layer. */
  opacity?: number;
};

/**
 * A grid of dots that each pulse at their own pace; the bright ones glow. The
 * dot colour is the element's CSS `color`, so it follows light and dark mode.
 * It pauses off screen and draws one still frame for reduced motion.
 */
export function DottedGlow({
  className,
  gap = 14,
  radius = 1.3,
  glowColor = "rgba(56, 160, 255, 0.9)",
  speedMin = 0.4,
  speedMax = 1.3,
  opacity = 1,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dots: { x: number; y: number; phase: number; speed: number }[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let color = "#888";
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const layout = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      color = getComputedStyle(canvas).color;
      dots = [];
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap)
          dots.push({ x, y, phase: Math.random() * Math.PI * 2, speed: speedMin + Math.random() * (speedMax - speedMin) });
    };

    const paint = (now: number) => {
      const t = (now - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (const d of dots) {
        const a = 0.5 + 0.5 * Math.sin(d.phase + t * d.speed);
        const glow = a > 0.85;
        ctx.globalAlpha = 0.18 + a * 0.6;
        if (glow) {
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = 8;
        } else ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(d.x, d.y, glow ? radius * 1.25 : radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (visible) paint(now);
      raf = requestAnimationFrame(loop);
    };

    layout();
    paint(start);
    const resize = new ResizeObserver(() => {
      layout();
      paint(performance.now());
    });
    resize.observe(canvas);
    const theme = new MutationObserver(() => {
      color = getComputedStyle(canvas).color;
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      theme.disconnect();
      io.disconnect();
    };
  }, [gap, radius, glowColor, speedMin, speedMax]);

  return <canvas ref={ref} aria-hidden className={className} style={{ opacity }} />;
}
