import type { Metadata } from "next";
import { LetsTalk } from "@/components/blocks/lets-talk";
import { Divider } from "@/components/panel";
import { PageHeader } from "@/components/registry/page-header";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Tell me what you think of the site, what works and what doesn't.",
};

export default function FeedbackPage() {
  return (
    <main>
      <PageHeader title="Feedback" description="What works, what doesn't, or just say hi. It goes straight to my inbox." />
      <Divider />
      <LetsTalk />
    </main>
  );
}
