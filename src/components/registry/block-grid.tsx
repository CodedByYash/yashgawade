"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { BlockPlaceholder } from "@/components/registry/block-placeholder";
import { ease } from "@/lib/motion";
import type { PlaceholderKind } from "@/registry/block-meta";

export type BlockCardData = {
  slug: string;
  name: string;
  description: string;
  category: string;
  placeholder: PlaceholderKind;
  preview: React.ReactNode;
};

function Card({ item, index, href }: { item: BlockCardData; index: number; href: string }) {
  const [live, setLive] = useState(false);
  const reduce = useReducedMotion();
  return (
    <motion.li
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease, delay: Math.min(index, 6) * 0.04 }}
      onHoverStart={() => setLive(true)}
      onFocus={() => setLive(true)}
      className="group relative flex min-w-0 flex-col border-b border-dashed border-line sm:odd:border-r"
    >
      {/* The thumbnail: a wireframe first, the live block (scaled down) once it is hovered or focused. */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[radial-gradient(var(--chip-line)_1px,transparent_1px)] [background-size:14px_14px] transition-colors duration-300 group-hover:bg-chip/50">
        <div className="absolute inset-0 p-3 transition-[opacity,transform] duration-500 group-hover:scale-[1.03] group-hover:opacity-0">
          <BlockPlaceholder kind={item.placeholder} />
        </div>
        {live && (
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
            <div inert className="pointer-events-none w-[250%] origin-top-left scale-[0.4]">
              {item.preview}
            </div>
          </div>
        )}
        <span className="absolute left-3 top-3 border border-dashed border-chip-line bg-background px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-label">
          {item.category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 border-t border-dashed border-line p-4">
        <div className="min-w-0">
          <p className="font-mono text-[11px] text-label">{String(index + 1).padStart(2, "0")}</p>
          <h2 className="mt-0.5 text-base font-semibold leading-snug">{item.name}</h2>
          <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted">{item.description}</p>
        </div>
        <Icon
          name="hugeicons:arrow-right-01"
          size={20}
          className="mt-5 shrink-0 text-nav-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground"
        />
      </div>
      <Link href={href} aria-label={item.name} className="absolute inset-0 z-10 focus-visible:outline-offset-[-3px]" />
    </motion.li>
  );
}

/** Filter chips and a two-column grid of block cards. */
export function BlockGrid({ base, items }: { base: string; items: BlockCardData[] }) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? items : items.filter((i) => i.category === active);
  return (
    <>
      <div role="tablist" aria-label="Filter blocks" className="flex flex-wrap gap-2 border-b border-dashed border-line px-4 py-3">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`border border-dashed px-3 py-1 font-mono text-xs transition-colors ${
              active === c ? "border-foreground bg-chip text-foreground" : "border-chip-line text-nav-muted hover:text-foreground"
            }`}
          >
            {c}
            <span className="ml-1.5 text-label">{c === "All" ? items.length : items.filter((i) => i.category === c).length}</span>
          </button>
        ))}
      </div>
      <ul className="-mb-px grid sm:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((item, i) => (
            <Card key={item.slug} item={item} index={i} href={`${base}/${item.slug}`} />
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
