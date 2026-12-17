import type { Metadata } from "next";
import { CaseStudyCard } from "@/components/case-study-card";
import { Band, Divider } from "@/components/panel";
import { PageHeader } from "@/components/registry/page-header";
import { caseStudies } from "@/data/case-studies";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "What I built, the problem each project solves, how I approached it and what came out of it.",
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        title="Projects"
        description="Each project as a short case study: the problem, how I solved it, and the outcome."
      />
      <Divider />
      <Band edge="none" columnClassName="grid gap-4 p-4 sm:grid-cols-2">
        {projects.map((project, i) => {
          const study = caseStudies.find((c) => c.slug === project.slug);
          return study ? <CaseStudyCard key={project.slug} project={project} study={study} index={i} /> : null;
        })}
      </Band>
    </main>
  );
}
