"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "@/types/home";
import { Container } from "@/components/system/container";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 7000;

/**
 * The hero the header floats over. It pads itself clear of the bar — the layout adds no offset,
 * because on this page the photograph is supposed to run under the navigation.
 *
 * Motion is a crossfade and nothing else. The slide does not travel, per the project's motion
 * rules: a headline sliding in delays the one thing a visitor came to read.
 */
const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.4, ease: "easeIn" } },
};

const stack: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const advance = useCallback(() => {
    setActive((index) => (index + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActive((index) => (index - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const nextSlide = useCallback(() => {
    setActive((index) => (index + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    // Reduced motion stops the rotation outright rather than only the transition: an
    // auto-advancing carousel is itself the motion someone asked not to have.
    if (reduced || paused || slides.length < 2) return;
    const timer = setInterval(advance, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [advance, paused, reduced, slides.length]);

  const slide = slides[active];
  if (!slide) return null;

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Aeronex operations"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="on-navy relative isolate flex min-h-[42rem] flex-col justify-end overflow-hidden bg-navy pt-28 pb-10 sm:pt-36 sm:pb-14 lg:min-h-[46rem] lg:pt-44 lg:pb-20"
    >
      {/* Photograph. Only the active frame is in the tree, so the browser is never decoding
          three full-bleed images at once. */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={slide.id}
          variants={fade}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="absolute inset-0 -z-10"
          aria-hidden="true"
        >
          <Image
            src={slide.image.src}
            alt=""
            fill
            priority={active === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Scrim. Two layers: a vertical lift so the headline block is readable at the bottom,
          and a flat wash that keeps the top of the photograph dark enough for the header. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/75 to-navy/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-navy/85 to-transparent"
      />

      <Container className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            variants={stack}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {slide.overline}
                </span>
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-5 font-display text-display-xl-mobile text-white sm:text-display-lg lg:text-display-xl"
            >
              {slide.accentWord ? (
                <>
                  <span className="text-accent">{slide.accentWord}</span>{" "}
                  {slide.restOfTitle}
                </>
              ) : (
                slide.title
              )}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-body-md text-white/75 sm:text-body-lg"
            >
              {slide.standfirst}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <Link
                href={slide.primaryCta.href}
                className="group inline-flex h-12 items-center justify-center bg-accent px-7 font-display text-label-caps uppercase text-navy transition-colors hover:bg-white"
              >
                {slide.primaryCta.label}
              </Link>
              <Link
                href={slide.secondaryCta.href}
                className="inline-flex h-12 items-center justify-center border border-white/30 px-7 font-display text-label-caps uppercase text-white transition-colors hover:border-accent hover:text-accent"
              >
                {slide.secondaryCta.label}
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Slide controls: Modern luxury dash pagination without text labels or numbers */}
        {slides.length > 1 ? (
          <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
            <div className="flex items-center gap-5 sm:gap-6">
              {/* Segmented Progress Dash Indicators */}
              <div className="flex items-center gap-2">
                {slides.map((entry, index) => {
                  const isActive = index === active;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      aria-current={isActive}
                      className="group flex h-9 items-center py-3 focus:outline-none"
                    >
                      <span
                        className={cn(
                          "block h-1 rounded-full transition-all duration-500",
                          isActive
                            ? "w-12 sm:w-16 bg-accent shadow-[0_0_12px_rgba(119,255,170,0.5)]"
                            : "w-6 sm:w-8 bg-white/20 group-hover:bg-white/40",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation Chevron Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 backdrop-blur-sm transition-all duration-200 hover:border-accent hover:bg-accent hover:text-navy active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 backdrop-blur-sm transition-all duration-200 hover:border-accent hover:bg-accent hover:text-navy active:scale-95"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
