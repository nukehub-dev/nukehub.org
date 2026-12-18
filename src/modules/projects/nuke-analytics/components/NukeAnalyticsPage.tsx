"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  LayoutDashboard,
  Database,
  Table,
  ExternalLink,
  Globe,
} from "lucide-react";
import { fadeInUp, staggerContainer, viewportOnce } from "@lib/animations";
import { BrandIcon } from "@components/ui/BrandIcon";

import { ProductIntro } from "@modules/projects/components/shared/ProductIntro";
import { ProductFeatures } from "@modules/projects/components/shared/ProductFeatures";
import type { NukeAnalyticsData } from "../types";

// Feature icons
const iconComponents: Record<
  string,
  React.ComponentType<{ className?: string; size?: number }>
> = {
  BarChart3,
  LayoutDashboard,
  Database,
  Table,
};

function resolveIcon(name: string) {
  return iconComponents[name] || BarChart3;
}

// ── Main Component ──
export function NukeAnalyticsPage({
  data,
  title,
  titleHighlight,
  description,
}: {
  data: NukeAnalyticsData;
  title: string;
  titleHighlight: string;
  description: string;
}) {
  return (
    <>
      <ProductIntro
        hero={data.hero}
        title={title + titleHighlight}
        description={description}
      />

      <ProductFeatures features={data.features} resolveIcon={resolveIcon} />

      {/* ===== DATA SOURCES ===== */}
      <section className="page-section relative">
        <div className="relative z-10 page-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="mb-10"
          >
            <motion.h2 variants={fadeInUp} className="section-title">
              {data.dataSources.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className="page-lead mt-4">
              {data.dataSources.description}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {data.dataSources.items.map((source) => (
              <motion.a
                key={source.name}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeInUp}
                className="group relative page-rule py-5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                    <Globe className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {source.name}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {source.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm text-primary font-medium group-hover:underline">
                  <span>Visit source</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="page-section relative">
        <div className="page-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="relative text-center"
          >
            <div className="relative z-10">
              <motion.h2
                variants={fadeInUp}
                className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                {data.cta.title}
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground"
              >
                {data.cta.description}
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="mt-7 flex flex-wrap items-center justify-center gap-3"
              >
                <a
                  href={data.cta.primary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="page-primary"
                >
                  {data.cta.primary.icon === "github" ? (
                    <BrandIcon name="github" size={16} />
                  ) : (
                    <ExternalLink className="h-4 w-4" />
                  )}
                  {data.cta.primary.text}
                </a>
                <a
                  href={data.cta.secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="page-action"
                >
                  {data.cta.secondary.icon === "github" ? (
                    <BrandIcon name="github" size={16} />
                  ) : (
                    <ExternalLink className="h-4 w-4" />
                  )}
                  {data.cta.secondary.text}
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
