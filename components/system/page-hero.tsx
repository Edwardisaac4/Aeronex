"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Phone, MessageSquare } from "lucide-react";
import { Container } from "@/components/system/container";
import { cn } from "@/lib/cn";

export type PageHeroIconType = "phone" | "whatsapp" | "arrow";

export interface PageHeroCta {
  label: string;
  href: string;
  iconType?: PageHeroIconType;
}

export interface PageHeroProps {
  overline: string;
  accentWord?: string;
  title: string;
  standfirst: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta?: PageHeroCta;
  secondaryCta?: PageHeroCta;
  telemetryItems?: Array<{ label: string; value: string }>;
  breadcrumbs?: ReactNode;
  className?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function renderCtaIcon(iconType?: PageHeroIconType) {
  switch (iconType) {
    case "phone":
      return <Phone className="h-3.5 w-3.5" strokeWidth={2} />;
    case "whatsapp":
      return <MessageSquare className="h-3.5 w-3.5" strokeWidth={2} />;
    case "arrow":
    default:
      return <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />;
  }
}

export function PageHero({
  overline,
  accentWord,
  title,
  standfirst,
  imageSrc,
  imageAlt,
  primaryCta,
  secondaryCta,
  telemetryItems,
  breadcrumbs,
  className,
}: PageHeroProps) {
  return (
    <header
      className={cn(
        "relative isolate flex min-h-[480px] w-full flex-col justify-center overflow-hidden bg-navy pt-32 pb-16 sm:pt-36 sm:pb-20 md:min-h-[540px] md:pt-40 md:pb-24 lg:min-h-[600px] lg:pt-44 lg:pb-28",
        className
      )}
    >
      {/* Background imagery planes with lightweight clarity overlay */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center scale-[1.02] transition-transform duration-1000 ease-out"
        />
        {/* Soft, directional gradient: preserves photo clarity while maintaining high text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/40 md:bg-gradient-to-r md:from-navy md:via-navy/85 md:to-navy/25" />
        <div className="absolute inset-0 bg-navy/20 backdrop-blur-[0.5px]" />

        {/* Aeronautical coordinate watermark (desktop) */}
        <div className="absolute right-8 top-12 hidden select-none font-mono text-[11px] tracking-[0.25em] text-accent/30 drop-shadow lg:block">
          MMIA LOS · 6°34&apos;38&quot;N 3°19&apos;16&quot;E · ELEV 135FT
        </div>
      </div>

      {breadcrumbs ? (
        <div className="relative z-10 mb-6">
          <Container>{breadcrumbs}</Container>
        </div>
      ) : null}

      {/* Main Hero Content */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center">
        <div className="max-w-3xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start text-left"
          >
            {/* Sleek Eyebrow Pill Badge (No red blinking dot) */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {overline}
                </span>
              </span>
            </motion.div>

            {/* Main Headline with Highlighted Accent Phrase */}
            <motion.h1
              variants={itemVariants}
              className="mt-5 sm:mt-6 font-sans text-3xl xs:text-4xl sm:text-5xl md:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.12] drop-shadow-md"
            >
              {accentWord ? (
                <span className="text-accent mr-2 sm:mr-3 inline-block">
                  {accentWord}
                </span>
              ) : null}
              <span>{title}</span>
            </motion.h1>

            {/* Standfirst Paragraph */}
            <motion.p
              variants={itemVariants}
              className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base md:text-lg text-white/85 leading-relaxed font-sans"
            >
              {standfirst}
            </motion.p>

            {/* Action Buttons */}
            {primaryCta || secondaryCta ? (
              <motion.div
                variants={itemVariants}
                className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
              >
                {primaryCta ? (
                  <Link
                    href={primaryCta.href}
                    className="group inline-flex items-center justify-center gap-3 rounded bg-accent px-6 sm:px-7 py-3.5 font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-navy transition-all duration-300 hover:bg-white hover:text-navy hover:shadow-[0_0_24px_rgba(119,255,170,0.4)] active:scale-95 text-center"
                  >
                    <span>{primaryCta.label}</span>
                    {primaryCta.iconType ? (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy/15 text-navy transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-navy group-hover:text-accent shrink-0">
                        {renderCtaIcon(primaryCta.iconType)}
                      </span>
                    ) : null}
                  </Link>
                ) : null}

                {secondaryCta ? (
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded border border-white/20 bg-white/[0.04] px-6 sm:px-7 py-3.5 font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:border-accent hover:bg-navy-90/60 hover:text-accent active:scale-95 text-center"
                  >
                    {secondaryCta.iconType ? (
                      <span className="text-accent">
                        {renderCtaIcon(secondaryCta.iconType)}
                      </span>
                    ) : null}
                    <span>{secondaryCta.label}</span>
                  </Link>
                ) : null}
              </motion.div>
            ) : null}

            {/* Glass Telemetry / Badges Grid */}
            {telemetryItems && telemetryItems.length > 0 ? (
              <motion.div
                variants={itemVariants}
                className="mt-9 pt-7 border-t border-white/10 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
              >
                {telemetryItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col rounded-lg border border-white/10 bg-navy-90/50 p-3 sm:p-3.5 backdrop-blur-sm transition-colors hover:border-white/20"
                  >
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                      {item.label}
                    </span>
                    <span className="mt-1 text-xs sm:text-sm font-semibold text-white truncate">
                      {item.value}
                    </span>
                  </div>
                ))}
              </motion.div>
            ) : null}
          </motion.div>
        </div>
      </Container>
    </header>
  );
}
