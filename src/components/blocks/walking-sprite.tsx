"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { frames, palette } from "@/components/blocks/sprite-frames";

type FrameName = keyof typeof frames;

const SCALE = 3;
const COLS = 14;
const ROWS = 22;
const W = COLS * SCALE;
const H = ROWS * SCALE;
const WALK: FrameName[] = ["w0", "w1", "w2", "w3"];

function Sprite({ name }: { name: FrameName }) {
  return (
    <svg width={W} height={H} viewBox={`0 0 ${COLS} ${ROWS}`} shapeRendering="crispEdges" aria-hidden className="block">
      {frames[name].flatMap((row, y) =>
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
 * A small pixel character who walks along the divider under the header. He
 * stops at each end to blink, waves when the pointer comes near, and sleeps
 * at night (IST). Reduced motion keeps him standing still.
 */
export function WalkingSprite() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(12);
  const [frame, setFrame] = useState<FrameName>("w1");
  const [flip, setFlip] = useState(false);
  const [waving, setWaving] = useState(false);
  const walking = useRef(false);
  const [moving, setMoving] = useState(false);
  const hour = useSyncExternalStore(
    () => () => {},
    istHour,
    () => 12,
  );
  const asleep = hour >= 23 || hour < 6;
  const still = asleep || !!reduce;

  // Walk to one end, stop and blink, turn round and walk back.
  useEffect(() => {
    if (still) return;
    let stopped = false;
    let run: ReturnType<typeof animate> | undefined;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      let dir = 1;
      while (!stopped) {
        const max = (track.current?.clientWidth ?? 600) - W - 12;
        const target = dir === 1 ? max : 12;
        setFlip(dir === -1);
        walking.current = true;
        setMoving(true);
        run = animate(x, target, { duration: Math.abs(target - x.get()) / 42, ease: "linear" });
        await run.then(() => {}, () => {});
        walking.current = false;
        setMoving(false);
        if (stopped) return;
        setFrame("w1");
        await wait(900);
        setFrame("blink");
        await wait(160);
        setFrame("w1");
        await wait(900);
        dir = -dir;
      }
    })();
    return () => {
      stopped = true;
      run?.stop();
    };
  }, [still, x]);

  // Step cycle while he is moving.
  useEffect(() => {
    if (still) return;
    let i = 0;
    const id = setInterval(() => {
      if (!walking.current || waving) return;
      i = (i + 1) % WALK.length;
      setFrame(WALK[i]);
    }, 150);
    return () => clearInterval(id);
  }, [still, waving]);

  const wave = () => {
    if (asleep || waving) return;
    setWaving(true);
    setFrame("wave");
    window.setTimeout(() => {
      setWaving(false);
      setFrame("w1");
    }, 1100);
  };

  const shown: FrameName = asleep ? "sleep" : waving ? "wave" : frame;
  const bob = !asleep && !still && moving && (shown === "w1" || shown === "w3") ? -3 : 0;

  return (
    <div ref={track} className="relative h-[78px] overflow-hidden" aria-hidden>
      <motion.button
        type="button"
        tabIndex={-1}
        onMouseEnter={wave}
        onClick={wave}
        style={{ x }}
        className="absolute bottom-1 left-0 cursor-pointer"
        title={asleep ? "Sleeping: it's night in India" : "Hi!"}
      >
        <span className="pointer-events-none absolute -bottom-0.5 left-1/2 h-1.5 w-8 -translate-x-1/2 rounded-full bg-foreground/15" />
        <span className="block" style={{ transform: `scaleX(${flip ? -1 : 1}) translateY(${bob}px)` }}>
          <Sprite name={shown} />
        </span>
        {asleep && <span className="absolute -top-2 left-full font-mono text-[10px] text-label motion-safe:animate-pulse">z z z</span>}
        {waving && <span className="absolute -top-3 left-full whitespace-nowrap font-mono text-[10px] text-label">hi!</span>}
      </motion.button>
    </div>
  );
}
