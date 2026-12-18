import { Band, SectionHeading } from "@/components/panel";
import { BlockCards } from "@/components/registry/block-grid";
import { ViewAll } from "@/components/view-all";
import { blockMeta } from "@/registry/block-meta";
import { blockItems } from "@/registry/blocks";

const featured = ["glowing-betta", "pixel-board", "logo-cloud", "dot-temple"];

/** Four showpiece blocks with their placeholder previews. */
export function FeaturedBlocks() {
  const items = featured
    .map((slug) => blockItems.find((b) => b.slug === slug))
    .filter((b) => b !== undefined)
    .map((b) => ({
      slug: b.slug,
      name: b.name,
      description: b.description,
      category: blockMeta[b.slug]?.category ?? "Animated",
      placeholder: blockMeta[b.slug]?.placeholder ?? "text",
    }));
  return (
    <section aria-labelledby="blocks">
      <SectionHeading id="blocks">Blocks</SectionHeading>
      <Band edge="none">
        <BlockCards base="/blocks" items={items} />
      </Band>
      <ViewAll href="/blocks" label="View all blocks" />
    </section>
  );
}
