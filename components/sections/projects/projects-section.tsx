import { Container } from "@/components/layout/container";
import { ProjectFilter } from "./filter/project-filter";
import { ProjectsGrid } from "./grid/projects-grid";
import { LoadMore } from "./load-more";

export function ProjectsSection() {
  return (
    <section className="bg-brand-surface py-16 lg:py-24">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <ProjectFilter />
        <ProjectsGrid />
        <LoadMore />
      </Container>
    </section>
  );
}
