import { useRef } from "react";
import { usePrefersReducedMotion } from "@lib/usePrefersReducedMotion";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@components/ui/BrandIcon";
import { GitHubStatsOverlay } from "@components/shared/GitHubStatsOverlay";
import { ThemedImage } from "@modules/projects/components/shared/ThemedImage";

export interface Project {
  title: string;
  description: string;
  href: string;
  url: string;
  source: string;
  githubRepo?: string;
  newpage?: boolean;
  image?: string;
  imageDark?: string;
  tags?: string[];
}

export function ProjectCard({ project }: { project: Project }) {
  const panel = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: panel,
    offset: ["start end", "center center"],
  });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.14, 1]);

  return (
    <article ref={panel} className="group relative flex flex-col gap-5">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-foreground/10 bg-muted">
        {project.image && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ scale: reduced ? 1 : zoom }}
          >
            <ThemedImage
              lightSrc={project.image}
              darkSrc={project.imageDark}
              alt=""
              className="size-full object-cover"
              loading="lazy"
            />
          </motion.div>
        )}
        <GitHubStatsOverlay githubRepo={project.githubRepo} />
      </div>
      <div>
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          <a
            className="inline-flex items-center gap-2 after:absolute after:inset-0 hover:text-primary"
            href={project.href}
            target={project.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            {project.title}
            <ArrowUpRight
              size={20}
              className="text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {project.description}
        </p>
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-foreground/10 pt-4">
        <span className="mr-auto font-mono text-xs text-muted-foreground">
          {project.tags?.join(" · ")}
        </span>{" "}
        <a
          href={project.url}
          target={project.newpage ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="relative inline-flex items-center gap-1 text-sm font-medium hover:text-primary"
        >
          Try <ArrowUpRight size={16} />
        </a>
        <a
          href={project.source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code`}
          className="relative text-muted-foreground hover:text-primary"
        >
          <BrandIcon name="github" size={18} />
        </a>
      </div>
    </article>
  );
}
