import Link from "next/link";
import { Icon } from "@/components/icon";
import { Band } from "@/components/panel";

/** Centred "see more" link that closes a home page section. */
export function ViewAll({ href, label }: { href: string; label: string }) {
  return (
    <Band edge="top" columnClassName="flex justify-center px-4 py-5">
      <Link
        href={href}
        className="group inline-flex items-center gap-2 border border-dashed border-chip-line px-4 py-2 font-mono text-xs font-medium text-nav-muted transition-colors hover:border-accent hover:text-accent active:scale-[0.97]"
      >
        {label}
        <Icon name="hugeicons:arrow-right-01" size={16} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </Band>
  );
}
