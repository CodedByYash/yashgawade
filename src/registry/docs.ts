/** Usage details for each component page: install notes, an example and the props table. */
export type Prop = { name: string; type: string; default?: string; description: string };
export type ComponentDocs = {
  /** npm packages the component needs, beyond React and Next.js. */
  dependencies?: string[];
  usage: string;
  props?: Prop[];
  notes?: string[];
};

const children: Prop = { name: "children", type: "ReactNode", description: "Content shown inside." };
const className: Prop = { name: "className", type: "string", description: "Extra classes merged onto the root element." };

export const docs: Record<string, ComponentDocs> = {
  tag: {
    dependencies: ["clsx", "tailwind-merge"],
    usage: `import { Tag } from "@/components/chips";

<ul className="flex flex-wrap gap-2.5">
  <Tag>Next.js</Tag>
  <Tag>TypeScript</Tag>
</ul>`,
    props: [children, className],
    notes: ["Renders an <li>, so wrap tags in a <ul>.", "Use TagList to render a whole string array at once."],
  },
  "icon-chip": {
    dependencies: ["@iconify/react"],
    usage: `import { IconChip } from "@/components/chips";

<IconChip icon="hugeicons:react" href="https://react.dev">
  React
</IconChip>`,
    props: [
      { name: "icon", type: "IconName", description: "Iconify name, such as hugeicons:react." },
      { name: "monochrome", type: "boolean", default: "false", description: "Draws the icon in the text colour instead of its brand colours." },
      { name: "href", type: "string", description: "Makes the chip a link that opens in a new tab." },
      children,
    ],
  },
  "icon-box": {
    dependencies: ["@iconify/react", "motion"],
    usage: `import { IconBox } from "@/components/chips";

<IconBox icon="hugeicons:location-01" index={1} />`,
    props: [
      { name: "icon", type: "IconName", description: "Iconify name for the glyph." },
      { name: "index", type: "number", default: "0", description: "Position in a stack; offsets the shine so neighbours sweep one after another." },
    ],
  },
  "expandable-tags": {
    dependencies: ["motion"],
    usage: `import { ExpandableTags } from "@/components/tag-list";

<ExpandableTags items={["AWS", "S3", "RDS", "Kinesis"]} limit={2} />`,
    props: [
      { name: "items", type: "string[]", description: "Every tag to show." },
      { name: "limit", type: "number", default: "8", description: "How many tags are visible before the “+N more” toggle." },
      { name: "offset", type: "number", default: "0", description: "Delay offset for the entrance animation, in tags." },
      className,
    ],
    notes: ["The toggle is a real button with aria-expanded and aria-controls."],
  },
  "dashed-panel": {
    usage: `import { Band } from "@/components/panel";

<Band edge="both" columnClassName="px-4 py-6">
  Content between the dashed rails.
</Band>`,
    props: [
      { name: "edge", type: '"top" | "bottom" | "both" | "none"', default: '"bottom"', description: "Which horizontal rules to draw across the full width." },
      { name: "columnClassName", type: "string", description: "Classes for the 780px column between the rails." },
      { name: "as", type: "ElementType", default: '"div"', description: "Element to render, such as section or header." },
      className,
    ],
  },
  "hatched-divider": {
    usage: `import { Divider } from "@/components/panel";

<Divider />`,
    notes: ["The hatch pattern lives in globals.css, so copy that rule along with the component."],
  },
  "section-heading": {
    dependencies: ["motion"],
    usage: `import { SectionHeading } from "@/components/panel";

<SectionHeading id="stack">Stack</SectionHeading>`,
    props: [
      { name: "id", type: "string", description: "Anchor id for links and the table of contents." },
      { name: "children", type: "ReactNode", description: "Title. Plain strings animate in letter by letter." },
    ],
  },
  disclosure: {
    dependencies: ["motion"],
    usage: `import { Collapse, useDisclosure } from "@/components/disclosure";

const { open, panelId, triggerProps } = useDisclosure();

<button {...triggerProps}>Details</button>
<Collapse open={open} id={panelId}>Hidden content</Collapse>`,
    props: [
      { name: "useDisclosure(defaultOpen)", type: "boolean", default: "false", description: "Hook. Returns open, panelId and triggerProps with the ARIA attributes." },
      { name: "open", type: "boolean", description: "Collapse: whether the panel is expanded." },
      { name: "id", type: "string", description: "Collapse: must match the trigger's aria-controls." },
    ],
  },
  "timeline-rail": {
    dependencies: ["motion"],
    usage: `import { MetaRow, TimelineRail } from "@/components/timeline";

<TimelineRail icon="hugeicons:cloud" />
<MetaRow items={["Internship", "3 Months"]} />`,
    props: [
      { name: "icon", type: "IconName", description: "TimelineRail: glyph inside the box." },
      { name: "open", type: "boolean", default: "true", description: "TimelineRail: draws the connector line below the box." },
      { name: "items", type: "string[]", description: "MetaRow: values joined by dashed separators." },
    ],
  },
  "pixel-grid": {
    dependencies: ["motion"],
    usage: `import { Logo } from "@/components/pixel-grid";
import { Wordmark } from "@/components/wordmark";

<Logo />
<Wordmark className="w-full max-w-72" />`,
    props: [
      { name: "rows", type: "string[]", description: "Grid: one string per row, 1 for a lit cell and 0 for empty." },
      { name: "cell / gap", type: "number", description: "Grid: cell size and gap in SVG units." },
      { name: "fill", type: "string", description: "Grid: fill colour, usually a CSS variable." },
      className,
    ],
    notes: ["Everything draws as one SVG, so the cursor ripple costs a few hundred rects, not DOM trees."],
  },
  "social-buttons": {
    dependencies: ["motion", "@iconify/react"],
    usage: `import { SocialButtons } from "@/components/social-links";

<SocialButtons items={[{ label: "GitHub", href: "https://github.com/you", icon: "hugeicons:github" }]} />`,
    props: [{ name: "items", type: "SocialLink[]", description: "Each item has label, href and icon. An href of # renders an inert, dimmed icon." }],
  },
  "live-clock": {
    usage: `import { Greeting, LiveClock } from "@/components/live";

<Greeting />
<LiveClock timeZone="Asia/Kolkata" label="IST" />`,
    props: [
      { name: "timeZone", type: "string", description: "LiveClock: IANA time zone to display." },
      { name: "label", type: "string", description: "LiveClock: short label shown in brackets." },
    ],
    notes: ["Greeting follows the visitor's clock; LiveClock always shows the time zone you give it.", "Server output is a placeholder, so there is no hydration mismatch."],
  },
  callout: {
    dependencies: ["motion"],
    usage: `import { Callout } from "@/components/blog/callout";

<Callout type="tip" title="Small steps">
  Change one thing at a time.
</Callout>`,
    props: [
      { name: "type", type: '"note" | "tip" | "warning"', default: '"note"', description: "Picks the colour, icon and default title." },
      { name: "title", type: "string", description: "Overrides the default title." },
      children,
    ],
    notes: ["In MDX it is registered in mdx-components, so you can use it without an import."],
  },
  prompt: {
    usage: `import { Prompt } from "@/components/blog/prompt";
import { Compare } from "@/components/blog/parts";

<Prompt title="System prompt">{\`You are a careful reviewer.\`}</Prompt>
<Compare before="Write something." after="Write a 3-sentence summary." />`,
    props: [
      { name: "title", type: "string", default: '"Prompt"', description: "Prompt: label above the text." },
      { name: "children", type: "string", description: "Prompt: the text, copied as shown." },
      { name: "before / after", type: "string", description: "Compare: the two versions." },
      { name: "beforeLabel / afterLabel", type: "string", description: "Compare: override the Before and After captions." },
    ],
  },
  "prompt-anatomy": {
    usage: `import { PromptAnatomy } from "@/components/blog/prompt-anatomy";

<PromptAnatomy parts={[{ label: "Role", text: "You are a reviewer." }]} />`,
    props: [
      { name: "parts", type: "{ label: string; text: string }[]", description: "Segments in order. Each gets its own hue." },
      { name: "title", type: "string", default: '"Anatomy of a prompt"', description: "Caption above the block." },
    ],
    notes: ["Copy gives plain labelled text, with no colours or markup."],
  },
  "trace-log": {
    usage: `import { TraceLog } from "@/components/blog/trace-log";

<TraceLog events={[{ step: 1, kind: "tool", label: "read_file ok" }]} />`,
    props: [
      { name: "events", type: "TraceEvent[]", description: "step, kind (model, tool, denied, error, verify, final), label and optional detail." },
      { name: "title", type: "string", default: '"Execution trace"', description: "Caption above the timeline." },
    ],
  },
  "terminal-and-flow": {
    usage: `import { Flow, Terminal } from "@/components/blog/parts";

<Terminal title="Setup">{"$ npm install"}</Terminal>
<Flow steps={["Prompt", "Model", "Result"]} loop="Repeat" />`,
    props: [
      { name: "title", type: "string", default: '"Terminal"', description: "Terminal: caption." },
      { name: "steps", type: "string[]", description: "Flow: boxes in order." },
      { name: "loop", type: "string", description: "Flow: label for the arrow that loops back." },
      { name: "caption", type: "string", description: "Flow: text under the diagram." },
    ],
  },
  "code-tabs": {
    usage: `import { CodeTabs } from "@/components/blog/code-tabs";

<CodeTabs labels={["JSON", "TypeScript"]}>
  {/* one code block per label, in the same order */}
</CodeTabs>`,
    props: [
      { name: "labels", type: "string[]", description: "Tab names, matching the children in order." },
      children,
    ],
    notes: ["Arrow keys, Home and End move between tabs.", "Long blocks inside start as a short window; switching tabs measures them again."],
  },
  "repo-card": {
    usage: `import { Details, RepoCard } from "@/components/blog/parts";

<RepoCard repo="owner/name" description="What it does." />
<Details summary="Full log">Long output.</Details>`,
    props: [
      { name: "repo", type: "string", description: "RepoCard: owner/name, linked to GitHub." },
      { name: "description", type: "string", description: "RepoCard: one line under the name." },
      { name: "summary", type: "string", description: "Details: the clickable heading." },
    ],
  },
};
