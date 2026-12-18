import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@lib/usePrefersReducedMotion";
import type { MissionData } from "@modules/home/types";
import { ReactorCanvas } from "./three/ReactorCanvas";

export function MissionStrip({ data }: { data: MissionData }) {
  const reduced = usePrefersReducedMotion();
  return (
    <section
      id="mission"
      className="relative isolate overflow-clip border-t border-foreground/10 bg-foreground/[.02]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-6 lg:min-h-svh lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div className="mx-auto w-full max-w-lg lg:sticky lg:top-20 lg:max-w-2xl">
          <ReactorCanvas id="mission-canvas-anchor" model="pwr" />
        </div>
        <div className="mx-auto max-w-xl">
          <h2 className="text-4xl font-semibold tracking-tighter sm:text-5xl lg:text-6xl">
            {data.sectionTitle}
          </h2>
          <p className="mt-5 mb-9 text-lg text-muted-foreground">
            {data.sectionSubtitle}
          </p>
          <ol>
            {data.pillars.map((pillar, i) => (
              <motion.li
                key={pillar.title}
                initial={false}
                whileInView={
                  reduced ? undefined : { y: [18, 0], opacity: [0.5, 1] }
                }
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: "easeOut" }}
                className="grid grid-cols-[auto_1fr] gap-5 border-t border-foreground/15 py-6"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 font-mono text-sm text-primary"
                >
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
