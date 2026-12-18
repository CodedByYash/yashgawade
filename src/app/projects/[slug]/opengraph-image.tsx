import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/components/blog/og-card";
import { getCaseStudy } from "@/data/case-studies";
import { projects } from "@/data/projects";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const study = getCaseStudy(slug);
  return new ImageResponse(
    <OgCard title={project?.name ?? "Project"} kicker="Case study · Yash Gawade" footer={study?.summary ?? ""} />,
    size,
  );
}
