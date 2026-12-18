import { ArrowRight } from "lucide-react";
import type { SupportTier } from "@modules/support/types";

interface Props {
  tiers: SupportTier[];
  onContactClick: (type: string, values: Record<string, string>) => void;
}
export function SponsorshipTiers({ tiers, onContactClick }: Props) {
  return (
    <section id="sponsorship-tiers" className="page-section">
      <p className="page-label mb-4">Annual support</p>
      <h2 className="section-title">Sponsorship tiers</h2>
      <div className="mt-9 border-b border-foreground/15">
        {tiers.map((tier) => (
          <article
            key={tier.name}
            className="page-rule grid gap-5 py-7 sm:grid-cols-[1fr_1fr] md:grid-cols-[.75fr_1fr_1fr] md:gap-10"
          >
            <div>
              <h3 className="text-xl font-medium">{tier.name}</h3>
              <p className="mt-1 text-3xl font-semibold tracking-tighter tabular-nums">
                {tier.price}
                <span className="text-base font-normal tracking-normal text-muted-foreground">
                  {tier.period}
                </span>
              </p>
            </div>
            <div>
              <p className="leading-relaxed text-muted-foreground">
                {tier.description}
              </p>
              <details className="group mt-3">
                <summary className="cursor-pointer text-sm font-medium hover:text-primary">
                  Benefits
                </summary>
                <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-muted-foreground marker:text-primary">
                  {tier.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </details>
            </div>
            <button
              className="page-action self-start justify-self-start sm:col-span-2 md:col-span-1 md:justify-self-end"
              onClick={() =>
                onContactClick(tier.inquiryType, { preferredTier: tier.name })
              }
            >
              {tier.cta}
              <ArrowRight size={15} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
