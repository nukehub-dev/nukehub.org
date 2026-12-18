import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactModal } from "@components/shared/ContactModal";
import type { SupportData } from "@modules/support/types";
import { OneTimeDonation } from "./OneTimeDonation";
import { SponsorshipTiers } from "./SponsorshipTiers";

export function SupportPageContent({ data }: { data: SupportData }) {
  const [inquiry, setInquiry] = useState<{
    type: string;
    values: Record<string, string>;
  } | null>(null);
  const openContact = (type: string, values: Record<string, string> = {}) =>
    setInquiry({ type, values });
  const tiers = [...data.tiers, data.customTier];
  return (
    <>
      <section className="grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:gap-20 lg:py-24">
        <div>
          <p className="page-label mb-5">{data.hero.title}</p>
          <h1 className="page-title">Support open nuclear software</h1>
          <p className="page-lead mt-6">{data.hero.description}</p>
          <a
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold hover:text-primary"
            href="#sponsorship-tiers"
          >
            {data.methods.find((method) => !method.inquiryType)?.cta ??
              "View sponsorship tiers"}
            <ArrowDown size={16} />
          </a>
        </div>
        <OneTimeDonation
          data={data.oneTimeDonation}
          onContactClick={openContact}
        />
      </section>
      <section className="page-rule grid gap-8 py-10 md:grid-cols-2 md:gap-16">
        {data.methods
          .filter((method) => method.inquiryType)
          .map((method) => (
            <div key={method.title}>
              <h2 className="text-2xl font-semibold tracking-tight">
                {method.title}
              </h2>
              <p className="my-3 max-w-lg leading-relaxed text-muted-foreground">
                {method.description}
              </p>
              <button
                type="button"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold hover:text-primary"
                onClick={() => openContact(method.inquiryType)}
              >
                {method.cta}
                <ArrowUpRight size={16} />
              </button>
            </div>
          ))}
      </section>
      <SponsorshipTiers tiers={tiers} onContactClick={openContact} />
      <section className="page-section grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="page-label mb-5">Impact</p>
          <h2 className="section-title">What your support makes possible</h2>
          <a
            className="mt-6 inline-flex items-center gap-2 font-medium hover:text-primary"
            href={data.contact.secondaryHref}
          >
            {data.contact.secondaryText}
            <ArrowRight size={16} />
          </a>
        </div>
        <dl className="divide-y divide-foreground/15">
          {data.impacts.map((item) => (
            <div className="py-5 first:pt-0" key={item.title}>
              <dt className="text-xl font-semibold tracking-tight">
                {item.title}
              </dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="page-section flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="section-title">{data.contact.title}</h2>
          <p className="page-lead mt-4">{data.contact.description}</p>
        </div>
        <button className="page-action" onClick={() => openContact("")}>
          {data.contact.primaryText}
          <ArrowRight size={16} />
        </button>
      </section>
      <ContactModal
        isOpen={!!inquiry}
        onClose={() => setInquiry(null)}
        defaultInquiryType={inquiry?.type}
        defaultAdditionalValues={inquiry?.values}
        tierOptions={tiers.map((t) => ({
          value: t.name,
          label: t.name + " — " + t.price + t.period,
        }))}
      />
    </>
  );
}
