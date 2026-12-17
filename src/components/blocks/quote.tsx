"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/icon";
import { Band } from "@/components/panel";
import { ease } from "@/lib/motion";

const quotes = [
  { text: "The only way to do great work is to love what you do.", by: "Steve Jobs" },
  { text: "You can't use up creativity. The more you use, the more you have.", by: "Maya Angelou" },
  { text: "The best way to predict the future is to invent it.", by: "Alan Kay" },
  { text: "Well done is better than well said.", by: "Benjamin Franklin" },
  { text: "Start where you are. Use what you have. Do what you can.", by: "Arthur Ashe" },
  { text: "Creativity takes courage.", by: "Henri Matisse" },
];

/** A quote that changes with the day; the button shows another. */
export function Quote() {
  const reduce = useReducedMotion();
  // today's quote on the client; index 0 during SSR/hydration so markup matches
  const day = useSyncExternalStore(
    () => () => {},
    () => Math.floor(Date.now() / 86_400_000),
    () => 0,
  );
  const [shift, setShift] = useState(0);
  const i = (day + shift) % quotes.length;
  const q = quotes[i];
  return (
    <Band edge="bottom" columnClassName="flex flex-col items-center gap-4 px-6 py-12 text-center">
      <Icon name="hugeicons:quote-down" size={22} className="text-label" />
      <div className="min-h-[7.5rem] sm:min-h-[6rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={i}
            initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease }}
          >
            <blockquote className="font-caveat text-3xl leading-snug sm:text-4xl">“{q.text}”</blockquote>
            <figcaption className="mt-3 font-mono text-xs uppercase tracking-wide text-label">{q.by}</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => setShift((s) => s + 1)}
        className="border border-dashed border-chip-line px-3 py-1 font-mono text-xs text-nav-muted transition-colors hover:text-foreground"
      >
        Another one
      </button>
    </Band>
  );
}
