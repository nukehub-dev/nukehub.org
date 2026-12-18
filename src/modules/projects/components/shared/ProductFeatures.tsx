import type { ComponentType } from "react";
interface ProductFeaturesProps {
  features: {
    title: string;
    description: string;
    items: { title: string; description: string; icon: string }[];
  };
  resolveIcon: (
    name: string,
  ) => ComponentType<{ size?: number; className?: string }>;
}
export function ProductFeatures({
  features,
  resolveIcon,
}: ProductFeaturesProps) {
  return (
    <section className="page-shell page-section grid items-start gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
      <header>
        <h2 className="section-title">{features.title}</h2>
        <p className="page-lead mt-4">{features.description}</p>
      </header>
      <dl className="grid gap-8 sm:grid-cols-2">
        {features.items.map((feature) => {
          const Icon = resolveIcon(feature.icon);
          return (
            <div key={feature.title} className="page-rule pt-5">
              <dt className="flex items-start gap-3 text-lg font-semibold tracking-tight">
                <Icon className="mt-1 shrink-0 text-primary" size={19} />
                {feature.title}
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
