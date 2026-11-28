import Link from "next/link";
import Hero from "./components/home/Hero";
import WhatIDo from "./components/home/WhatIDo";
import HowIWork from "./components/home/HowIWork";
import ProjectCard from "./components/projects/ProjectCard";
import PostList from "./components/blog/PostList";
import ContactPanel from "./components/ContactPanel";
import JsonLd from "./components/JsonLd";
import { projects } from "./components/projects/projects";
import { getPosts } from "@/lib/blog";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({ description: site.description, path: "/" });

// the real client project leads; the rest follow in list order
const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => Number(b.slug === "medical-clinic-pos") - Number(a.slug === "medical-clinic-pos"));

const HomePage = async () => {
  // drafts never count here, so the section stays hidden until a real post is published
  const posts = (await getPosts()).filter((p) => !p.draft).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${site.url}/#profile`,
              url: site.url,
              name: `${site.name} · ${site.role}`,
              mainEntity: { "@id": `${site.url}/#person` },
            },
            {
              "@type": "Person",
              "@id": `${site.url}/#person`,
              name: site.name,
              alternateName: site.handle,
              url: site.url,
              jobTitle: site.role,
              email: `mailto:${site.email}`,
              address: { "@type": "PostalAddress", addressLocality: "Bangkok", addressCountry: "TH" },
              alumniOf: { "@type": "CollegeOrUniversity", name: site.school },
              knowsAbout: ["Back-end development", "System design", "TypeScript", "Node.js", "NestJS", "React", "PostgreSQL", "Redis"],
              sameAs: [site.github, site.linkedin, site.leetcode],
            },
            {
              "@type": "WebSite",
              "@id": `${site.url}/#website`,
              url: site.url,
              name: site.name,
              author: { "@id": `${site.url}/#person` },
            },
          ],
        }}
      />
      <Hero />
      <WhatIDo />

      <section>
        <div className="section-head">
          <div>
            <h2>Selected projects</h2>
            <p>A real client system first, then what I&apos;ve built to go deeper.</p>
          </div>
          <Link className="btn btn-outline btn-sm" href="/projects">
            View all {projects.length}
          </Link>
        </div>
        <div className="grid-2 boxed">
          {featured.map((project) => (
            <ProjectCard key={project.slug} {...project} simple />
          ))}
        </div>
      </section>

      <HowIWork />

      {posts.length > 0 && (
        <section>
          <div className="section-head">
            <div>
              <h2>Latest writing</h2>
              <p>Notes on back-end engineering and system design.</p>
            </div>
            <Link className="btn btn-outline btn-sm" href="/blog">
              All posts
            </Link>
          </div>
          <PostList posts={posts} />
        </section>
      )}

      <section>
        <ContactPanel />
      </section>
    </>
  );
};

export default HomePage;
