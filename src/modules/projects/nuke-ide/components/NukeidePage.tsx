"use client";

import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import {
  Code2,
  Puzzle,
  Globe,
  Monitor,
  Box,
  Eye,
  FlaskConical,
  BookOpen,
  Cpu,
  Layers,
  Check,
  Copy,
  Terminal,
  Sparkles,
  Download,
} from "lucide-react";
import { fadeInUp, staggerContainer, viewportOnce } from "@lib/animations";
import { BrandIcon } from "@components/ui/BrandIcon";
import { TiltCard } from "@modules/projects/components/shared/TiltCard";
import { ImageGallery } from "@modules/projects/components/shared/ImageGallery";
import { ThemedImage } from "@modules/projects/components/shared/ThemedImage";
import { ProductStats } from "@modules/projects/components/shared/ProductStats";
import { ProductIntro } from "@modules/projects/components/shared/ProductIntro";
import { ProductFeatures } from "@modules/projects/components/shared/ProductFeatures";
import type { NukeideData } from "../types";

// Feature icons
const iconComponents: Record<
  string,
  React.ComponentType<{ className?: string; size?: number }>
> = {
  Code2,
  Puzzle,
  Globe,
  Monitor,
  Box,
  Eye,
  FlaskConical,
  Cpu,
  Layers,
  BookOpen,
  Terminal,
  Sparkles,
  Check,
  Copy,
  Download,
};

function resolveIcon(name: string) {
  return iconComponents[name] || Code2;
}

// ── Code block with copy ──
function CodeBlock({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(() => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [command]);

  return (
    <div className="relative group">
      <div className="overflow-x-auto rounded-lg bg-[#0d1117] border border-border/60 p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <div className="h-3 w-3 rounded-full bg-green-500/80" />
          <div className="ml-auto">
            <button
              onClick={copy}
              className="inline-flex items-center gap-1.5 rounded-md bg-white/5 px-2 py-1 text-xs text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              {copied ? (
                <Check className="h-3 w-3" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
        <code className="text-sm font-mono text-[#e6edf3]">
          <span className="text-[#7ee787]">$</span> {command}
        </code>
      </div>
    </div>
  );
}

// ── Browser mockup frame ──
function BrowserMockup({
  children,
  url = "localhost:3000",
}: {
  children: React.ReactNode;
  url?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/60 bg-background shadow-2xl shadow-black/10 dark:shadow-black/20">
      <div className="flex items-center gap-2 border-b border-border/40 bg-muted/50 px-3 py-2.5 backdrop-blur-sm">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
        </div>
        <div className="mx-auto flex items-center gap-1.5 rounded-md bg-background/80 border border-border/30 px-3 py-1 text-[11px] text-muted-foreground font-mono">
          <Globe className="h-3 w-3" />
          {url}
        </div>
        <div className="w-16" />
      </div>
      <div className="relative bg-background">{children}</div>
    </div>
  );
}

// ── Tabbed Getting Started ──
function GettingStartedTabs({
  tabs,
}: {
  tabs: NukeideData["gettingStarted"]["tabs"];
}) {
  const [activeTab, setActiveTab] = useState(0);
  const activeTabData = tabs[activeTab];
  const Icon = iconComponents[activeTabData.icon] || Code2;

  return (
    <div className="space-y-6">
      {/* Tab buttons */}
      <div className="flex flex-wrap justify-center gap-2">
        {tabs.map((tab, idx) => {
          const TabIcon = resolveIcon(tab.icon);
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                idx === activeTab
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-card/50 text-muted-foreground hover:text-foreground border border-border/60 hover:border-primary/30"
              }`}
            >
              <TabIcon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <motion.div
        key={activeTabData.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              {activeTabData.label}
            </h3>
            <p className="text-sm text-muted-foreground">
              {activeTabData.description}
            </p>
          </div>
        </div>

        {activeTabData.download && (
          <div className="mb-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="font-medium text-foreground">
                  {activeTabData.download.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {activeTabData.download.description}
                </p>
              </div>
              <a
                href={activeTabData.download.href}
                target={activeTabData.download.external ? "_blank" : undefined}
                rel={
                  activeTabData.download.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-105"
              >
                <Download className="h-4 w-4" />
                {activeTabData.download.text}
              </a>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {activeTabData.steps.map((step) => (
            <div key={step.number}>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {step.number}
                </div>
                <span className="text-sm font-medium text-foreground">
                  {step.title}
                </span>
              </div>
              <CodeBlock command={step.command} />
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border/40">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium">Prerequisites:</span>{" "}
            {activeTabData.prerequisites}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// ── Main Component ──
export function NukeidePage({
  data,
  title,
  titleHighlight,
  description,
}: {
  data: NukeideData;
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

      {/* ===== EXTENSIONS ===== */}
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
              {data.extensions.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className="page-lead mt-4">
              {data.extensions.description}
            </motion.p>
          </motion.div>

          <div className="space-y-32">
            {data.extensions.items.map((ext) => {
              const BadgeIcon = resolveIcon(ext.badgeIcon);
              const hasImage = !ext.noImage && (ext.image || ext.images);

              return (
                <motion.div
                  key={ext.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInUp}
                  className={`grid grid-cols-1 gap-10 items-center ${
                    hasImage ? "lg:grid-cols-2" : ""
                  }`}
                >
                  {/* Text content */}
                  <div
                    className={
                      ext.reversed ? "order-2 lg:order-1" : "order-2 lg:order-1"
                    }
                  >
                    <div className="page-label inline-flex items-center gap-2 mb-4">
                      <BadgeIcon className="h-4 w-4" />
                      {ext.badge}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                      {ext.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                      {ext.description}
                    </p>
                    <ul className="space-y-3">
                      {ext.features.map((feat) => (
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

                  {/* Image content */}
                  {hasImage && (
                    <motion.div
                      variants={fadeInUp}
                      className={
                        ext.reversed
                          ? "order-1 lg:order-2"
                          : "order-1 lg:order-2"
                      }
                    >
                      {ext.gallery && ext.images ? (
                        <ImageGallery images={ext.images} />
                      ) : ext.image ? (
                        <TiltCard tiltAmount={3}>
                          <div className="relative group">
                            <BrowserMockup>
                              <ThemedImage
                                lightSrc={ext.image!}
                                darkSrc={ext.imageDark}
                                alt={ext.imageAlt || ""}
                                className="w-full"
                                loading="lazy"
                              />
                            </BrowserMockup>
                          </div>
                        </TiltCard>
                      ) : null}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== ARCHITECTURE ===== */}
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
              {data.deployment.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className="page-lead mt-4">
              {data.deployment.description}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="grid gap-6 sm:grid-cols-3"
          >
            {data.deployment.items.map((item) => {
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

      {/* ===== GETTING STARTED ===== */}
      <section id="getting-started" className="page-section relative">
        <div className="relative z-10 page-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              {data.gettingStarted.title}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground"
            >
              {data.gettingStarted.description}
            </motion.p>
          </motion.div>

          <GettingStartedTabs tabs={data.gettingStarted.tabs} />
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
                  <BrandIcon name="github" size={16} />
                  {data.cta.primary.text}
                </a>
                <a
                  href={data.cta.secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="page-action"
                >
                  <BookOpen className="h-4 w-4" />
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
