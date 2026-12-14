"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { profile } from "@/data/profile";

/* A small pixel-art version of Yash that goes through his day. It starts with
 * a short intro (laptop, coffee, code, a tick), then settles into whatever he
 * is doing right now in his own time zone. Everything is drawn on a 50x50
 * grid with rectangles, so it stays crisp at any size. */

const N = 50;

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
  hair: "#15151c",
  skin: "#f1c9a5",
  skinShade: "#d9a981",
  eye: "#5a3320",
  hood: "#1f3a6b",
  hoodShade: "#162b52",
  string: "#f4f4f4",
  phone: "#35e08a",
  cup: "#2fae6b",
  cupDark: "#1e8250",
  desk: "#8b5a3a",
  deskDark: "#6b4228",
  laptop: "#b9bfcc",
  laptopDark: "#8d94a4",
  mug: "#f4f4f4",
  coffee: "#6b3b1f",
  steam: "#ffffffaa",
  bed: "#c0392b",
  pillow: "#f4f4f4",
  sun: "#ffc83d",
  moon: "#f6efc2",
  plate: "#f4f4f4",
  food: "#e8833a",
  note: "#ff6b9d",
  green: "#35e08a",
};

type Ctx = CanvasRenderingContext2D;
const r = (c: Ctx, x: number, y: number, w: number, h: number, color: string) => {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
};

type Face = "open" | "closed" | "smile";

/** Head, hair and green headphones, with the face centred on x = 25. */
function head(c: Ctx, y: number, face: Face, tilt = 0) {
  const x = 18 + tilt;
  // spiky hair behind and above
  r(c, x, y - 1, 14, 4, C.hair);
  r(c, x + 1, y - 4, 3, 4, C.hair);
  r(c, x + 5, y - 6, 3, 6, C.hair);
  r(c, x + 9, y - 4, 3, 4, C.hair);
  r(c, x + 12, y - 2, 2, 3, C.hair);
  // face
  r(c, x + 1, y + 3, 12, 11, C.skin);
  r(c, x + 1, y + 12, 12, 2, C.skinShade);
  // fringe
  r(c, x + 1, y + 3, 4, 2, C.hair);
  r(c, x + 9, y + 3, 4, 2, C.hair);
  r(c, x + 5, y + 3, 4, 1, C.hair);
  // eyes
  if (face === "closed") {
    r(c, x + 3, y + 8, 3, 1, C.hair);
    r(c, x + 8, y + 8, 3, 1, C.hair);
  } else {
    r(c, x + 3, y + 7, 3, 3, C.eye);
    r(c, x + 8, y + 7, 3, 3, C.eye);
    r(c, x + 3, y + 7, 1, 1, "#fff");
    r(c, x + 8, y + 7, 1, 1, "#fff");
  }
  if (face === "smile") {
    r(c, x + 5, y + 12, 4, 1, C.hair);
    r(c, x + 4, y + 11, 1, 1, C.hair);
    r(c, x + 9, y + 11, 1, 1, C.hair);
  } else r(c, x + 6, y + 12, 2, 1, C.skinShade);
  // headphones: band over the head, cups at the ears
  r(c, x - 1, y - 1, 16, 1, C.cupDark);
  r(c, x - 2, y + 5, 3, 7, C.cup);
  r(c, x + 13, y + 5, 3, 7, C.cup);
  r(c, x - 2, y + 5, 1, 7, C.cupDark);
  r(c, x + 15, y + 5, 1, 7, C.cupDark);
}

function torso(c: Ctx, y: number) {
  r(c, 15, y, 20, 14, C.hood);
  r(c, 15, y + 11, 20, 3, C.hoodShade);
  r(c, 21, y, 8, 3, C.hoodShade); // hood opening
  r(c, 23, y + 2, 1, 6, C.string);
  r(c, 26, y + 2, 1, 6, C.string);
}

function desk(c: Ctx) {
  r(c, 0, 41, N, 9, C.desk);
  r(c, 0, 41, N, 1, C.deskDark);
  r(c, 0, 47, N, 3, C.deskDark);
}

function laptopBack(c: Ctx, glow = false) {
  r(c, 14, 31, 22, 11, C.laptop);
  r(c, 14, 31, 22, 1, C.laptopDark);
  r(c, 23, 35, 4, 3, glow ? C.green : C.laptopDark);
  r(c, 12, 41, 26, 2, C.laptopDark);
}

function arm(c: Ctx, x: number, y: number, w: number, h: number) {
  r(c, x, y, w, h, C.hood);
  r(c, x, y + h, w, 2, C.skin);
}

function zs(c: Ctx, t: number, x: number, y: number) {
  c.fillStyle = "#cfd8ff";
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.6 + i / 3) % 1;
    const s = 2 + i;
    const zx = x + p * 8 + i * 2;
    const zy = y - p * 14;
    c.globalAlpha = 1 - p;
    r(c, zx, zy, s, 1, "#cfd8ff");
    r(c, zx + s - 1, zy + 1, 1, 1, "#cfd8ff");
    r(c, zx, zy + 2, s, 1, "#cfd8ff");
  }
  c.globalAlpha = 1;
}

function notes(c: Ctx, t: number) {
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.5 + i / 3) % 1;
    const x = 36 + Math.sin((p + i) * 6) * 3 + i * 2;
    const y = 24 - p * 20;
    c.globalAlpha = 1 - p;
    r(c, x, y, 2, 2, C.note);
    r(c, x + 1, y - 4, 1, 4, C.note);
  }
  c.globalAlpha = 1;
}

function codeBubble(c: Ctx, t: number, bg: string) {
  r(c, 33, 2, 16, 13, bg);
  r(c, 33, 2, 16, 1, C.green);
  const rows = [
    [1, 5, "#ff6b9d"],
    [3, 7, "#7ad7ff"],
    [2, 8, "#ffc83d"],
    [1, 4, "#35e08a"],
  ] as const;
  const lines = Math.min(rows.length, Math.floor(t * 1.4) % (rows.length + 2));
  for (let i = 0; i < lines; i++) {
    const [ind, len, col] = rows[i];
    r(c, 35 + ind, 4 + i * 2.5, len, 1, col);
  }
  if (Math.floor(t * 3) % 2 === 0) r(c, 35 + (lines ? rows[lines - 1][0] + rows[lines - 1][1] + 1 : 0), 4 + lines * 2.5, 1, 2, "#fff");
}

function steam(c: Ctx, t: number, x: number, y: number) {
  for (let i = 0; i < 2; i++) {
    const p = (t * 0.8 + i * 0.5) % 1;
    c.globalAlpha = 1 - p;
    r(c, x + i * 3 + Math.sin(p * 6 + i) * 1, y - p * 8, 1, 3, "#fff");
  }
  c.globalAlpha = 1;
}

function draw(c: Ctx, scene: Scene, t: number, dark: boolean) {
  c.clearRect(0, 0, N, N);
  const sky = dark ? "#10122a" : "#cfe6ff";
  const wall = dark ? "#1a1d3b" : "#e9f1ff";
  const tick = Math.floor(t * 4) % 2;
  const bubbleBg = dark ? "#0b0c1c" : "#1b1f3a";

  if (scene === "sleep" || scene === "nap") {
    const night = scene === "sleep";
    r(c, 0, 0, N, N, night ? "#0d0f26" : sky);
    if (night) {
      r(c, 36, 6, 6, 6, C.moon);
      r(c, 39, 6, 5, 5, "#0d0f26");
      [[8, 8], [18, 5], [30, 12], [44, 18], [12, 18]].forEach(([x, y], i) => {
        if ((Math.floor(t * 2) + i) % 3) r(c, x, y, 1, 1, "#fff");
      });
    } else r(c, 8, 7, 6, 6, C.sun);
    r(c, 0, 36, N, 14, C.deskDark);
    r(c, 0, 30, 8, 8, C.deskDark); // headboard
    r(c, 4, 33, 12, 6, C.pillow);
    // head resting on the pillow, drawn sideways with the same face
    const bob = Math.floor(t * 1.2) % 2;
    r(c, 7, 27, 12, 10, C.skin);
    r(c, 7, 25, 12, 4, C.hair);
    r(c, 9, 22, 3, 3, C.hair);
    r(c, 14, 22, 3, 3, C.hair);
    r(c, 9, 31, 3, 1, C.hair);
    r(c, 14, 31, 3, 1, C.hair);
    r(c, 5, 29, 3, 6, C.cup);
    r(c, 5, 29, 1, 6, C.cupDark);
    // blanket
    r(c, 16, 31 + bob, 34, 15 - bob, C.bed);
    r(c, 16, 31 + bob, 34, 2, "#e05545");
    r(c, 16, 44, 34, 2, "#9a2c20");
    zs(c, t, 18, 22);
    return;
  }

  r(c, 0, 0, N, N, wall);
  if (scene === "morning") {
    r(c, 30, 3, 14, 14, sky);
    r(c, 36 + 0, 6, 6, 6, C.sun);
    c.globalAlpha = 0.5;
    r(c, 34, 4, 10, 10, C.sun);
    c.globalAlpha = 1;
  }
  if (scene === "windDown") {
    r(c, 30, 3, 14, 14, "#0d0f26");
    r(c, 34, 6, 6, 6, C.moon);
    r(c, 37, 6, 5, 5, "#0d0f26");
    r(c, 43, 4, 1, 1, "#fff");
    r(c, 31, 13, 1, 1, "#fff");
  }
  if (scene === "code") codeBubble(c, t, bubbleBg);
  if (scene === "done") {
    // a big green tick
    const k = Math.min(1, t * 1.6);
    c.fillStyle = C.green;
    const pts: [number, number][] = [[36, 10], [38, 12], [40, 14], [42, 12], [44, 10], [46, 8]];
    pts.slice(0, Math.ceil(pts.length * k)).forEach(([x, y]) => r(c, x, y, 3, 3, C.green));
  }

  const dy = scene === "music" ? tick : 0;
  const face: Face = scene === "done" || scene === "coffee" || scene === "morning" ? "smile" : scene === "windDown" ? "closed" : "open";
  head(c, 14 + dy, scene === "morning" && tick ? "closed" : face);
  torso(c, 28 + dy);

  switch (scene) {
    case "laptop":
    case "code":
    case "done":
      arm(c, 12, 33, 4, 4);
      arm(c, 34, 33, 4, 4);
      desk(c);
      laptopBack(c, scene !== "done" ? tick === 0 : true);
      if (scene === "laptop") {
        // hands tapping
        r(c, 16, 39 + tick, 3, 2, C.skin);
        r(c, 31, 39 + (1 - tick), 3, 2, C.skin);
      }
      break;
    case "coffee": {
      desk(c);
      arm(c, 12, 33, 4, 6);
      // right arm raises the mug to his mouth
      const sip = Math.floor(t * 0.7) % 2;
      const my = sip ? 26 : 34;
      arm(c, 34, my + 4, 4, 10 - (my - 26));
      r(c, 31, my, 7, 7, C.mug);
      r(c, 32, my + 1, 5, 2, C.coffee);
      r(c, 38, my + 2, 2, 3, C.mug);
      steam(c, t, 33, my - 1);
      break;
    }
    case "meal": {
      desk(c);
      r(c, 14, 38, 22, 3, C.plate);
      r(c, 17, 36, 16, 3, C.food);
      r(c, 20, 34, 4, 2, "#5cb85c");
      const up = Math.floor(t * 1.2) % 2;
      arm(c, 34, up ? 26 : 33, 4, 6);
      r(c, 36, up ? 24 : 31, 1, 4, "#cfd3dc");
      r(c, 12, 34, 4, 4, C.hood);
      break;
    }
    case "music":
      arm(c, 12, 34, 4, 4);
      arm(c, 34, 34, 4, 4);
      desk(c);
      r(c, 21, 36, 8, 5, C.laptopDark);
      notes(c, t);
      break;
    case "morning":
      // arms stretched up
      r(c, 12, 14 - tick, 3, 16 + tick, C.hood);
      r(c, 35, 14 - tick, 3, 16 + tick, C.hood);
      r(c, 12, 11 - tick, 3, 3, C.skin);
      r(c, 35, 11 - tick, 3, 3, C.skin);
      desk(c);
      r(c, 8, 38, 6, 3, C.mug);
      steam(c, t, 10, 38);
      break;
    case "windDown":
      desk(c);
      arm(c, 12, 33, 4, 4);
      arm(c, 34, 33, 4, 4);
      r(c, 14, 33, 22, 8, "#f4ead2");
      r(c, 24, 33, 2, 8, "#c4b48a");
      r(c, 16, 35, 7, 1, "#9a8a66");
      r(c, 28, 35, 7, 1, "#9a8a66");
      r(c, 16, 38, 7, 1, "#9a8a66");
      r(c, 28, 38, 7, 1, "#9a8a66");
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
    el.width = el.height = N;
    ctx.imageSmoothingEnabled = false;

    const isDark = () => document.documentElement.classList.contains("dark");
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
        draw(ctx, scene, st, isDark());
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
