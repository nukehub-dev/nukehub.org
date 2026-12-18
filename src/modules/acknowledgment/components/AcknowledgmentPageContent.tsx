import { ArrowUpRight } from "lucide-react";
export interface Sponsor {
  id: string;
  name: string;
  image: string;
  url: string;
  acknowledgment: string;
  tier: "platinum" | "gold" | "silver" | "bronze";
}

interface AcknowledgmentPageContentProps {
  sponsors: Sponsor[];
}

const tiers: Sponsor["tier"][] = ["platinum", "gold", "silver", "bronze"];
export function AcknowledgmentPageContent({
  sponsors,
}: AcknowledgmentPageContentProps) {
  return (
    <div className="page-shell py-12 sm:py-16 lg:py-20">
      <header className="mb-12">
        <p className="page-label mb-4">Acknowledgment</p>
        <h1 className="page-title">Our supporters</h1>
        <p className="page-lead mt-6">
          We extend our sincere gratitude to the organizations and individuals
          who make NukeHub possible.
        </p>
      </header>
      {tiers.flatMap((tier) =>
        sponsors
          .filter((s) => s.tier === tier)
          .map((sponsor) => (
            <article
              key={sponsor.id}
              className="page-section grid items-center gap-8 md:grid-cols-[1fr_2fr]"
            >
              <img
                src={sponsor.image}
                alt=""
                className="size-32 object-contain md:mx-auto md:size-52"
              />
              <div>
                <p className="page-label">{tier} sponsor</p>
                <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                  {sponsor.name}
                </h2>
                <p className="page-lead mt-5">{sponsor.acknowledgment}</p>
                <a
                  className="page-action mt-6"
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit website <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          )),
      )}
      <section className="page-section grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="section-title">Open source</h2>
          <p className="page-lead mt-4">
            NukeHub itself operates under the{" "}
            <a
              className="underline underline-offset-4"
              href="https://opensource.org/licenses/BSD-2-Clause"
            >
              BSD-2-Clause license
            </a>
            .
          </p>
        </div>
        <div>
          <h2 className="section-title">Support NukeHub</h2>
          <a className="page-primary mt-5" href="/support">
            Ways to contribute →
          </a>
        </div>
      </section>
    </div>
  );
}
