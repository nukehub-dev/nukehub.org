import { ContactForm } from "@components/shared/ContactForm";
import { ArrowUpRight } from "lucide-react";

const channels = [
  ["Community forum", "https://talk.nukehub.org"],
  ["GitHub", "https://github.com/nukehub-dev"],
  ["LinkedIn", "https://www.linkedin.com/company/nukehub"],
];

export function ContactPageContent() {
  return (
    <div className="page-shell grid items-start content-start gap-10 py-12 sm:py-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-x-24 lg:grid-rows-[auto_1fr] lg:py-20">
      <header className="self-start">
        <p className="page-label mb-4">NukeHub</p>
        <h1 className="page-title">Contact us</h1>
        <p className="page-lead mt-6">
          Send a message or email{" "}
          <a
            className="text-foreground underline underline-offset-4"
            href="mailto:contact@nukehub.org"
          >
            contact@nukehub.org
          </a>
          . We’ll get back to you within 24 hours.
        </p>
      </header>
      <section
        aria-label="Send a message"
        className="page-rule pt-6 lg:col-start-2 lg:row-span-2 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0"
      >
        <ContactForm />
      </section>
      <nav
        aria-label="Community channels"
        className="lg:col-start-1 lg:row-start-2"
      >
        {channels.map(([name, href]) => (
          <a
            key={name}
            href={href}
            className="page-rule flex items-center justify-between py-4 font-medium hover:underline"
          >
            {name}
            <ArrowUpRight size={18} />
          </a>
        ))}
      </nav>
    </div>
  );
}
