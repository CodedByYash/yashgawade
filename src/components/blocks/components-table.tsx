import Link from "next/link";
import { Band, SectionHeading } from "@/components/panel";
import { ViewAll } from "@/components/view-all";
import { componentItems } from "@/registry/components";

/** Every component by name, laid out as a table of links. */
export function ComponentsTable() {
  return (
    <section aria-labelledby="components">
      <SectionHeading id="components">Components</SectionHeading>
      <Band edge="none" columnClassName="grid grid-cols-2 sm:grid-cols-3">
        {componentItems.map((item, i) => (
          <Link
            key={item.slug}
            href={`/components/${item.slug}`}
            className="group flex items-center gap-3 border-b border-line px-4 py-3 font-mono text-[13px] transition-colors hover:bg-chip max-sm:even:border-l sm:[&:not(:nth-child(3n+1))]:border-l"
          >
            <span className="w-5 font-semibold text-index">{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0 truncate">{item.name}</span>
          </Link>
        ))}
      </Band>
      <ViewAll href="/components" label="View all components" />
    </section>
  );
}
