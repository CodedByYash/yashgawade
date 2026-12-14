import { Band } from "@/components/panel";
import { BlockGrid } from "@/components/registry/block-grid";
import { ComponentCard } from "@/components/registry/component-card";
import { blockMeta } from "@/registry/block-meta";
import type { RegistryItem } from "@/registry/types";

/*
 * Cards draw a bottom border each; the wrapper is pulled down 1px and clipped
 * so the last row's border never doubles up with the band's own bottom line.
 */

/** Two-column grid of component cards; each whole card links to its page. */
export function ComponentGrid({ base, items }: { base: string; items: RegistryItem[] }) {
  return (
    <Band edge="none" columnClassName="overflow-hidden">
      <div className="-mb-px grid sm:grid-cols-2">
        {items.map((item, i) => (
          <ComponentCard key={item.slug} href={`${base}/${item.slug}`} name={item.name} description={item.description} index={i}>
            {item.preview}
          </ComponentCard>
        ))}
      </div>
    </Band>
  );
}

/** Filterable grid of block cards with wireframe thumbnails (Blocks page). */
export function BlockList({ base, items }: { base: string; items: RegistryItem[] }) {
  const cards = items.map((item) => ({
    slug: item.slug,
    name: item.name,
    description: item.description,
    category: blockMeta[item.slug]?.category ?? "Sections",
    placeholder: blockMeta[item.slug]?.placeholder ?? "text",
    preview: item.preview,
  }));
  return (
    <Band edge="none" columnClassName="overflow-hidden">
      <BlockGrid base={base} items={cards} />
    </Band>
  );
}
