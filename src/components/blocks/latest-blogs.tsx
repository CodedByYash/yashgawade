import { PostCard } from "@/components/blog/post-card";
import { TagLinks } from "@/components/blog/post-links";
import { Band, Divider, SectionHeading } from "@/components/panel";
import { ViewAll } from "@/components/view-all";
import { formatDate, getPosts } from "@/lib/blogs";

/** The four newest posts. Renders nothing until at least three posts are published. */
export async function LatestBlogs() {
  const all = await getPosts();
  // A single post looks unfinished here; the section appears once there are three.
  if (all.length < 3) return null;
  const posts = all.slice(0, 4);
  return (
    <>
    <section aria-labelledby="latest-blogs">
      <SectionHeading id="latest-blogs">Blogs</SectionHeading>
      <Band edge="none" columnClassName="p-4">
        <ul className="grid gap-4 sm:grid-cols-2">
          {posts.map(({ slug, meta, minutes }, index) => (
            <PostCard
              key={slug}
              slug={slug}
              index={index}
              title={meta.title}
              date={meta.date}
              dateLabel={formatDate(meta.date)}
              minutes={minutes}
              cover={meta.cover}
              art={meta.art}
              draft={meta.draft}
            >
              <TagLinks tags={meta.tags} tagClassName="border-tag-line-first" className="gap-2" />
            </PostCard>
          ))}
        </ul>
      </Band>
      <ViewAll href="/blogs" label="View all blogs" />
    </section>
    <Divider />
    </>
  );
}
