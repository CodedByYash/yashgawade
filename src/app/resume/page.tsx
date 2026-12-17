import type { Metadata } from "next";
import { Icon } from "@/components/icon";
import { Band, Divider } from "@/components/panel";
import { PageHeader } from "@/components/registry/page-header";

export const metadata: Metadata = {
  title: "Resume",
  description: "One-page resumes for full-stack, frontend and design engineer roles.",
};

const versions = [
  {
    role: "Full-stack developer",
    note: "React, Next.js, Node.js, databases, MCP servers and AWS.",
    file: "/Yash_Gawade_Resume.pdf",
    name: "Yash_Gawade_Resume.pdf",
  },
  {
    role: "Frontend developer",
    note: "Interfaces, motion, theming and component libraries first.",
    file: "/Yash_Gawade_Resume_Frontend.pdf",
    name: "Yash_Gawade_Resume_Frontend.pdf",
  },
  {
    role: "Design engineer",
    note: "Figma to code: design systems, motion and polished UI.",
    file: "/Yash_Gawade_Resume_Design_Engineer.pdf",
    name: "Yash_Gawade_Resume_Design_Engineer.pdf",
  },
];

export default function ResumePage() {
  return (
    <main>
      <PageHeader
        title="Resume"
        description="Pick the version closest to the role. Each is one page. For a phone number, email me and I'll share it."
      />
      <Divider />
      <Band edge="none" columnClassName="grid gap-4 p-4 sm:grid-cols-3">
        {versions.map((v) => (
          <a
            key={v.file}
            href={v.file}
            download={v.name}
            className="group flex flex-col gap-3 border border-dashed border-line p-4 transition-colors hover:bg-chip"
          >
            <h2 className="text-lg font-semibold leading-snug">{v.role}</h2>
            <p className="text-sm leading-6 text-muted">{v.note}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-2 font-mono text-xs font-medium text-nav-muted group-hover:text-foreground">
              <Icon name="hugeicons:download-04" size={16} />
              Download PDF
            </span>
          </a>
        ))}
      </Band>
    </main>
  );
}
