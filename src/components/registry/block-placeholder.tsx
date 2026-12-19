"use client";

import { motion, useReducedMotion } from "motion/react";
import { createContext, useContext, useEffect, useRef } from "react";
import type { PlaceholderKind } from "@/registry/block-meta";

/* Skeletons of each block. They keep the real block's structure and swap the
 * words for rounded dummy boxes with a shine sweeping across, so a card shows
 * what the block is without mounting it. */

const ShineCtx = createContext(true);

/** One dummy box. A soft highlight sweeps across it, offset by `delay`. */
function Sk({ className = "", delay = 0, round = true }: { className?: string; delay?: number; round?: boolean }) {
  const shine = useContext(ShineCtx);
  return (
    <span className={`relative block shrink-0 overflow-hidden bg-foreground/[0.09] ring-1 ring-inset ring-foreground/[0.06] ${round ? "rounded-full" : "rounded-md"} ${className}`}>
      {shine && (
        <motion.span
          aria-hidden
          className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
          initial={{ x: "-120%" }}
          animate={{ x: "260%" }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay, repeatDelay: 45 }}
        />
      )}
    </span>
  );
}

/** A dashed dummy chip, like a tag or icon chip. */
function Chip({ w, delay = 0 }: { w: string; delay?: number }) {
  return (
    <span className={`relative block h-6 overflow-hidden border border-dashed border-chip-line bg-chip ${w}`}>
      <Sk className="absolute inset-0 !bg-transparent" delay={delay} round={false} />
      <span className="absolute left-1.5 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-chip-line" />
    </span>
  );
}

const STACK_GROUPS: [string, string[]][] = [
  ["w-14", ["w-16", "w-20", "w-14", "w-24", "w-16"]],
  ["w-20", ["w-20", "w-14", "w-24", "w-16"]],
];

function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`w-full max-w-[19rem] ${className}`}>{children}</div>;
}

function Entry({ widths }: { widths: [string, string, string] }) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center gap-1.5">
        <Sk className="size-8" round={false} />
        <span className="w-px flex-1 border-l border-dashed border-chip-line" />
      </div>
      <div className="min-w-0 flex-1 space-y-2.5 pb-2">
        <div className="flex items-center justify-between gap-3">
          <Sk className={`h-4 ${widths[0]}`} />
          <Sk className="h-3 w-12" delay={0.2} />
        </div>
        <Sk className={`h-3 ${widths[1]}`} delay={0.3} />
        <div className="flex gap-1.5">
          <Chip w="w-14" delay={0.2} />
          <Chip w="w-16" delay={0.35} />
          <Chip w="w-12" delay={0.5} />
        </div>
        <Sk className={`h-2.5 ${widths[2]}`} delay={0.5} />
        <Sk className="h-2.5 w-4/5" delay={0.65} />
      </div>
    </div>
  );
}

/** A small dot-matrix board whose cells keep rewriting themselves. */
function BoardMini() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = el.getContext("2d")!;
    const R = 5;
    const CH = 13;
    const dpr = 2;
    el.width = 300 * dpr;
    el.height = 150 * dpr;
    const glyph = () => Array.from({ length: 15 }, () => (Math.random() < 0.45 ? 1 : 0));
    const board = Array.from({ length: R * CH }, glyph);
    const lit = getComputedStyle(el).color;
    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, 300, 150);
      for (let i = 0; i < R * CH; i++) {
        const gx = 6 + (i % CH) * 22.4;
        const gy = 8 + Math.floor(i / CH) * 28;
        board[i].forEach((v, k) => {
          const x = gx + (k % 3) * 5.4;
          const y = gy + Math.floor(k / 3) * 4.6;
          ctx.globalAlpha = v ? 1 : 0.16;
          ctx.fillStyle = v ? lit : "#888";
          ctx.beginPath();
          ctx.arc(x, y, 1.7, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.globalAlpha = 1;
    };
    draw();
    if (reduce) return;
    const id = setInterval(() => {
      for (let n = 0; n < 4; n++) board[Math.floor(Math.random() * board.length)] = glyph();
      draw();
    }, 120);
    return () => clearInterval(id);
  }, [reduce]);
  return <canvas ref={ref} aria-hidden className="h-auto w-full text-foreground" />;
}

function Body({ kind }: { kind: PlaceholderKind }) {
  switch (kind) {
    case "profile":
      return (
        <Frame className="flex items-center gap-4">
          <Sk className="size-20" />
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <Sk className="h-5 w-36" delay={0.2} />
              <Sk className="size-5" delay={0.4} />
            </div>
            <Sk className="h-3 w-full" delay={0.5} />
            <Sk className="h-3 w-2/3" delay={0.7} />
          </div>
        </Frame>
      );
    case "contact":
      return (
        <Frame className="space-y-3.5">
          <div className="flex gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <Sk key={i} className="size-7" round={false} delay={i * 0.15} />
            ))}
          </div>
          {[["w-24", "w-32"], ["w-28", "w-20"], ["w-36", ""]].map((row, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="flex flex-1 items-center gap-2.5">
                <Sk className="size-6" round={false} delay={i * 0.2} />
                <Sk className={`h-3 ${row[0]}`} delay={i * 0.2 + 0.1} />
              </div>
              {row[1] && (
                <div className="flex flex-1 items-center gap-2.5">
                  <Sk className="size-6" round={false} delay={i * 0.2 + 0.3} />
                  <Sk className={`h-3 ${row[1]}`} delay={i * 0.2 + 0.4} />
                </div>
              )}
            </div>
          ))}
        </Frame>
      );
    case "text":
      return (
        <Frame className="space-y-3">
          <Sk className="h-5 w-44" />
          <div className="space-y-2.5 pt-1">
            <Sk className="h-3 w-full" delay={0.2} />
            <Sk className="h-3 w-[92%]" delay={0.35} />
            <Sk className="h-3 w-full" delay={0.5} />
            <Sk className="h-3 w-2/3" delay={0.65} />
          </div>
        </Frame>
      );
    case "stack":
      return (
        <Frame className="space-y-4">
          {STACK_GROUPS.map(([label, chips], g) => (
            <div key={g} className="space-y-2">
              <Sk className={`h-3 ${label}`} delay={g * 0.4} />
              <div className="flex flex-wrap gap-1.5">
                {chips.map((w, i) => (
                  <Chip key={i} w={w} delay={g * 0.4 + i * 0.12} />
                ))}
              </div>
            </div>
          ))}
        </Frame>
      );
    case "timeline":
      return (
        <Frame>
          <Entry widths={["w-36", "w-28", "w-full"]} />
        </Frame>
      );
    case "projects":
      return (
        <Frame>
          <div className="space-y-3 border border-dashed border-chip-line bg-chip/40 p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Sk className="size-7" round={false} />
                <Sk className="h-4 w-32" delay={0.2} />
              </div>
              <Sk className="size-4" delay={0.4} />
            </div>
            <Sk className="h-3 w-3/4" delay={0.3} />
            <div className="flex gap-1.5">
              <Chip w="w-16" delay={0.3} />
              <Chip w="w-20" delay={0.45} />
              <Chip w="w-14" delay={0.6} />
            </div>
            <div className="space-y-2 pt-0.5">
              <Sk className="h-2.5 w-full" delay={0.5} />
              <Sk className="h-2.5 w-5/6" delay={0.65} />
            </div>
          </div>
        </Frame>
      );
    case "board":
      return (
        <Frame>
          <div className="border border-dashed border-chip-line bg-chip/40 p-2.5">
            <BoardMini />
          </div>
        </Frame>
      );
    case "logos":
      return (
        <div className="w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]">
          <motion.div
            className="flex w-max gap-3"
            animate={{ x: [0, -(152 + 12) * 6] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="flex h-16 w-[9.5rem] items-center gap-3 border border-dashed border-chip-line bg-chip/50 px-4">
                <Sk className="size-8" round={false} delay={(i % 6) * 0.25} />
                <Sk className="h-3 flex-1" delay={(i % 6) * 0.25 + 0.15} />
              </div>
            ))}
          </motion.div>
        </div>
      );
    case "footer":
      return (
        <Frame className="space-y-4">
          <div className="flex justify-between gap-6">
            <div className="space-y-2.5">
              <Sk className="size-8" round={false} />
              <Sk className="h-3 w-28" delay={0.2} />
              <Sk className="h-3 w-20" delay={0.4} />
            </div>
            <div className="flex gap-6">
              {[0, 1].map((c) => (
                <div key={c} className="space-y-2">
                  <Sk className="h-3 w-12" delay={c * 0.3} />
                  {[0, 1, 2].map((r) => (
                    <Sk key={r} className="h-2.5 w-10" delay={c * 0.3 + r * 0.15 + 0.2} />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-dashed border-chip-line pt-3">
            <Sk className="h-3 w-24" delay={0.4} />
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <Sk key={i} className="size-5" delay={i * 0.2} />
              ))}
            </div>
          </div>
        </Frame>
      );
    case "landscape":
      return (
        <svg viewBox="0 0 300 150" aria-hidden className="w-full max-w-[19rem]">
          <path d="M40 112Q150 -6 260 112Z" className="fill-(--chip-line)" opacity={0.7} />
          <path d="M110 112Q154 40 198 112Z" className="fill-(--chip-line)" />
          <rect x={146} y={22} width={9} height={22} className="fill-(--chip-line)" />
          <rect x={0} y={112} width={300} height={38} className="fill-(--chip)" />
          {[0, 1, 2].map((i) => (
            <motion.rect
              key={i}
              x={40 + i * 80}
              y={122 + i * 8}
              width={60}
              height={2}
              rx={1}
              className="fill-(--chip-line)"
              animate={{ x: [0, 22, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d="M-5 0Q-2 -4 0 0Q2 -4 5 0"
              fill="none"
              strokeWidth={1.5}
              className="stroke-(--foreground)"
              initial={{ x: -10, y: 30 + i * 9 }}
              animate={{ x: 310 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
            />
          ))}
        </svg>
      );
    case "fish":
      return (
        <svg viewBox="0 0 300 150" aria-hidden className="w-full max-w-[19rem]">
          <motion.g animate={{ x: [0, 14, 0], y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <ellipse cx={110} cy={76} rx={32} ry={13} className="fill-(--chip-line)" />
            <circle cx={90} cy={72} r={2.2} className="fill-(--foreground)" />
            <motion.path
              d="M140 76Q180 20 230 38Q214 76 232 116Q178 132 140 76Z"
              className="fill-(--chip-line)"
              style={{ transformBox: "fill-box", transformOrigin: "left center" }}
              animate={{ rotate: [-5, 6, -5], scaleY: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            {Array.from({ length: 14 }, (_, i) => (
              <motion.circle
                key={i}
                cx={150 + (i % 7) * 11}
                cy={52 + Math.floor(i / 7) * 36}
                r={1.8}
                className="fill-(--foreground)"
                animate={{ opacity: [0.15, 1, 0.15] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.12 }}
              />
            ))}
          </motion.g>
        </svg>
      );
    case "temple":
      return (
        <svg viewBox="0 0 300 150" aria-hidden className="w-full max-w-[19rem]">
          {[
            [150, 14, 40, 20],
            [150, 56, 80, 26],
          ].map(([cx, y, w, h], i) => (
            <motion.g key={i} initial={{ opacity: 0.2 }} animate={{ opacity: [0.2, 1, 1, 0.2] }} transition={{ duration: 4, repeat: Infinity, delay: i * 0.5, times: [0, 0.3, 0.8, 1] }}>
              <path d={`M${cx - w / 2} ${y + h}L${cx - w / 4} ${y}H${cx + w / 4}L${cx + w / 2} ${y + h}Z`} className="fill-(--chip-line)" />
              <rect x={cx - w / 2 + 6} y={y + h} width={w - 12} height={20} className="fill-(--chip)" />
            </motion.g>
          ))}
          <rect x={70} y={128} width={160} height={10} className="fill-(--chip-line)" />
          {Array.from({ length: 22 }, (_, i) => (
            <motion.circle
              key={i}
              cx={64 + i * 10.2}
              cy={20 + (i % 4) * 30}
              r={1.6}
              className="fill-(--foreground)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0], y: [0, 18] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: (i % 6) * 0.3 }}
            />
          ))}
        </svg>
      );
    case "waterfall":
      return (
        <svg viewBox="0 0 300 150" aria-hidden className="w-full max-w-[19rem]">
          <rect x={30} y={10} width={80} height={130} className="fill-(--chip)" />
          <rect x={190} y={10} width={80} height={130} className="fill-(--chip)" />
          {Array.from({ length: 9 }, (_, i) => (
            <motion.rect
              key={i}
              x={122 + i * 6.4}
              y={10}
              width={3}
              height={26}
              rx={1.5}
              className="fill-(--chip-line)"
              animate={{ y: [10, 118], opacity: [0, 1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: (i % 4) * 0.35 }}
            />
          ))}
          <rect x={0} y={134} width={300} height={16} className="fill-(--chip-line)" opacity={0.5} />
        </svg>
      );
  }
}

/** An animated skeleton of a block. */
export function BlockPlaceholder({ kind }: { kind: PlaceholderKind }) {
  const reduce = useReducedMotion();
  return (
    <ShineCtx.Provider value={!reduce}>
      <div className="flex size-full items-center justify-center">
        <Body kind={kind} />
      </div>
    </ShineCtx.Provider>
  );
}
