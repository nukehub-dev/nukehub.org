import { ArrowRight } from "lucide-react";
import { ProjectCard, type Project } from "./ProjectCard";

interface ProjectsGridProps {
  projects: Project[];
  totalCount?: number;
  viewAllHref?: string;
}

export function ProjectsGrid({
  projects,
  totalCount,
  viewAllHref,
}: ProjectsGridProps) {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs tracking-widest text-primary uppercase">
            Our Ecosystem
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tighter sm:text-5xl lg:text-6xl">
            Research &amp; Development
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Open-source tools powering the next generation of nuclear
            engineering — from data visualization to cloud-based simulation.
          </p>
        </div>
        {viewAllHref && totalCount && totalCount > projects.length && (
          <a
            href={viewAllHref}
            className="inline-flex items-center gap-3 border-b border-primary pb-2 text-sm font-medium hover:text-primary"
          >
            View All {totalCount} Projects <ArrowRight size={16} />
          </a>
        )}
      </div>
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
