import { ArrowUpRight } from "lucide-react";
import { useState, useMemo } from "react";
import { SearchInput } from "@components/ui/SearchInput";
import { GitHubStatsOverlay } from "@components/shared/GitHubStatsOverlay";
import { ThemedImage } from "@modules/projects/components/shared/ThemedImage";

export interface Project {
  title: string;
  description: string;
  url: string;
  source: string;
  slug: string;
  githubRepo?: string;
  newpage?: boolean;
  image?: string;
  imageDark?: string;
  tags?: string[];
}

interface ProjectsFilterGridProps {
  projects: Project[];
}

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // Extract all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    projects.forEach((p) => p.tags?.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, [projects]);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        !searchQuery ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags?.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase()),
        );

      const matchesTag = !activeTag || project.tags?.includes(activeTag);

      return matchesSearch && matchesTag;
    });
  }, [projects, searchQuery, activeTag]);
  return (
    <section aria-label="Project directory">
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <SearchInput
          aria-label="Search projects"
          className="w-full sm:w-72"
          placeholder="Search projects"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery("")}
        />
        <select
          aria-label="Filter by tag"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
          value={activeTag ?? ""}
          onChange={(e) => setActiveTag(e.target.value || null)}
        >
          <option value="">All tags</option>
          {allTags.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {(searchQuery || activeTag) && (
          <button
            className="text-sm underline underline-offset-4"
            onClick={() => {
              setSearchQuery("");
              setActiveTag(null);
            }}
          >
            Clear filters
          </button>
        )}
        <span role="status" className="ml-auto text-sm text-muted-foreground">
          {filteredProjects.length} of {projects.length} projects
        </span>
      </div>
      {!filteredProjects.length && (
        <p className="py-12 text-center">
          No matching projects. Try a different search or filter.
        </p>
      )}
      <div className="grid gap-x-9 gap-y-14 md:grid-cols-2">
        {filteredProjects.map((project) => {
          const external = project.slug.startsWith("http");
          const newTab = external && project.newpage;
          return (
            <article key={project.slug} className="relative">
              <a
                className="group block"
                href={project.slug}
                target={newTab ? "_blank" : undefined}
                rel={newTab ? "noopener noreferrer" : undefined}
              >
                <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg border border-foreground/15 bg-muted/50">
                  {project.image && (
                    <ThemedImage
                      lightSrc={project.image}
                      darkSrc={project.imageDark}
                      alt=""
                      className={
                        project.image.endsWith(".svg")
                          ? "size-28 object-contain"
                          : "w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.02]"
                      }
                    />
                  )}
                  <GitHubStatsOverlay githubRepo={project.githubRepo} />
                </div>
                <h2 className="mt-5 flex items-center justify-between text-3xl font-semibold tracking-tighter group-hover:underline">
                  {project.title}
                  <ArrowUpRight size={22} />
                </h2>
              </a>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-xs font-medium">
                {project.source && (
                  <a
                    href={project.source}
                    className="underline underline-offset-4"
                  >
                    Source code
                  </a>
                )}
                {project.tags?.map((tag) => (
                  <button
                    key={tag}
                    aria-pressed={activeTag === tag}
                    className="text-muted-foreground hover:underline aria-pressed:text-foreground aria-pressed:underline"
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
