import { getIcon } from "@lib/icons";
import type { CTAData } from "@modules/home/types";
import { MotionCanvas } from "./three/MotionCanvas";

export function EnhancedCTA({ data }: { data: CTAData }) {
  const { badge, headline, subtitle, ctas } = data;
  return (
    <section
      id="get-started"
      className="relative isolate min-h-[86svh] overflow-clip border-t border-foreground/15 px-[6%] pt-24 pb-64 text-center min-[821px]:min-h-[max(770px,100svh)] min-[821px]:px-[5%] min-[821px]:pt-[clamp(92px,14svh,200px)] min-[821px]:pb-[max(260px,35svh)]"
    >
      <MotionCanvas section="cta" />
      <div className="relative mx-auto max-w-6xl">
        {badge && (
          <span className="font-mono text-xs font-medium tracking-widest text-primary uppercase dark:text-[color-mix(in_oklch,var(--primary),white_38%)]">
            {badge}
          </span>
        )}
        <h2 className="mx-auto mt-4 mb-6 max-w-[14em] text-[clamp(2.4375rem,10.8vw,3.25rem)] leading-[1.02] font-semibold tracking-[-.06em] text-balance sm:text-[clamp(3rem,6.5vw,5.9375rem)]">
          {headline}
        </h2>
        <p className="mx-auto max-w-[660px] text-[clamp(1rem,1.35vw,1.1875rem)] leading-relaxed text-balance text-muted-foreground">
          {subtitle}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {ctas.map((cta) => {
            const Icon = cta.icon ? getIcon(cta.icon) : null;
            return (
              <a
                key={cta.href}
                href={cta.href}
                target={cta.external ? "_blank" : undefined}
                rel={cta.external ? "noopener noreferrer" : undefined}
                className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-lg px-3.5 text-sm font-semibold transition-[border-color,background-color] sm:px-6 sm:text-[.9375rem] ${cta.variant === "primary" ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90" : "border border-foreground/20 bg-background/60 text-foreground hover:bg-accent"}`}
              >
                {Icon && <Icon size={16} />}
                {cta.text}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
