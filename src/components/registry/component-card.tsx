"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { DottedGlow } from "@/components/dotted-glow";
import { Icon } from "@/components/icon";
import { ease } from "@/lib/motion";

const corners = ["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "bottom-2 left-2 border-b border-l", "bottom-2 right-2 border-b border-r"];

/**
 * A component card: the whole tile is the link. Registration marks sit in the
 * corners and grow on hover, the dotted field lights up, and the arrow slides.
 */
export function ComponentCard({
  href,
  name,
  description,
  index,
  children,
}: {
  href: string;
  name: string;
  description: string;
  index: number;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial="rest"
      whileHover={reduce ? undefined : "hover"}
      animate="rest"
      className="group relative flex min-w-0 flex-col border border-dashed border-line bg-background transition-colors duration-300 hover:border-foreground/40 hover:bg-chip/30"
    >
      <div className="relative flex min-h-48 flex-1 items-center justify-center overflow-hidden p-8">
        <DottedGlow
          className="pointer-events-none absolute inset-0 size-full text-foreground/80 blur-[0.4px] [mask-image:radial-gradient(ellipse_at_center,transparent_18%,#000_58%,transparent_104%)]"
        />
        {corners.map((c) => (
          <motion.span
            key={c}
            aria-hidden
            className={`absolute size-3 border-chip-line ${c}`}
            variants={{ rest: { scale: 1, opacity: 0.45 }, hover: { scale: 1.9, opacity: 1, transition: { duration: 0.35, ease } } }}
            style={{ transformOrigin: "center" }}
          />
        ))}
        <span className="absolute left-4 top-4 font-mono text-[10px] text-label">{String(index + 1).padStart(2, "0")}</span>
        <motion.div
          className="pointer-events-none flex w-full items-center justify-center"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.03, transition: { duration: 0.4, ease } } }}
        >
          <div inert className="flex w-full items-center justify-center">
            {children}
          </div>
        </motion.div>
      </div>
      <div className="flex min-h-[104px] items-start justify-between gap-4 border-t border-dashed border-line p-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold leading-snug">{name}</h2>
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        </div>
        <motion.span
          className="mt-0.5 flex shrink-0 text-nav-muted group-hover:text-foreground"
          variants={{ rest: { x: 0 }, hover: { x: 5, transition: { duration: 0.3, ease } } }}
        >
          <Icon name="hugeicons:arrow-right-01" size={20} />
        </motion.span>
      </div>
      <Link href={href} aria-label={name} className="absolute inset-0 z-10 focus-visible:outline-offset-[-3px]" />
    </motion.article>
  );
}
