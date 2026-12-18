"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { frames, palette } from "@/components/blocks/sprite-frames";

const SCALE = 3;
const W = 12 * SCALE;
const H = 15 * SCALE;

function Sprite({ rows }: { rows: readonly string[] }) {
  return (
    <svg width={W} height={H} viewBox="0 0 12 15" shapeRendering="crispEdges" aria-hidden>
      {rows.flatMap((row, y) =>
        [...row].map((c, x) => (palette[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={palette[c]} /> : null)),
      )}
    </svg>
  );
}

/** Hour in India (IST), the sprite's own clock: asleep from 23:00 to 06:00. */
function istHour() {
  return Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date())) % 24;
}

/**
 * A tiny pixel character that walks back and forth along the divider under the
 * header and naps there at night (IST). Hover or tap makes it hop.
 */
export function WalkingSprite() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(8);
  const y = useMotionValue(0);
  const [step, setStep] = useState(false);
  const [flip, setFlip] = useState(false);
  const hour = useSyncExternalStore(
    () => () => {},
    istHour,
    () => 12,
  );
  const asleep = hour >= 23 || hour < 6;
  const still = asleep || reduce;

  // Walk to one end, turn round, walk back.
  useEffect(() => {
    if (still) return;
    let stopped = false;
    let controls: { stop: () => void } | undefined;
    (async () => {
      let dir = 1;
      while (!stopped) {
        const max = (track.current?.clientWidth ?? 600) - W - 8;
        const target = dir === 1 ? max : 8;
        setFlip(dir === -1);
        const dist = Math.abs(target - x.get());
        const run = animate(x, target, { duration: dist / 40, ease: "linear" });
        controls = run;
        await run.then(() => {}, () => {});
        if (stopped) return;
        await new Promise((r) => setTimeout(r, 1200));
        dir = -dir;
      }
    })();
    return () => {
      stopped = true;
      controls?.stop();
    };
  }, [still, x]);

  // Alternate the two walking frames.
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setStep((s) => !s), 220);
    return () => clearInterval(id);
  }, [still]);

  const hop = () => {
    if (reduce || asleep) return;
    animate(y, [0, -14, 0], { duration: 0.45, ease: "easeOut" });
  };

  const rows = asleep ? frames.sleep : step ? frames.stepB : frames.stepA;
  return (
    <div ref={track} className="relative h-[52px] overflow-hidden" aria-hidden>
      <motion.button
        type="button"
        tabIndex={-1}
        onMouseEnter={hop}
        onClick={hop}
        style={{ x, y, scaleX: flip ? -1 : 1 }}
        className="absolute bottom-0 left-0 cursor-pointer"
        title={asleep ? "Sleeping (it's night in India)" : "Hi!"}
      >
        <Sprite rows={rows} />
        {asleep && (
          <span className="absolute -top-3 left-full font-mono text-[10px] text-label motion-safe:animate-pulse">z z z</span>
        )}
      </motion.button>
    </div>
  );
}
