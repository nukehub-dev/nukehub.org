import { ArrowDown } from "lucide-react";
import { getIcon } from "@lib/icons";
import type { HeroData } from "@modules/home/types";
import { HeroStatCard } from "./HeroStatCard";
import { ReactorCanvas } from "./three/ReactorCanvas";

export function HeroSection({ data }: { data: HeroData }) {
  const { badge, headline, subtitle, ctas, stats } = data;
  return (
    <section className="relative isolate flex min-h-[calc(100svh-3.5625rem)] flex-col overflow-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_75%_45%,black,transparent_72%)]"
      />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-10 pb-6 sm:px-6 lg:px-8 lg:pt-4">
        <div className="grid flex-1 items-center gap-y-6 lg:grid-cols-2 lg:grid-rows-2 lg:min-h-[min(72svh,44rem)] lg:gap-y-0">
          <div className="relative z-10 text-center lg:row-start-1 lg:row-end-2 lg:self-end lg:text-left">
            <div className="animate-fade-in-up mb-5 flex items-center justify-center gap-3 font-mono text-xs font-medium tracking-widest text-primary uppercase lg:justify-start">
              {badge.showLiveDot && (
                <span className="size-2 rounded-full bg-primary ring-4 ring-primary/15" />
              )}
              {badge.text}
            </div>
            <h1 className="animate-fade-in-up text-[clamp(2.35rem,8vw,4.5rem)] leading-[1.01] font-semibold tracking-tighter text-balance [animation-delay:120ms] lg:text-[clamp(3.4rem,5.3vw,4.6rem)]">
              <span className="block">{headline.line1.prefix}</span>{" "}
              <span className="text-primary dark:text-[color-mix(in_oklch,var(--primary),white_24%)]">
                {headline.line1.highlight}
              </span>{" "}
              {headline.line2}
            </h1>
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:h-full lg:max-w-none lg:items-center lg:justify-center">
            <div className="lg:absolute lg:w-[min(52vw,76svh,46rem)] lg:translate-x-[3%] min-[1440px]:translate-x-[8%]">
              <ReactorCanvas model="tokamak" id="hero-canvas-anchor" />
            </div>
          </div>
          <div className="animate-fade-in-up relative z-10 text-center [animation-delay:300ms] lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-7 lg:text-left">
            <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              {subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:mt-9 lg:justify-start">
              {ctas.map((cta) => {
                const Icon = cta.icon ? getIcon(cta.icon) : null;
                return (
                  <a
                    key={cta.href}
                    href={cta.href}
                    className={`inline-flex h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-[background-color,border-color] sm:px-7 ${cta.variant === "primary" ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90" : "border border-foreground/20 bg-background/60 text-foreground hover:bg-accent"}`}
                  >
                    {cta.text}
                    {Icon && <Icon size={16} />}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div className="animate-fade-in-up relative mt-7 flex items-center justify-between border-t border-foreground/10 pt-5 [animation-delay:480ms]">
          <div className="mx-auto grid w-full grid-cols-3 gap-3 sm:max-w-2xl lg:mx-0">
            {stats.map((stat) => (
              <HeroStatCard
                key={stat.label}
                iconName={stat.icon}
                value={stat.value}
                numericValue={stat.numericValue}
                label={stat.label}
              />
            ))}
          </div>
          <a
            href="#mission"
            className="hidden items-center gap-3 font-mono text-xs tracking-widest whitespace-nowrap text-muted-foreground uppercase transition-colors hover:text-primary lg:flex"
          >
            Scroll to explore <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
