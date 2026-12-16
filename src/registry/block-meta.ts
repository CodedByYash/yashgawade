export type PlaceholderKind = "profile" | "contact" | "text" | "stack" | "timeline" | "projects" | "board" | "logos" | "landscape" | "footer" | "fish" | "temple" | "waterfall";
export type BlockMeta = { category: string; placeholder: PlaceholderKind };

/** Filter group and wireframe shown for each block on the Blocks page. */
export const blockMeta: Record<string, BlockMeta> = {
  "profile-header": { category: "Profile", placeholder: "profile" },
  "contact-details": { category: "Profile", placeholder: "contact" },
  intro: { category: "Profile", placeholder: "text" },
  "stack-section": { category: "Sections", placeholder: "stack" },
  "experience-section": { category: "Sections", placeholder: "timeline" },
  "education-section": { category: "Sections", placeholder: "timeline" },
  "projects-section": { category: "Sections", placeholder: "projects" },
  "pixel-board": { category: "Animated", placeholder: "board" },
  "logo-cloud": { category: "Animated", placeholder: "logos" },
  "engraved-scene-ink": { category: "Animated", placeholder: "landscape" },
  "engraved-scene-colour": { category: "Animated", placeholder: "landscape" },
  "glowing-betta": { category: "Animated", placeholder: "fish" },
  "dot-temple": { category: "Animated", placeholder: "temple" },
  "dot-waterfall": { category: "Animated", placeholder: "waterfall" },
  footer: { category: "Sections", placeholder: "footer" },
};
