import type { Metadata } from "next";
import { CTA } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { Container, PageHero } from "@/components/ui";
import { aiProjects, projects, webProjects } from "@/lib/data";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <main>
      <PageHero crumb="Work" title="Work" text="Integrations, AI and web projects, each labeled with where it stands." />
      <Container className="pb-24 pt-14">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-x-10 gap-y-12">
          {[...projects, ...aiProjects, ...webProjects].map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </Container>
      <CTA />
    </main>
  );
}
