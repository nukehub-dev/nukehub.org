"use client";

import { motion } from "framer-motion";
import { viewportOnce } from "@lib/animations";
import { MessageSquare } from "lucide-react";

import { AmbientCanvas } from "@modules/home/components/three/AmbientCanvas";
import { TestimonialCarousel } from "./TestimonialCarousel";
import type { TestimonialsSectionData } from "@modules/home/types";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

interface TestimonialsSectionProps {
  data: TestimonialsSectionData;
  testimonials: Testimonial[];
}

export function TestimonialsSection({
  data,
  testimonials,
}: TestimonialsSectionProps) {
  const { sectionTitle, sectionSubtitle, badge } = data;

  if (!testimonials.length) {
    return (
      <section className="border-y border-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 py-16 sm:px-6 lg:px-8">
          <div>
            <span className="font-mono text-xs tracking-widest text-primary uppercase">
              {badge}
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tighter sm:text-4xl">
              Be the first to share your story
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
              We&apos;re collecting experiences from researchers and engineers
              using NukeHub. Want to be featured?
            </p>
          </div>
          <a
            href="/contact"
            className="inline-flex h-12 items-center gap-3 rounded-lg border border-foreground/20 px-5 text-sm font-medium hover:border-primary hover:text-primary"
          >
            <MessageSquare size={16} /> Share your experience
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate flex min-h-[65svh] flex-col justify-center overflow-hidden px-4 py-20 lg:py-28">
      {/* Three.js ambient background with edge fade */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 10%, black 85%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 10%, black 85%, transparent 100%)",
        }}
      >
        <AmbientCanvas section="testimonials" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{
            duration: 0.6,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="mb-16 text-center sm:mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-primary uppercase"
          >
            {badge}
          </motion.span>

          <h2 className="text-4xl font-semibold tracking-tighter text-balance sm:text-5xl lg:text-6xl">
            {sectionTitle}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mx-auto mt-4 max-w-xl text-muted-foreground"
          >
            {sectionSubtitle}
          </motion.p>
        </motion.div>

        <TestimonialCarousel testimonials={testimonials} />
      </div>
    </section>
  );
}
