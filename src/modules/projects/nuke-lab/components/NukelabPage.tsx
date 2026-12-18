"use client";

import { motion } from "framer-motion";

import {
  Server,
  Container,
  Boxes,
  Users,
  Activity,
  Globe,
  Zap,
  Cpu,
  Database,
  Clock,
  Shield,
  FlaskConical,
  LogIn,
  Rocket,
  Share2,
  ArrowRight,
  Check,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { fadeInUp, staggerContainer, viewportOnce } from "@lib/animations";
import { BrandIcon } from "@components/ui/BrandIcon";

import { ThemedImage } from "@modules/projects/components/shared/ThemedImage";
import { ProductStats } from "@modules/projects/components/shared/ProductStats";
import { ProductIntro } from "@modules/projects/components/shared/ProductIntro";
import { ProductFeatures } from "@modules/projects/components/shared/ProductFeatures";
import type { NukelabData } from "../types";

const iconComponents: Record<
  string,
  React.ComponentType<{ className?: string; size?: number }>
> = {
  Server,
  Container,
  Boxes,
  Users,
  Activity,
  Globe,
  Zap,
  Cpu,
  Database,
  Clock,
  Shield,
  FlaskConical,
  LogIn,
  Rocket,
  Share2,
  ArrowRight,
  Check,
  Sparkles,
  ExternalLink,
};

function resolveIcon(name: string) {
  return iconComponents[name] || Server;
}

export function NukelabPage({
  data,
  title,
  titleHighlight,
  description,
}: {
  data: NukelabData;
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
      <ProductStats stats={data.stats} />
      <ProductFeatures features={data.features} resolveIcon={resolveIcon} />

      {/* ENVIRONMENTS */}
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
              {data.environments.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className="page-lead mt-4">
              {data.environments.description}
            </motion.p>
          </motion.div>

          <div className="space-y-24">
            {data.environments.items.map((env) => {
              const BadgeIcon = env.badgeIcon
                ? resolveIcon(env.badgeIcon)
                : FlaskConical;

              return (
                <motion.div
                  key={env.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInUp}
                  className={`grid grid-cols-1 gap-10 items-center ${
                    env.image ? "lg:grid-cols-2" : ""
                  }`}
                >
                  <div
                    className={env.reversed ? "order-2" : "order-2 lg:order-1"}
                  >
                    {env.badge && (
                      <div className="page-label inline-flex items-center gap-2 mb-4">
                        <BadgeIcon className="h-4 w-4" />
                        {env.badge}
                      </div>
                    )}
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                      {env.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                      {env.description}
                    </p>
                    <ul className="space-y-3">
                      {env.features.map((feat) => (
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

                  {env.image && (
                    <motion.div
                      variants={fadeInUp}
                      className={
                        env.reversed ? "order-1" : "order-1 lg:order-2"
                      }
                    >
                      <div className="overflow-hidden rounded-lg border border-foreground/15">
                        <ThemedImage
                          lightSrc={env.image!}
                          darkSrc={env.imageDark}
                          alt={env.imageAlt || env.name}
                          className="w-full"
                          loading="lazy"
                        />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="page-section relative">
        <div className="page-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="mb-10"
          >
            <motion.h2 variants={fadeInUp} className="section-title">
              {data.architecture.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className="page-lead mt-4">
              {data.architecture.description}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {data.architecture.items.map((item) => {
              const Icon = resolveIcon(item.icon);
              return (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="page-rule pt-5"
                >
                  <div className="mb-4">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* PLANS */}
      <section className="page-section relative">
        <div className="page-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="mb-10"
          >
            <motion.h2 variants={fadeInUp} className="section-title">
              {data.plans.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className="page-lead mt-4">
              {data.plans.description}
            </motion.p>
          </motion.div>

          <div className="divide-y divide-foreground/15 border-y border-foreground/15">
            {data.plans.items.map((plan) => (
              <article
                key={plan.name}
                className="grid items-baseline gap-4 py-6 md:grid-cols-[1fr_1.3fr] md:gap-12"
              >
                <div>
                  <h3 className="text-xl font-semibold">
                    {plan.name}
                    {plan.highlighted && (
                      <span className="page-label ml-4">Popular</span>
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>
                <dl className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 text-sm tabular-nums sm:text-base">
                  {[
                    ["CPU", plan.cpu],
                    ["RAM", plan.memory],
                    ["Disk", plan.disk],
                    ["Cost", plan.cost],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs text-muted-foreground">{label}</dt>
                      <dd className="mt-1 font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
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
              {data.workflow.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className="page-lead mt-4">
              {data.workflow.description}
            </motion.p>
          </motion.div>

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.workflow.steps.map((step) => (
              <li className="page-rule pt-4" key={step.number}>
                <p className="page-label">Step {step.number}</p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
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
                  <ExternalLink className="h-4 w-4" />
                  {data.cta.primary.text}
                </a>
                <a
                  href={data.cta.secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="page-action"
                >
                  <BrandIcon name="github" size={16} />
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
