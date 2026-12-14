"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { profile } from "@/data/profile";
import { SPRITE_PALETTE, SPRITE_ROWS } from "@/components/blocks/yash-sprite";

/* A small pixel-art version of Yash that goes through his day. It starts with
 * a short intro (laptop, coffee, code, a tick), then settles into whatever he
 * is doing right now in his own time zone. Everything is drawn on a 50x50
 * grid with rectangles, so it stays crisp at any size. */

const N = 80;
const SCALE = 5;

type Scene = "laptop" | "coffee" | "code" | "done" | "sleep" | "morning" | "meal" | "music" | "nap" | "windDown";
type Slot = { from: number; label: string; scene: Scene };

const ROUTINE: Slot[] = [
  { from: 0, label: "Sleeping", scene: "sleep" },
  { from: 6, label: "Morning", scene: "morning" },
  { from: 9, label: "Working", scene: "laptop" },
  { from: 13, label: "Lunch", scene: "meal" },
  { from: 14, label: "Free time", scene: "music" },
  { from: 15, label: "Napping", scene: "nap" },
  { from: 17, label: "Working", scene: "code" },
  { from: 21, label: "Dinner", scene: "meal" },
  { from: 22, label: "Winding down", scene: "windDown" },
  { from: 23, label: "Sleeping", scene: "sleep" },
];

function nowInZone() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: profile.timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
  const slot = [...ROUTINE].reverse().find((s) => hour >= s.from) ?? ROUTINE[0];
  return { slot, clock: `${String(hour).padStart(2, "0")}:${minute}` };
}

const C = {
  skin: "#fcd9b0",
  skinShade: "#e8b48a",
  lash: "#0b0b18",
  iris: "#8a3a2a",
  irisLight: "#d9715a",
  white: "#ffffff",
  desk: "#8b5a3a",
  deskDark: "#6b4228",
  laptop: "#c3c9d6",
  laptopDark: "#8d94a4",
  mug: "#f4f4f4",
  coffee: "#6b3b1f",
  blanket: "#c0392b",
  blanketLight: "#e05545",
  sun: "#ffc83d",
  moon: "#f6efc2",
  plate: "#f4f4f4",
  food: "#e8833a",
  leaf: "#5cb85c",
  note: "#ff6b9d",
  green: "#35e08a",
  page: "#f4ead2",
  pageDark: "#c4b48a",
  ink: "#9a8a66",
};

type Ctx = CanvasRenderingContext2D;
const r = (c: Ctx, x: number, y: number, w: number, h: number, color: string) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};

/** The pixelated portrait, painted once and reused for every frame. */
let spriteCache: HTMLCanvasElement | null = null;
function sprite() {
  if (spriteCache) return spriteCache;
  const cv = document.createElement("canvas");
  cv.width = cv.height = N;
  const c = cv.getContext("2d")!;
  SPRITE_ROWS.forEach((row, y) => {
    for (let x = 0; x < N; x++) {
      c.fillStyle = SPRITE_PALETTE[parseInt(row[x], 36)];
      c.fillRect(x, y, 1, 1);
    }
  });
  spriteCache = cv;
  return cv;
}

/** Eyes are tiny at this size, so they are redrawn by hand: brown iris, a bright highlight, dark lashes. */
const EYES: [number, number][] = [
  [30, 46],
  [46, 43],
];
function eyes(c: Ctx, mode: "open" | "closed" | "half") {
  for (const [x, y] of EYES) {
    if (mode === "closed") {
      r(c, x, y, 6, 4, C.skin);
      r(c, x, y + 2, 6, 1, C.lash);
      r(c, x + 1, y + 3, 4, 1, C.skinShade);
      continue;
    }
    r(c, x, y, 6, 1, C.lash);
    r(c, x + 1, y + 1, 4, 2, C.iris);
    r(c, x + 1, y + 1, 1, 1, C.white);
    r(c, x + 3, y + 2, 2, 1, C.irisLight);
    r(c, x, y + 3, 6, 1, C.skinShade);
    if (mode === "half") {
      r(c, x, y + 1, 6, 2, C.skin);
      r(c, x, y + 1, 6, 1, C.lash);
    }
  }
}

function zs(c: Ctx, t: number, x: number, y: number) {
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.5 + i / 3) % 1;
    const s = 3 + i * 2;
    const zx = x + p * 8 + i * 3;
    const zy = y - p * 22;
    c.globalAlpha = 1 - p;
    r(c, zx, zy, s, 1, "#e6ecff");
    r(c, zx + s - 1, zy + 1, 1, 1, "#e6ecff");
    r(c, zx + 1, zy + 2, 1, 1, "#e6ecff");
    r(c, zx, zy + 3, s, 1, "#e6ecff");
  }
  c.globalAlpha = 1;
}

function notes(c: Ctx, t: number) {
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.45 + i / 3) % 1;
    const x = 6 + Math.sin((p + i) * 6) * 3 + i * 5;
    const y = 52 - p * 40;
    c.globalAlpha = 1 - p;
    r(c, x, y, 3, 3, C.note);
    r(c, x + 2, y - 6, 1, 6, C.note);
    r(c, x + 2, y - 6, 3, 1, C.note);
  }
  c.globalAlpha = 1;
}

function steam(c: Ctx, t: number, x: number, y: number) {
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.8 + i * 0.35) % 1;
    c.globalAlpha = (1 - p) * 0.9;
    r(c, x + i * 3 + Math.sin(p * 6 + i) * 1.5, y - p * 12, 1, 4, "#fff");
  }
  c.globalAlpha = 1;
}

function moon(c: Ctx) {
  r(c, 7, 7, 9, 9, C.moon);
  r(c, 3, 3, 9, 9, "#0d1230");
  r(c, 9, 4, 5, 5, "#0d1230");
  [[20, 6], [4, 22], [24, 20], [12, 26]].forEach(([x, y]) => r(c, x, y, 1, 1, "#fff"));
}

function codeBubble(c: Ctx, t: number) {
  r(c, 2, 2, 25, 17, "#12162e");
  r(c, 2, 2, 25, 2, C.green);
  const rows: [number, number, string][] = [
    [1, 7, "#ff6b9d"],
    [4, 12, "#7ad7ff"],
    [2, 14, "#ffc83d"],
    [1, 6, "#35e08a"],
  ];
  const lines = Math.min(rows.length, Math.floor(t * 1.4) % (rows.length + 2));
  for (let i = 0; i < lines; i++) r(c, 4 + rows[i][0], 6 + i * 3, rows[i][1], 1, rows[i][2]);
  if (Math.floor(t * 3) % 2 === 0) {
    const last = lines ? rows[lines - 1] : null;
    r(c, 4 + (last ? last[0] + last[1] + 1 : 1), 6 + lines * 3, 1, 2, "#fff");
  }
}

function tickMark(c: Ctx, t: number) {
  const k = Math.min(1, t * 1.6);
  const pts: [number, number][] = [[6, 14], [8, 16], [10, 18], [12, 16], [14, 14], [16, 12], [18, 10], [20, 8]];
  pts.slice(0, Math.ceil(pts.length * k)).forEach(([x, y]) => r(c, x, y, 3, 3, C.green));
}

function deskBase(c: Ctx) {
  r(c, 0, 76, N, 4, C.desk);
  r(c, 0, 76, N, 1, C.deskDark);
}

function laptopBack(c: Ctx, on: boolean) {
  r(c, 20, 64, 40, 13, C.laptop);
  r(c, 20, 64, 40, 1, C.laptopDark);
  r(c, 37, 68, 6, 5, on ? C.green : C.laptopDark);
  r(c, 17, 76, 46, 2, C.laptopDark);
}

function hand(c: Ctx, x: number, y: number) {
  r(c, x, y, 5, 3, C.skin);
  r(c, x, y + 3, 5, 1, C.skinShade);
}

function bowl(c: Ctx) {
  r(c, 24, 72, 32, 5, C.plate);
  r(c, 22, 70, 36, 3, C.plate);
  r(c, 27, 68, 26, 3, C.food);
  r(c, 32, 66, 7, 3, C.leaf);
  r(c, 42, 67, 5, 2, "#f5d36a");
}

function draw(c: Ctx, scene: Scene, t: number, blink: boolean) {
  c.clearRect(0, 0, N, N);
  const night = scene === "sleep" || scene === "windDown";
  const tick = Math.floor(t * 4) % 2;
  const dy = scene === "music" ? tick : scene === "sleep" || scene === "nap" ? Math.floor(t * 0.9) % 2 : 0;

  c.drawImage(sprite(), 0, dy);
  const eyeMode = scene === "sleep" || scene === "nap" ? "closed" : scene === "windDown" ? "half" : blink || (scene === "morning" && tick) ? "closed" : "open";
  c.save();
  c.translate(0, dy);
  eyes(c, eyeMode);
  c.restore();

  if (night) {
    c.globalAlpha = scene === "sleep" ? 0.5 : 0.32;
    r(c, 0, 0, N, N, "#060a2a");
    c.globalAlpha = 1;
  }

  switch (scene) {
    case "laptop":
    case "code":
    case "done":
      deskBase(c);
      laptopBack(c, scene === "done" || tick === 0);
      hand(c, 14, 70 + tick);
      hand(c, 61, 70 + (1 - tick));
      if (scene === "code") codeBubble(c, t);
      if (scene === "done") tickMark(c, t);
      break;
    case "coffee": {
      deskBase(c);
      const sip = Math.floor(t * 0.7) % 2;
      const my = sip ? 52 : 66;
      r(c, 56, my, 10, 11, C.mug);
      r(c, 57, my + 1, 8, 3, C.coffee);
      r(c, 66, my + 3, 3, 5, C.mug);
      hand(c, 52, my + 5);
      steam(c, t, 58, my - 1);
      break;
    }
    case "meal": {
      deskBase(c);
      bowl(c);
      const up = Math.floor(t * 1.2) % 2;
      const sy = up ? 54 : 64;
      r(c, 47, sy, 1, 10, "#cfd3dc");
      r(c, 45, sy - 2, 5, 3, up ? C.food : "#cfd3dc");
      hand(c, 44, sy + 8);
      break;
    }
    case "music":
      deskBase(c);
      r(c, 10, 62, 9, 15, "#1b1f3a");
      r(c, 11, 63, 7, 12, tick ? "#7ad7ff" : "#35e08a");
      hand(c, 6, 72);
      notes(c, t);
      break;
    case "morning": {
      deskBase(c);
      r(c, 7, 6, 11, 11, C.sun);
      for (const [x, y] of [[12, 1], [12, 19], [2, 11], [22, 11]]) r(c, x, y, 2, 3, C.sun);
      r(c, 30, 66, 10, 11, C.mug);
      r(c, 31, 67, 8, 3, C.coffee);
      r(c, 40, 69, 3, 5, C.mug);
      steam(c, t, 32, 65);
      if (tick) r(c, 37, 57, 6, 3, "#5a1f1f");
      break;
    }
    case "windDown":
      deskBase(c);
      moon(c);
      r(c, 18, 66, 44, 11, C.page);
      r(c, 39, 66, 2, 11, C.pageDark);
      for (const x of [21, 44]) for (const y of [69, 72, 75]) r(c, x, y, 15, 1, C.ink);
      hand(c, 12, 72);
      hand(c, 63, 72);
      break;
    case "sleep":
    case "nap":
      if (scene === "sleep") moon(c);
      r(c, 0, 66 + dy, N, 14, C.blanket);
      r(c, 0, 66 + dy, N, 2, C.blanketLight);
      r(c, 0, 76 + dy, N, 4, "#9a2c20");
      zs(c, t, 60, 44);
      break;
  }
}

const INTRO: { scene: Scene; ms: number }[] = [
  { scene: "laptop", ms: 2200 },
  { scene: "coffee", ms: 2800 },
  { scene: "code", ms: 3200 },
  { scene: "done", ms: 1600 },
];

/** A pixel-art Yash who types, sips coffee, codes and then follows his day in IST. */
export function CharacterStory({ size = 100 }: { size?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const restart = useRef<() => void>(() => {});
  const [status, setStatus] = useState<{ label: string; clock: string } | null>(null);
  const reduce = !!useReducedMotion();

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d")!;
    el.width = el.height = N * SCALE;
    ctx.imageSmoothingEnabled = false;
    const off = document.createElement("canvas");
    off.width = off.height = N;
    const octx = off.getContext("2d")!;

    let started = performance.now();
    let introDone = reduce;
    let raf = 0;
    let last = 0;

    const live = () => {
      const { slot, clock } = nowInZone();
      setStatus((s) => (s && s.label === slot.label && s.clock === clock ? s : { label: slot.label, clock }));
      return slot.scene;
    };

    const frame = (now: number) => {
      // roughly 8 frames a second keeps the pixel look
      if (now - last > 120 || reduce) {
        last = now;
        const t = (now - started) / 1000;
        let scene: Scene;
        let st = t;
        if (!introDone) {
          let acc = 0;
          let found: Scene | null = null;
          for (const s of INTRO) {
            if (t * 1000 < acc + s.ms) {
              found = s.scene;
              st = (t * 1000 - acc) / 1000;
              break;
            }
            acc += s.ms;
          }
          if (!found) introDone = true;
          scene = found ?? live();
          if (found) setStatus(null);
        } else scene = live();
        draw(octx, scene, st, Math.floor(now / 1000) % 4 === 3 && now % 1000 < 160);
        ctx.clearRect(0, 0, el.width, el.height);
        ctx.drawImage(off, 0, 0, el.width, el.height);
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    restart.current = () => {
      started = performance.now();
      introDone = reduce;
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const replay = useCallback(() => restart.current(), []);
  const label = status ? `Right now in ${profile.location ?? "Pune"}: ${status.label}, ${status.clock} ${profile.timeZoneLabel}` : "Yash, a pixel character";

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={replay}
        aria-label={`${label}. Activate to replay the intro.`}
        title={status ? `${status.clock} ${profile.timeZoneLabel}` : undefined}
        className="relative block overflow-hidden"
        style={{ width: size, height: size }}
      >
        <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" style={{ imageRendering: "pixelated" }} />
      </button>
      <p
        aria-live="off"
        className="flex h-6 items-center justify-center gap-1.5 border-t border-dashed border-line font-mono text-[10px] uppercase leading-none tracking-wide text-muted"
        style={{ width: size }}
      >
        {status ? (
          <>
            <span aria-hidden className="size-1.5 rounded-full bg-[#34c759]" />
            {status.label}
          </>
        ) : (
          "Story"
        )}
      </p>
    </div>
  );
}
