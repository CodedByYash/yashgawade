import { SectionHeading } from "@/components/panel";
import { ComponentGrid } from "@/components/registry/registry-list";
import { ViewAll } from "@/components/view-all";
import { componentItems } from "@/registry/components";

// The four most useful to other developers: copyable code, a terminal, a log and prompts.
const featured = ["code-tabs", "terminal-and-flow", "trace-log", "prompt"];

/** Four component cards from the Components page. */
export function ComponentsTable() {
  const items = featured.map((slug) => componentItems.find((c) => c.slug === slug)).filter((c) => c !== undefined);
  return (
    <section aria-labelledby="components">
      <SectionHeading id="components">Components</SectionHeading>
      <ComponentGrid base="/components" items={items} />
      <ViewAll href="/components" label="View all components" />
    </section>
  );
}
