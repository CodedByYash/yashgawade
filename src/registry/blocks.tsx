import { ContactDetails } from "@/components/blocks/contact-details";
import { DepartureBoard } from "@/components/blocks/departure-board";
import { EducationSection } from "@/components/blocks/education-section";
import { ExperienceSection } from "@/components/blocks/experience-section";
import { BettaTank } from "@/components/blocks/betta";
import { TempleDots, WaterfallDots } from "@/components/blocks/dot-scenes";
import { LogoCloudShowcase } from "@/components/blocks/logo-cloud";
import { TempleLandscape } from "@/components/blocks/temple-landscape";
import { Intro } from "@/components/blocks/intro";
import { ProfileHeader } from "@/components/blocks/profile-header";
import { ProjectsSection } from "@/components/blocks/projects-section";
import { StackSection } from "@/components/blocks/stack-section";
import { SiteFooter } from "@/components/site-footer";
import type { RegistryItem } from "@/registry/types";

/** Whole page sections, composed from the components. */
export const blockItems: RegistryItem[] = [
  {
    slug: "profile-header",
    name: "Profile header",
    description: "Avatar, name with verified badge and a one-line tagline.",
    files: ["src/components/blocks/profile-header.tsx", "src/data/profile.ts"],
    preview: <ProfileHeader headingAs="h2" />,
  },
  {
    slug: "contact-details",
    name: "Contact details",
    description: "Social buttons, role, location, email, live clock and a masked, copy-only phone number.",
    files: ["src/components/blocks/contact-details.tsx", "src/app/api/phone/route.ts"],
    preview: <ContactDetails />,
  },
  {
    slug: "intro",
    name: "Intro",
    description: "Time-of-day greeting followed by the introduction bullets.",
    files: ["src/components/blocks/intro.tsx"],
    preview: <Intro />,
  },
  {
    slug: "stack-section",
    tall: true,
    name: "Stack section",
    description: "Numbered groups of icon chips, fed by a typed data file.",
    files: ["src/components/blocks/stack-section.tsx", "src/data/stack.ts"],
    preview: <StackSection />,
  },
  {
    slug: "experience-section",
    tall: true,
    name: "Experience section",
    description: "Company header with a collapsible role, highlights and skill tags.",
    files: ["src/components/blocks/experience-section.tsx", "src/components/timeline-entry.tsx", "src/data/experience.ts"],
    preview: <ExperienceSection />,
  },
  {
    slug: "education-section",
    tall: true,
    name: "Education section",
    description: "Schools on a timeline with dates, stream and skills.",
    files: ["src/components/blocks/education-section.tsx", "src/data/education.ts"],
    preview: <EducationSection />,
  },
  {
    slug: "projects-section",
    tall: true,
    name: "Projects section",
    description: "Collapsible project rows; the first opens by default.",
    files: ["src/components/blocks/projects-section.tsx", "src/components/project-row.tsx", "src/data/projects.ts"],
    preview: <ProjectsSection />,
  },
  {
    slug: "pixel-board",
    name: "Pixel board",
    description: "Split-flap style board drawn as lit dots: rows scramble and settle on the next set of departures.",
    files: ["src/components/blocks/departure-board.tsx"],
    preview: <DepartureBoard />,
  },
  {
    slug: "logo-cloud",
    name: "Logo cloud",
    description: "Five ways to show your stack: a two-row drifting cloud, a single-row marquee, a bottom-to-top reveal, a left-to-right swap and a blurred flip. Marquees ease to a stop on hover.",
    files: ["src/components/blocks/logo-cloud.tsx", "src/data/stack.ts"],
    preview: <LogoCloudShowcase />,
  },
  {
    slug: "engraved-scene-ink",
    name: "Engraved scene: ink",
    description: "An engraving-style landscape in one indigo ink: a wooded hill with a pagoda, an arched wooden bridge, boats, flying birds and falling petals.",
    files: ["src/components/blocks/temple-landscape.tsx"],
    preview: <TempleLandscape palette="ink" />,
  },
  {
    slug: "engraved-scene-colour",
    name: "Engraved scene: colour",
    description: "The same landscape in woodblock colours: green forest, vermilion torii, pink blossom and a blue river.",
    files: ["src/components/blocks/temple-landscape.tsx"],
    preview: <TempleLandscape palette="color" />,
  },
  {
    slug: "glowing-betta",
    name: "Glowing betta",
    description: "A halfmoon betta in glowing dots, sampled from real footage. Its fins ripple, it drifts, and it dissolves from blue to gold to red.",
    files: ["src/components/blocks/betta.tsx", "src/components/blocks/betta-frames.ts", "src/components/blocks/dot-matrix.tsx"],
    preview: <BettaTank />,
  },
  {
    slug: "dot-temple",
    name: "Dot-matrix temple",
    description: "A front-view pagoda hall that ignites from the top down: a warm sweep of light turns each row of dots to its real colour.",
    files: ["src/components/blocks/dot-scenes.tsx", "src/components/blocks/dot-matrix.tsx"],
    preview: <TempleDots />,
  },
  {
    slug: "dot-waterfall",
    name: "Dot-matrix waterfall",
    description: "A gorge with two waterfalls, red pavilions and cherry blossom. The scene lights up from the top and the water keeps falling.",
    files: ["src/components/blocks/dot-scenes.tsx", "src/components/blocks/dot-matrix.tsx"],
    preview: <WaterfallDots />,
  },
  {
    slug: "footer",
    tall: true,
    name: "Footer",
    description: "Credits, build details with live package versions, and the pixel wordmark.",
    files: ["src/components/site-footer.tsx", "src/data/site.ts", "scripts/gen-versions.mjs"],
    preview: <SiteFooter />,
  },
];
