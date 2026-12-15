"use client";

import { motion, useReducedMotion } from "motion/react";
import type { PlaceholderKind } from "@/registry/block-meta";

/* Wireframes of each block, drawn from the site's own tokens. They act out
 * what the block does (bars type out, chips cycle, birds fly) so a card shows
 * its block at work without mounting the real thing. */

const bar = "fill-(--chip-line)";
const soft = "fill-(--chip)";
const line = "stroke-(--chip-line)";
const accent = "fill-(--foreground)";
const E = "easeInOut" as const;

type Anim = boolean;
const loop = (duration: number, delay = 0, extra: object = {}) => ({ duration, delay, repeat: Infinity, ease: E, ...extra });

/** A bar that is written out from the left, holds, then clears. */
function Typed({ x, y, w, h = 7, delay = 0, on, dark }: { x: number; y: number; w: number; h?: number; delay?: number; on: Anim; dark?: boolean }) {
  return (
    <motion.rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={1.5}
      className={dark ? accent : bar}
      style={{ transformBox: "fill-box", transformOrigin: "left center" }}
      animate={on ? { scaleX: [0, 1, 1, 0] } : undefined}
      transition={loop(5, delay, { times: [0, 0.2, 0.92, 1] })}
    />
  );
}

function Chip({ x, y, w, delay = 0, on, lit }: { x: number; y: number; w: number; delay?: number; on: Anim; lit?: boolean }) {
  return (
    <motion.rect
      x={x}
      y={y}
      width={w}
      height={20}
      className={`${lit ? bar : soft} ${line}`}
      strokeDasharray="3 3"
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      animate={on ? { opacity: [0.35, 1, 1, 0.35], scale: [0.92, 1, 1, 0.92] } : undefined}
      transition={loop(3.6, delay, { times: [0, 0.25, 0.7, 1] })}
    />
  );
}

function Shapes({ kind, on }: { kind: PlaceholderKind; on: Anim }) {
  switch (kind) {
    case "profile":
      return (
        <>
          <motion.circle
            cx={78}
            cy={100}
            r={38}
            className={`${soft} ${line}`}
            strokeDasharray="4 4"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={on ? { scale: [1, 1.05, 1] } : undefined}
            transition={loop(3)}
          />
          <circle cx={78} cy={92} r={10} className={bar} />
          <path d="M58 128a20 14 0 0 1 40 0Z" className={bar} />
          <Typed x={138} y={84} w={160} h={16} on={on} dark />
          <motion.circle
            cx={310}
            cy={92}
            r={7}
            className={bar}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={on ? { scale: [0, 0, 1.25, 1, 1, 0], } : undefined}
            transition={loop(4.4, 0.4, { times: [0, 0.25, 0.4, 0.5, 0.85, 1] })}
          />
          <Typed x={138} y={110} w={190} delay={0.3} on={on} />
          <Typed x={138} y={124} w={130} delay={0.5} on={on} />
        </>
      );
    case "contact":
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={50} y={58 + i * 36} width={22} height={22} className={`${soft} ${line}`} />
              <Typed x={86} y={65 + i * 36} w={[110, 90, 130][i]} h={8} delay={i * 0.25} on={on} />
            </g>
          ))}
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={226} y={58 + i * 36} width={22} height={22} className={`${soft} ${line}`} />
              <Typed x={260} y={65 + i * 36} w={[100, 76][i]} h={8} delay={0.6 + i * 0.25} on={on} />
            </g>
          ))}
        </>
      );
    case "text":
      return (
        <>
          <Typed x={44} y={54} w={96} h={14} on={on} dark />
          {[320, 300, 330, 250].map((w, i) => (
            <Typed key={i} x={44} y={86 + i * 15} w={w} delay={0.2 + i * 0.25} on={on} />
          ))}
          <Typed x={44} y={150} w={180} delay={1.4} on={on} />
        </>
      );
    case "stack":
      return (
        <>
          <Typed x={44} y={40} w={84} h={14} on={on} dark />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => <Chip key={`${r}${c}`} x={44 + c * 88} y={72 + r * 32} w={78} delay={(r * 4 + c) * 0.18} on={on} lit={(r + c) % 5 === 0} />),
          )}
        </>
      );
    case "timeline":
      return (
        <>
          <motion.rect
            x={60}
            y={64}
            width={30}
            height={30}
            rx={2}
            className={`${soft} ${line}`}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={on ? { scale: [0, 1.12, 1, 1, 0], opacity: [0, 1, 1, 1, 0] } : undefined}
            transition={loop(4.4, 0, { times: [0, 0.12, 0.2, 0.85, 1] })}
          />
          <motion.path
            d="M75 98V150"
            className={line}
            fill="none"
            strokeDasharray="3 3"
            animate={on ? { pathLength: [0, 1, 1, 0] } : undefined}
            transition={loop(4.4, 0.2, { times: [0, 0.3, 0.85, 1] })}
          />
          <Typed x={110} y={66} w={170} h={11} delay={0.2} on={on} dark />
          <Typed x={110} y={86} w={110} delay={0.4} on={on} />
          <Typed x={110} y={104} w={250} delay={0.6} on={on} />
          <Typed x={110} y={118} w={220} delay={0.8} on={on} />
        </>
      );
    case "projects":
      return (
        <>
          <motion.rect
            x={44}
            y={46}
            width={312}
            height={108}
            className={`${soft} ${line}`}
            strokeDasharray="4 4"
            animate={on ? { opacity: [0.5, 1, 0.5] } : undefined}
            transition={loop(3.6)}
          />
          <Typed x={62} y={62} w={130} h={11} on={on} dark />
          <Typed x={62} y={84} w={260} delay={0.3} on={on} />
          <Typed x={62} y={98} w={200} delay={0.5} on={on} />
          <Chip x={62} y={118} w={52} delay={0.4} on={on} />
          <Chip x={122} y={118} w={52} delay={0.6} on={on} />
          <Chip x={182} y={118} w={52} delay={0.8} on={on} />
        </>
      );
    case "board":
      return (
        <>
          {Array.from({ length: 24 }, (_, c) => (
            <motion.g
              key={c}
              animate={on ? { opacity: [0.25, 1, 0.25] } : undefined}
              transition={loop(2.4 + (c % 5) * 0.3, (c % 8) * 0.12)}
            >
              {Array.from({ length: 6 }, (_, r) => (
                <rect key={r} x={32 + c * 14} y={42 + r * 20} width={9} height={11} className={(r * 7 + c * 3) % 4 === 0 ? accent : bar} />
              ))}
            </motion.g>
          ))}
        </>
      );
    case "logos":
      return (
        <>
          {[0, 1].map((r) => (
            <motion.g
              key={r}
              animate={on ? { x: r ? [-112, 0] : [0, -112] } : undefined}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
            >
              {Array.from({ length: 6 }, (_, c) => (
                <rect key={c} x={-20 + c * 112 + r * 40} y={66 + r * 40} width={98} height={22} className={`${soft} ${line}`} strokeDasharray="3 3" />
              ))}
              {Array.from({ length: 6 }, (_, c) => (
                <rect key={`i${c}`} x={-6 + c * 112 + r * 40} y={72 + r * 40} width={10} height={10} rx={2} className={bar} />
              ))}
            </motion.g>
          ))}
        </>
      );
    case "landscape":
      return (
        <>
          <path d="M70 160Q200 22 330 160Z" className={bar} opacity={0.65} />
          <path d="M150 160Q210 78 270 160Z" className={bar} />
          <rect x={193} y={38} width={14} height={32} className={bar} />
          <rect x={0} y={160} width={400} height={40} className={soft} />
          {[0, 1, 2].map((i) => (
            <motion.rect
              key={i}
              x={50 + i * 110}
              y={172 + i * 7}
              width={80}
              height={2}
              className={bar}
              animate={on ? { x: [0, 26, 0] } : undefined}
              transition={loop(4 + i, i * 0.4)}
            />
          ))}
          <motion.rect
            x={90}
            y={150}
            width={44}
            height={8}
            rx={2}
            className={accent}
            animate={on ? { x: [0, 40, 0], y: [0, 2, 0] } : undefined}
            transition={loop(7)}
          />
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d="M-6 0Q-3 -4 0 0Q3 -4 6 0"
              className={`${line}`}
              fill="none"
              strokeWidth={1.6}
              initial={{ x: -20 + i * 14, y: 36 + i * 8 }}
              animate={on ? { x: [-20 + i * 14, 430 + i * 14] } : undefined}
              transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: i * 0.3 }}
            />
          ))}
        </>
      );
    case "footer":
      return (
        <>
          <Typed x={44} y={44} w={110} h={16} on={on} dark />
          <Typed x={44} y={72} w={170} delay={0.3} on={on} />
          <Typed x={44} y={86} w={140} delay={0.5} on={on} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Typed x={232 + i * 56} y={44} w={42} h={8} delay={0.2 + i * 0.2} on={on} />
              {[0, 1, 2].map((j) => (
                <Typed key={j} x={232 + i * 56} y={64 + j * 12} w={[34, 38, 28][j]} h={5} delay={0.5 + i * 0.2 + j * 0.1} on={on} />
              ))}
            </g>
          ))}
          <motion.rect
            x={44}
            y={138}
            width={312}
            height={22}
            className={`${soft} ${line}`}
            strokeDasharray="4 4"
            animate={on ? { opacity: [0.4, 1, 0.4] } : undefined}
            transition={loop(3.2)}
          />
        </>
      );
  }
}

/** An animated wireframe of a block, in a 400x200 viewBox. */
export function BlockPlaceholder({ kind }: { kind: PlaceholderKind }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 200" aria-hidden className="size-full" preserveAspectRatio="xMidYMid meet">
      <Shapes kind={kind} on={!reduce} />
    </svg>
  );
}
