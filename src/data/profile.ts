import type { IconName } from "@/lib/icons.generated";

export const profile = {
  name: "Yash Gawade",
  tagline: "Frontend developer and design engineer from Pune.",
  taglines: ["Frontend developer and design engineer from Pune."],
  role: "Frontend Developer & Design Engineer",
  location: "Pune, India",
  email: "gawadeyash0@gmail.com",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  avatar: "/avatar.png",
  site: "yashgawade.com",
  summary:
    "Frontend developer and design engineer based in Pune, India.",
  intro: [
    "I’m Yash Gawade, a frontend developer and design engineer in Pune. I build interfaces in React and Next.js, and I design them in Figma first.",
    "Recently I built StockPilot, a multi-warehouse inventory system with an MCP server that lets an AI assistant run it, and this site, which ships its own library of components and blocks with their source.",
    "I graduated in AI & Data Science in 2025 and interned on AWS cloud projects. I’m looking for a frontend or design engineering role.",
  ],
} as const;

export type SocialLink = {
  label: string;
  href: string;
  icon: IconName;
  /** Link to a page on this site: opens in the same tab. */
  internal?: boolean;
  /** Not a link: a small status badge drawn in the same box (e.g. "Open to work"). */
  status?: boolean;
};

export const socials: SocialLink[] = [
  { label: "X (Twitter)", href: "https://x.com/Y_ash_tweets", icon: "hugeicons:new-twitter" },
  { label: "GitHub", href: "https://github.com/CodedByYash", icon: "akar-icons:github-fill" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yash-gawade-1b4560250", icon: "akar-icons:linkedin-box-fill" },
  { label: "Discord", href: "https://discord.com/users/1073254491157172225", icon: "hugeicons:discord" },
  { label: "YouTube", href: "https://www.youtube.com/@Y_ash_yt", icon: "akar-icons:youtube-fill" },
];

export const nav = [
  { label: "Components", href: "/components" },
  { label: "Blocks", href: "/blocks" },
  { label: "Blogs", href: "/blogs" },
] as const;
