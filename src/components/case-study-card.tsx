import Link from "next/link";
import { Icon } from "@/components/icon";
import type { CaseStudy } from "@/data/case-studies";
import type { Project } from "@/data/projects";

// Same look as chips.tsx `tagClass`, repeated because that file is a client module.
const tag =
  "flex items-center justify-center border border-dashed border-tag-line bg-tag px-2 py-0.5 text-xs font-semibold leading-[1.8] text-tag-text";

/** A project on the /projects list. The whole card links to its case study. */
export function CaseStudyCard({ project, study, index }: { project: Project; study: CaseStudy; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex flex-col gap-3 border border-dashed border-line p-4 transition-colors hover:bg-chip"
    >
      <div className="flex items-center justify-between font-mono text-xs text-label">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{study.timeline}</span>
      </div>
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold leading-snug">{project.name}</h2>
        <Icon
          name="hugeicons:arrow-right-01"
          size={20}
          className="mt-0.5 shrink-0 text-nav-muted transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
        />
      </div>
      <p className="text-sm leading-6 text-muted">{study.summary}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {(project.tags ?? []).slice(0, 5).map((t) => (
          <li key={t} className={tag}>
            {t}
          </li>
        ))}
      </ul>
    </Link>
  );
}
