import type { Metadata } from "next";
import Link from "next/link";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icon";
import { Band, Divider, SectionHeading } from "@/components/panel";
import { PageHeader } from "@/components/registry/page-header";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const study = getCaseStudy(slug);
  if (!project || !study) return {};
  return { title: `${project.name} case study`, description: study.summary };
}

const label = "font-mono text-[11px] font-medium uppercase tracking-wide text-label";
const linkClass =
  "inline-flex items-center gap-1.5 border border-dashed border-chip-line bg-chip px-2.5 py-1 font-mono text-xs font-medium transition-colors hover:border-foreground";

/** Screenshots dropped into public/projects/<slug>/ show up automatically, in file-name order. */
function screenshots(slug: string) {
  try {
    return readdirSync(join(process.cwd(), "public", "projects", slug))
      .filter((f) => /\.(png|jpe?g|webp|avif|gif)$/i.test(f))
      .sort();
  } catch {
    return [];
  }
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const study = getCaseStudy(slug);
  if (!project || !study) notFound();

  const shots = screenshots(slug);
  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];

  return (
    <main>
      <PageHeader
        back={{ href: "/projects", label: "All projects" }}
        title={project.name}
        description={study.summary}
      />
      <Band edge="both" columnClassName="grid grid-cols-2 sm:grid-cols-3">
        <div className="flex flex-col gap-1.5 px-4 py-3.5">
          <span className={label}>Role</span>
          <span className="text-sm font-medium">{study.role}</span>
        </div>
        <div className="flex flex-col gap-1.5 border-l border-line px-4 py-3.5">
          <span className={label}>Timeline</span>
          <span className="text-sm font-medium">{study.timeline}</span>
        </div>
        <div className="flex flex-col gap-2 border-t border-line px-4 py-3.5 max-sm:col-span-2 sm:border-l sm:border-t-0">
          <span className={label}>Links</span>
          <div className="flex flex-wrap gap-2">
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <Icon name="hugeicons:link-01" size={14} /> Live
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <Icon name="hugeicons:github-01" size={14} /> Source
              </a>
            )}
          </div>
        </div>
      </Band>

      {shots.length > 0 && (
        <section aria-labelledby="screens">
          <SectionHeading id="screens">Screens</SectionHeading>
          <Band edge="none" columnClassName="grid gap-4 p-4 sm:grid-cols-2">
            {shots.map((f, n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={f}
                src={`/projects/${slug}/${f}`}
                alt={`${project.name} screenshot ${n + 1}`}
                loading="lazy"
                className="w-full border border-dashed border-line"
              />
            ))}
          </Band>
          <Divider />
        </section>
      )}

      <section aria-labelledby="problem">
        <SectionHeading id="problem">Problem</SectionHeading>
        <Band edge="none" columnClassName="space-y-3 px-4 py-5 leading-7">
          {study.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Band>
      </section>
      <Divider />

      <section aria-labelledby="approach">
        <SectionHeading id="approach">How I solved it</SectionHeading>
        {study.approach.map((step, n) => (
          <Band key={step.title} edge="bottom" columnClassName="flex gap-3 px-4 py-4">
            <span className="w-6 shrink-0 pt-0.5 font-mono text-sm font-semibold text-index">
              {String(n + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-semibold">{step.title}</h3>
              <p className="mt-1 leading-7 text-muted">{step.body}</p>
            </div>
          </Band>
        ))}
      </section>
      <Divider />

      <section aria-labelledby="outcome">
        <SectionHeading id="outcome">Outcome</SectionHeading>
        <Band edge="none" columnClassName="px-4 py-5">
          <ul className="list-disc space-y-2 pl-5 leading-7 marker:text-muted">
            {study.outcome.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </Band>
      </section>
      <Divider />

      <section aria-labelledby="learned">
        <SectionHeading id="learned">What I learned</SectionHeading>
        <Band edge="none" columnClassName="px-4 py-5">
          <ul className="list-disc space-y-2 pl-5 leading-7 marker:text-muted">
            {study.learned.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </Band>
      </section>
      <Divider />

      <Band edge="both" columnClassName="flex items-center justify-between gap-4 px-4 py-4">
        <span className={label}>Next project</span>
        <Link href={`/projects/${next.slug}`} className="inline-flex items-center gap-1.5 font-medium hover:underline">
          {next.name}
          <Icon name="hugeicons:arrow-right-01" size={18} />
        </Link>
      </Band>
    </main>
  );
}
