import { ArrowRight, ExternalLink } from "lucide-react";
import { BrandIcon } from "@components/ui/BrandIcon";
import { ThemedImage } from "./ThemedImage";

interface ProductIntroProps {
  title: string;
  description: string;
  hero: {
    badge: { text: string };
    ctas: {
      text: string;
      href: string;
      variant: string;
      icon: string;
      external?: boolean;
    }[];
    heroImage: string;
    heroImageDark?: string;
    heroImageAlt: string;
  };
}

export function ProductIntro({ title, description, hero }: ProductIntroProps) {
  return (
    <header className="page-shell py-12 sm:py-16 lg:py-20">
      <a
        className="inline-block text-sm font-medium text-muted-foreground hover:text-foreground"
        href="/projects"
      >
        ← All projects
      </a>
      <div className="mt-9 grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
        <div className="@container">
          <p className="page-label mb-4">{hero.badge.text}</p>
          <h1 className="page-title text-[min(15cqi,5rem)]">{title}</h1>
          <p className="page-lead mt-6">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {hero.ctas.map((cta) => (
              <a
                key={cta.href}
                href={cta.href}
                target={cta.external ? "_blank" : undefined}
                rel={cta.external ? "noopener noreferrer" : undefined}
                className={
                  cta.variant === "primary" ? "page-primary" : "page-action"
                }
              >
                {cta.text}
                {cta.icon === "github" ? (
                  <BrandIcon name="github" size={16} />
                ) : cta.external ? (
                  <ExternalLink size={16} />
                ) : (
                  <ArrowRight size={16} />
                )}
              </a>
            ))}
          </div>
        </div>
        <div
          data-entrance="product"
          className="relative overflow-hidden rounded-lg border border-foreground/15 bg-muted p-1 shadow-xl shadow-foreground/5"
        >
          <div className="product-screen">
            <ThemedImage
              lightSrc={hero.heroImage}
              darkSrc={hero.heroImageDark}
              alt={hero.heroImageAlt}
              className="w-full rounded-sm"
              loading="eager"
            />
          </div>
          <span
            aria-hidden="true"
            className="product-scan absolute inset-y-0 left-0 w-full border-r border-primary"
          />
        </div>
      </div>
    </header>
  );
}
