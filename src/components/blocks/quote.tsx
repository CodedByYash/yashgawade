"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Icon } from "@/components/icon";
import { Band } from "@/components/panel";
import { quotes } from "@/data/quotes";

/** One quote per day (changes at the visitor's local midnight), with a link to the feedback page. */
export function FooterQuote() {
  // index 0 during SSR/hydration so server and client markup match
  const day = useSyncExternalStore(
    () => () => {},
    () => {
      const now = new Date();
      return Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / 86_400_000);
    },
    () => 0,
  );
  const q = quotes[day % quotes.length];
  return (
    <Band edge="bottom" columnClassName="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <figure className="min-w-0">
        <blockquote className="text-sm leading-6">“{q.text}”</blockquote>
        <figcaption className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-label">{q.by}</figcaption>
      </figure>
      <Link
        href="/feedback"
        className="inline-flex shrink-0 items-center gap-2 self-start border border-dashed border-chip-line px-3 py-1.5 font-mono text-xs font-medium text-nav-muted transition-colors hover:border-accent hover:text-accent active:scale-[0.97] sm:self-auto"
      >
        <Icon name="hugeicons:quote-down" size={14} />
        Give feedback
      </Link>
    </Band>
  );
}
