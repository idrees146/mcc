import { projects } from "@/lib/projects-data";
import { FeaturedProjectCard } from "../cards/featured-project-card";
import { ProjectCard } from "../cards/project-card";

export function ProjectsGrid() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  if (!featured) return null;
  const [secondary, ...remaining] = rest;

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2">
          <FeaturedProjectCard project={featured} />
        </div>
        {secondary ? (
          <div className="lg:col-span-1">
            <ProjectCard project={secondary} />
          </div>
        ) : null}
      </div>
      {remaining.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {remaining.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
