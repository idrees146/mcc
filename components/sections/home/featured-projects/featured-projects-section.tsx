import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/_shared/section-heading";
import { ProjectCard } from "@/components/sections/projects/cards/project-card";
import { projects } from "@/lib/projects-data";

export function FeaturedProjectsSection() {
  const featured = projects.slice(0, 3);

  return (
    <section className="bg-brand-surface-2 py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-14">
          <SectionHeading
            eyebrow="Selected Work"
            title={
              <>
                Recent Projects
                <br />
                <span className="text-brand-amber">Across Islamabad.</span>
              </>
            }
            description="A snapshot of structures and roads delivered for commercial, residential, and civic clients."
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 self-start sm:self-end font-heading font-bold uppercase tracking-tight text-sm text-brand-navy hover:text-brand-amber transition-colors whitespace-nowrap"
          >
            View All Projects
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
