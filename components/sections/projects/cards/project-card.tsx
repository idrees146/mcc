import Image from "next/image";
import type { Project } from "@/lib/projects-data";
import { ProjectMeta } from "./project-meta";
import { ProjectLink } from "./project-link";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group bg-white border border-brand-border/30 rounded-md overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-3 p-6 flex-1">
        <ProjectMeta location={project.location} size="sm" />
        <h3 className="font-heading font-bold text-brand-navy text-lg sm:text-xl leading-tight line-clamp-2">
          {project.title}
        </h3>
        <p className="text-brand-body text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>
        <ProjectLink
          href={`/projects/${project.slug}`}
          className="mt-auto pt-3"
        />
      </div>
    </article>
  );
}
