import { ArrowUpRight, ArrowRight } from "lucide-react";
import { ReactorCanvas } from "./three/ReactorCanvas";
import type { IntegrationsData } from "@modules/home/types";

interface IntegrationsSectionProps {
  data: IntegrationsData;
  integrations: { name: string; url: string }[];
  totalCount?: number;
  viewAllHref?: string;
}

export function IntegrationsSection({
  data,
  integrations,
  totalCount,
  viewAllHref,
}: IntegrationsSectionProps) {
  return (
    <section className="relative isolate overflow-clip border-y border-foreground/10 bg-foreground/[.02]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-6 lg:min-h-[85svh] lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div className="mx-auto w-full max-w-xl">
          <span className="font-mono text-xs tracking-widest text-primary uppercase">
            {data.badge}
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tighter text-balance sm:text-5xl lg:text-6xl">
            {data.sectionTitle}
          </h2>
          <p className="mt-5 mb-9 text-lg text-muted-foreground">
            {data.sectionSubtitle}
          </p>
          <div className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
            {integrations.map(({ name, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 border-t border-foreground/15 py-4 font-medium transition-colors hover:text-primary"
              >
                {name}
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                />
              </a>
            ))}
          </div>
          {viewAllHref && totalCount && totalCount > integrations.length && (
            <a
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
              href={viewAllHref}
            >
              Explore All {totalCount} Integrations <ArrowRight size={16} />
            </a>
          )}
        </div>
        <div className="mx-auto w-full max-w-xl lg:w-[110%] lg:max-w-none lg:-translate-x-[5%]">
          <ReactorCanvas model="w7x" id="tech-canvas-anchor" />
        </div>
      </div>
    </section>
  );
}
