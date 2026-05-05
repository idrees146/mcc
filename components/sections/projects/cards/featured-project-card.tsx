import Image from "next/image";
import { Ruler } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/projects-data";
import { ProjectMeta } from "./project-meta";
import { ProjectLink } from "./project-link";

type FeaturedProjectCardProps = {
  project: Project;
};

export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  return (
    <article className="bg-white border border-brand-border/30 rounded-md overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width:1024px) 66vw, 100vw"
          className="object-cover"
        />
        <Badge className="absolute top-4 left-4 bg-brand-amber text-brand-amber-foreground font-heading font-bold uppercase tracking-tight">
          {project.category}
        </Badge>
      </div>
      <div className="flex flex-col gap-4 p-6 sm:p-8 -mt-8 mx-4 sm:mx-8 bg-white border border-brand-border/30 rounded-md shadow-md relative">
        <ProjectMeta location={project.location} />
        <h3 className="font-heading font-bold text-brand-navy text-2xl sm:text-3xl leading-tight">
          {project.title}
        </h3>
        <p className="text-brand-body text-sm sm:text-base leading-relaxed">
          {project.description}
        </p>
        <div className="flex items-center justify-between pt-4 mt-2 border-t border-brand-border/40">
          <div className="flex items-center gap-2 text-brand-body">
            <Ruler className="size-4 text-brand-amber" aria-hidden />
            <span className="text-sm font-medium">{project.metric}</span>
          </div>
          <ProjectLink href={`/projects/${project.slug}`} />
        </div>
      </div>
    </article>
  );
}
