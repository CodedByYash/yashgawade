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

  // ---- blocks ----
  "profile-header": {
    dependencies: ["@iconify/react", "motion"],
    usage: `import { ProfileHeader } from "@/components/blocks/profile-header";

<ProfileHeader />`,
    props: [{ name: "headingAs", type: '"h1" | "h2"', default: '"h1"', description: "Heading level for the name. Use h2 when the block sits inside another page." }],
    notes: ["Name, tagline and photo come from src/data/profile.ts, so edit that file instead of the component.", "Put your own photo at public/avatar.png."],
  },
  "contact-details": {
    dependencies: ["@iconify/react", "motion"],
    usage: `import { ContactDetails } from "@/components/blocks/contact-details";

<ContactDetails />`,
    notes: ["Reads socials, role, location, email and time zone from src/data/profile.ts.", "The phone number is never in the page: the copy button fetches it from /api/phone when clicked, so copy that route too (or remove the phone row)."],
  },
  intro: {
    dependencies: ["motion"],
    usage: `import { Intro } from "@/components/blocks/intro";

<Intro />`,
    notes: ["The greeting follows the visitor's clock; the bullets come from profile.intro."],
  },
  "stack-section": {
    dependencies: ["@iconify/react", "motion"],
    usage: `import { StackSection } from "@/components/blocks/stack-section";

<StackSection />`,
    notes: ["Groups and items live in src/data/stack.ts. Each item has a name, an Iconify icon and a link to its official site."],
  },
  "experience-section": {
    dependencies: ["@iconify/react", "motion"],
    usage: `import { ExperienceSection } from "@/components/blocks/experience-section";

<ExperienceSection />`,
    notes: ["Entries live in src/data/experience.ts: role, company, dates, bullets and tags.", "Long lists show the first few with a Show all toggle."],
  },
  "education-section": {
    dependencies: ["@iconify/react", "motion"],
    usage: `import { EducationSection } from "@/components/blocks/education-section";

<EducationSection />`,
    notes: ["Entries live in src/data/education.ts."],
  },
  "projects-section": {
    dependencies: ["@iconify/react", "motion"],
    usage: `import { ProjectsSection } from "@/components/blocks/projects-section";

<ProjectsSection />`,
    notes: ["Projects live in src/data/projects.ts. Each can have a live link, an API link and a GitHub link, and the icons appear only for the links you set.", "Set defaultOpen: true on the one project that should start expanded."],
  },
  "pixel-board": {
    usage: `import { DepartureBoard } from "@/components/blocks/departure-board";

<DepartureBoard interval={4.5} />`,
    props: [
      { name: "sets", type: "Row[][]", description: "Pages of rows to cycle through; each row is a string drawn in a 5x7 dot font." },
      { name: "interval", type: "number", default: "4.5", description: "Seconds each page stays up before the rows scramble to the next." },
    ],
    notes: ["It draws on one canvas, so it stays light. Reduced motion shows the first page and stops."],
  },
  "logo-cloud": {
    dependencies: ["motion", "@iconify/react"],
    usage: `import { LogoCloud, LogoMarquee, LogoReveal, LogoSwap, LogoFlip } from "@/components/blocks/logo-cloud";

<LogoCloud />      {/* two drifting rows */}
<LogoMarquee />    {/* one row */}
<LogoReveal />     {/* bottom-to-top reveal, 0.1s apart */}`,
    notes: ["Logos come from src/data/stack.ts.", "The marquees ease to a stop on hover or focus and pick up again when the pointer leaves."],
  },
  "engraved-scene-ink": {
    dependencies: ["motion"],
    usage: `import { TempleLandscape } from "@/components/blocks/temple-landscape";

<TempleLandscape palette="ink" />`,
    props: [
      { name: "palette", type: '"ink" | "color"', default: '"ink"', description: "One indigo ink on paper, or woodblock colours." },
      { name: "animated", type: "boolean", default: "true", description: "Turn off the reveal, boats, birds and petals." },
    ],
    notes: ["It is pure SVG and follows light and dark mode through light-dark() colour variables."],
  },
  "engraved-scene-colour": {
    dependencies: ["motion"],
    usage: `import { TempleLandscape } from "@/components/blocks/temple-landscape";

<TempleLandscape palette="color" />`,
    props: [
      { name: "palette", type: '"ink" | "color"', default: '"ink"', description: "Pick color for the woodblock palette." },
      { name: "animated", type: "boolean", default: "true", description: "Turn off the reveal, boats, birds and petals." },
    ],
  },
  "glowing-betta": {
    dependencies: ["motion"],
    usage: `import { BettaTank } from "@/components/blocks/betta";

<BettaTank />`,
    notes: ["betta-frames.ts holds the sampled dot frames; dot-matrix.tsx is the canvas that draws them, and you can reuse it for any picture.", "Click the canvas to replay the reveal; the swatches switch fish."],
  },
  "dot-temple": {
    dependencies: ["motion"],
    usage: `import { TempleDots } from "@/components/blocks/dot-scenes";

<TempleDots />`,
    notes: ["The picture is painted on a 64x64 canvas in code, then drawn as dots by DotMatrix.", "Click it to replay the top-down reveal."],
  },
  "dot-waterfall": {
    dependencies: ["motion"],
    usage: `import { WaterfallDots } from "@/components/blocks/dot-scenes";

<WaterfallDots />`,
    notes: ["The waterfalls are redrawn every frame, so the water keeps falling after the reveal."],
  },
  footer: {
    dependencies: ["motion", "@iconify/react"],
    usage: `import { SiteFooter } from "@/components/site-footer";

<SiteFooter />`,
    notes: ["Links, stack versions and credits come from src/data/site.ts and src/data/profile.ts."],
  },
};
