export type PlaceholderKind = "profile" | "contact" | "text" | "stack" | "timeline" | "projects" | "board" | "logos" | "landscape" | "footer";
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
  "departure-board": { category: "Animated", placeholder: "board" },
  "logo-cloud": { category: "Animated", placeholder: "logos" },
  "temple-landscape-ink": { category: "Animated", placeholder: "landscape" },
  "temple-landscape-color": { category: "Animated", placeholder: "landscape" },
  footer: { category: "Sections", placeholder: "footer" },
};
