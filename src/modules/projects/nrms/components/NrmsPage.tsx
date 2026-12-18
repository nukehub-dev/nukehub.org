"use client";

import { motion } from "framer-motion";
import {
  Radar,
  Globe,
  TrendingUp,
  Scale,
  Table2,
  ArrowRight,
  ExternalLink,
  Database,
  BookOpen,
  Check,
} from "lucide-react";
import { fadeInUp, staggerContainer, viewportOnce } from "@lib/animations";
import { BrandIcon } from "@components/ui/BrandIcon";

import { ThemedImage } from "@modules/projects/components/shared/ThemedImage";
import { ProductIntro } from "@modules/projects/components/shared/ProductIntro";
import { ProductFeatures } from "@modules/projects/components/shared/ProductFeatures";
import type { NrmsData } from "../types";

// Feature icons
const iconComponents: Record<
  string,
  React.ComponentType<{ className?: string; size?: number }>
> = {
  Radar,
  Globe,
  TrendingUp,
  Scale,
  Table2,
  ArrowRight,
  ExternalLink,
  Database,
  BookOpen,
};

function resolveIcon(name: string) {
  return iconComponents[name] || Globe;
}

// ── Main Component ──
export function NrmsPage({
  data,
  title,
  titleHighlight,
  description,
}: {
  data: NrmsData;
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

      {/* ===== SHOWCASE ===== */}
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
              {data.showcase.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className="page-lead mt-4">
              {data.showcase.description}
            </motion.p>
          </motion.div>

          <div className="space-y-24">
            {data.showcase.items.map((item) => {
              const BadgeIcon = item.badgeIcon
                ? resolveIcon(item.badgeIcon)
                : Globe;

              return (
                <motion.div
                  key={item.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInUp}
                  className="grid grid-cols-1 gap-10 items-center lg:grid-cols-2"
                >
                  <div
                    className={item.reversed ? "order-2" : "order-2 lg:order-1"}
                  >
                    {item.badge && (
                      <div className="page-label inline-flex items-center gap-2 mb-4">
                        <BadgeIcon className="h-4 w-4" />
                        {item.badge}
                      </div>
                    )}
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                      {item.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                      {item.description}
                    </p>
                    <ul className="space-y-3">
                      {item.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <Check className="mt-1 h-4 w-4 text-primary shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.div
                    variants={fadeInUp}
                    className={item.reversed ? "order-1" : "order-1 lg:order-2"}
                  >
                    <div className="overflow-hidden rounded-lg border border-foreground/15">
                      <ThemedImage
                        lightSrc={item.image}
                        darkSrc={item.imageDark}
                        alt={item.imageAlt || item.name}
                        className="w-full"
                        loading="lazy"
                      />
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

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
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Database className="h-5 w-5" />
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {source.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {source.description}
                </p>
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
                    <BookOpen className="h-4 w-4" />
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
