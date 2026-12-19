import { ViewAll } from "@/components/view-all";
import { Band, SectionHeading } from "@/components/panel";
import { ProjectRow } from "@/components/project-row";
import { projects as allProjects } from "@/data/projects";

// The three strongest for a frontend / design-engineer role; the rest live on /projects.
const featured = ["stockpilot", "portfolio", "community-app"];
const projects = featured.map((slug) => allProjects.find((p) => p.slug === slug)).filter((p) => p !== undefined);

/** Three featured projects as collapsible rows; the first opens by default. */
export function ProjectsSection() {
  return (
    <section aria-labelledby="projects">
      <SectionHeading id="projects">Projects</SectionHeading>
      {projects.map((project, i) => (
        <Band
          key={project.name}
          edge="none"
          className={i < projects.length - 1 ? "border-b border-line" : undefined}
        >
          <ProjectRow project={project} />
        </Band>
      ))}
      <ViewAll href="/projects" label="View all projects" />
    </section>
  );
}
