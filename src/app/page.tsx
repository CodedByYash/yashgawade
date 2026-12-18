import { ContactDetails } from "@/components/blocks/contact-details";
import { EducationSection } from "@/components/blocks/education-section";
import { ExperienceSection } from "@/components/blocks/experience-section";
import { Intro } from "@/components/blocks/intro";
import { LetsTalk } from "@/components/blocks/lets-talk";
import { ProfileHeader } from "@/components/blocks/profile-header";
import { ProjectsSection } from "@/components/blocks/projects-section";
import { Quote } from "@/components/blocks/quote";
import { StackSection } from "@/components/blocks/stack-section";
import { ComponentsTable } from "@/components/blocks/components-table";
import { FeaturedBlocks } from "@/components/blocks/featured-blocks";
import { LatestBlogs } from "@/components/blocks/latest-blogs";
import { Divider } from "@/components/panel";

export default async function Home() {
  return (
    <main>
      <ProfileHeader />
      <Divider />
      <ContactDetails />
      <Divider />
      <Intro />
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
