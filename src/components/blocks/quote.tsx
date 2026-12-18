"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import { Icon } from "@/components/icon";
import { Band } from "@/components/panel";
import { quotes } from "@/data/quotes";
import { ease } from "@/lib/motion";


/** One quote per day: it changes at the visitor's local midnight. */
export function Quote() {
  const reduce = useReducedMotion();
  // today's quote on the client; index 0 during SSR/hydration so markup matches
  const day = useSyncExternalStore(
    () => () => {},
    () => {
      const now = new Date();
      return Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / 86_400_000);
    },
    () => 0,
  );
  const i = day % quotes.length;
  const q = quotes[i];
  return (
    <Band edge="bottom" columnClassName="flex flex-col items-center gap-4 px-6 py-12 text-center">
      <Icon name="hugeicons:quote-down" size={22} className="text-label" />
      <motion.figure
        initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
      >
        <blockquote className="font-caveat text-3xl leading-snug sm:text-4xl">“{q.text}”</blockquote>
        <figcaption className="mt-3 font-mono text-xs uppercase tracking-wide text-label">{q.by}</figcaption>
      </motion.figure>
    </Band>
  );
}
