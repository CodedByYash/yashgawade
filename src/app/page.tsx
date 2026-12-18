import { ContactDetails } from "@/components/blocks/contact-details";
import { EducationSection } from "@/components/blocks/education-section";
import { ExperienceSection } from "@/components/blocks/experience-section";
import { Intro } from "@/components/blocks/intro";
import { LetsTalk } from "@/components/blocks/lets-talk";
import { ProfileHeader } from "@/components/blocks/profile-header";
import { ProjectsSection } from "@/components/blocks/projects-section";
import { Quote } from "@/components/blocks/quote";
import { StackSection } from "@/components/blocks/stack-section";
import { ContributionGraph } from "@/components/blocks/contribution-graph";
import { ComponentsTable } from "@/components/blocks/components-table";
import { FeaturedBlocks } from "@/components/blocks/featured-blocks";
import { LatestBlogs } from "@/components/blocks/latest-blogs";
import { WalkingSprite } from "@/components/blocks/walking-sprite";
import { Band, Divider } from "@/components/panel";

export default async function Home() {
  return (
    <main>
      <ProfileHeader />
      <Band edge="none">
        <WalkingSprite />
      </Band>
      <Divider />
      <ContactDetails />
      <Divider />
      <Intro />
      <ContributionGraph />
      <StackSection />
      <Divider />
      <ExperienceSection />
      <Divider />
      <EducationSection />
      <Divider />
      <ProjectsSection />
      <Divider />
      <ComponentsTable />
      <Divider />
      <FeaturedBlocks />
      <Divider />
      <LatestBlogs />
      <LetsTalk />
      <Quote />
    </main>
  );
}
