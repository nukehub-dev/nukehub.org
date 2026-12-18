"use client";

import { ArrowRight, ExternalLink } from "lucide-react";
import { Image } from "@components/ui/Image";
import type { Sponsor } from "@modules/home/types/sponsor";
import { MotionCanvas } from "./three/MotionCanvas";

interface InstitutionsSectionProps {
  badge: {
    text: string;
    showLiveDot?: boolean;
  };
  title: string;
  subtitle: string;
  sponsors: Sponsor[];
}

const TIER_ORDER = ["platinum", "gold", "silver", "bronze"];
const TIER_LABELS: Record<string, string> = {
  platinum: "Platinum",
  gold: "Gold",
  silver: "Silver",
  bronze: "Bronze",
};

// ------------------------------------------------------------------
// Marquee row for many items
// ------------------------------------------------------------------
function MarqueeRow({
  sponsors,
  speed = 35,
}: {
  sponsors: Sponsor[];
  speed?: number;
}) {
  const items = [...sponsors, ...sponsors, ...sponsors];

  return (
    <div className="group/marquee relative overflow-hidden py-3 sm:py-4">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-background to-transparent" />

      <div
        className="flex gap-4 sm:gap-8 items-center group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused] motion-reduce:!animate-none"
        style={{
          animationName: "marquee-scroll",
          animationDuration: `${speed}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          width: "max-content",
        }}
      >
        {items.map((sponsor, i) => (
          <a
            key={`${sponsor.name}-${i}`}
            href={sponsor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex-shrink-0 flex items-center gap-2 sm:gap-3 rounded-lg sm:rounded-xl border border-border/40 bg-card/60 backdrop-blur-sm px-3 py-2 sm:px-5 sm:py-3 transition-all duration-300 hover:border-primary/30 hover:bg-card hover:shadow-md hover:shadow-primary/5 hover:-translate-y-0.5"
          >
            <div className="relative h-8 w-8 sm:h-10 sm:w-10 overflow-hidden rounded-md sm:rounded-lg flex-shrink-0">
              <Image
                src={sponsor.image}
                alt={sponsor.name}
                fallback={sponsor.name.charAt(0)}
                wrapperClassName="h-full w-full"
                rounded="lg"
                className="object-contain"
              />
            </div>
            <span className="text-xs sm:text-sm font-medium text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
              {sponsor.name}
            </span>
            <ExternalLink
              size={10}
              className="sm:hidden text-muted-foreground/30 flex-shrink-0"
            />
            <ExternalLink
              size={12}
              className="hidden sm:block text-muted-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// Section
// ------------------------------------------------------------------
export function InstitutionsSection({
  badge,
  title,
  subtitle,
  sponsors,
}: InstitutionsSectionProps) {
  const connection = sponsors.find((sponsor) => sponsor.connection)?.connection;
  const labelClass =
    "absolute -translate-x-1/2 rounded-full border border-foreground/15 bg-background/90 px-2.5 py-1.5 text-xs leading-none font-semibold tracking-tight sm:px-3.5 sm:py-2 sm:text-[clamp(.75rem,1vw,.9375rem)]";
  return (
    <section id="constellation" className="relative isolate overflow-clip">
      <div className="mx-auto grid w-9/10 max-w-[1250px] items-center pt-16 pb-4 min-[821px]:min-h-[calc(95svh-3.5625rem)] min-[821px]:grid-cols-[45%_55%] min-[821px]:py-14">
        <div className="relative z-10 text-center min-[821px]:text-left">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-primary uppercase dark:text-[color-mix(in_oklch,var(--primary),white_38%)]">
            {badge.showLiveDot && (
              <span className="size-2 rounded-full bg-primary" />
            )}
            {badge.text}
          </span>
          <h2 className="mt-4 mb-6 text-[clamp(2.5rem,9vw,4.125rem)] leading-[1.02] font-semibold tracking-[-.06em] text-balance min-[821px]:text-[clamp(3.375rem,6.6vw,5.875rem)]">
            {title}
          </h2>
          <p className="mx-auto max-w-96 text-[clamp(1rem,1.35vw,1.1875rem)] leading-relaxed text-pretty text-muted-foreground min-[821px]:mx-0">
            {subtitle}
          </p>
          {sponsors.length > 0 && sponsors.length <= 3 && (
            <div className="mx-auto mt-7 mb-5 max-w-md divide-y divide-foreground/15 border-y border-foreground/15 text-left min-[821px]:mx-0 min-[821px]:mt-10">
              {sponsors.map((sponsor) => (
                <a
                  key={sponsor.url}
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 py-5 text-[.9375rem] leading-snug font-medium tracking-tight transition-colors hover:text-primary sm:gap-4 sm:text-base"
                >
                  <Image
                    src={sponsor.image}
                    alt=""
                    aria-hidden="true"
                    fallback={sponsor.name.charAt(0)}
                    wrapperClassName="size-11 shrink-0 bg-transparent sm:size-12"
                    className="object-contain"
                  />
                  <span>
                    {sponsor.name}
                    {sponsor.connection && (
                      <>
                        {" "}
                        <span className="mt-1.5 block text-sm font-normal text-muted-foreground">
                          {sponsor.connection.description}
                        </span>
                      </>
                    )}
                  </span>
                  <ExternalLink
                    size={16}
                    className="ml-auto shrink-0 text-primary"
                  />
                </a>
              ))}
            </div>
          )}
          <a
            href="/contact"
            className="mt-1 inline-block text-sm leading-loose font-medium transition-colors hover:text-primary"
          >
            Interested in partnering with us?{" "}
            <span className="flex items-center justify-center gap-1 whitespace-nowrap text-primary sm:inline-flex">
              Get in touch <ArrowRight size={14} />
            </span>
          </a>
        </div>
        <div className="relative aspect-[1.13] w-[min(120%,590px)] justify-self-center min-[821px]:-ml-[5%] min-[821px]:w-[116%] min-[821px]:justify-self-start">
          <MotionCanvas section="institutions" />
          {connection && (
            <div aria-hidden="true">
              <span className={`${labelClass} top-[calc(65%+7px)] left-1/4`}>
                {connection.label}
              </span>
              <span className={`${labelClass} bottom-[calc(65%+7px)] left-3/4`}>
                {connection.project}
              </span>
            </div>
          )}
        </div>
      </div>
      {sponsors.length > 3 && (
        <div className="mx-auto max-w-7xl space-y-2 pb-12">
          {TIER_ORDER.map((tier) => {
            const members = sponsors.filter((sponsor) => sponsor.tier === tier);
            return (
              members.length > 0 && (
                <div key={tier}>
                  <h3 className="text-center text-xs tracking-wider text-muted-foreground uppercase">
                    {TIER_LABELS[tier]} Partners
                  </h3>
                  <MarqueeRow sponsors={members} />
                </div>
              )
            );
          })}
          <style>{`@keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }`}</style>
        </div>
      )}
    </section>
  );
}
