"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { COMPANY } from "@/lib/constants";

const STATUS_STEPS = [
  { at: 0, text: "CONNECTING AIRSIDE DISPATCH..." },
  { at: 25, text: "CHECKING MMIA FLIGHT SCHEDULES..." },
  { at: 55, text: "CALIBRATING LOGISTICS AVIONICS..." },
  { at: 80, text: "STANDBY FOR STATION CLEARANCE..." },
  { at: 100, text: "OPERATIONS DESK READY · STANDING BY" },
];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(STATUS_STEPS[0].text);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Check reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() => setIsDone(true));
      return;
    }

    // Lock page scroll while preloader is active
    document.body.style.overflow = "hidden";

    const startTime = performance.now();
    const duration = 850; // Smooth 850ms count

    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));

      setProgress(pct);

      // Update current status phrase
      const matched = [...STATUS_STEPS].reverse().find((s) => pct >= s.at);
      if (matched) {
        setStatusText(matched.text);
      }

      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        // Hold briefly at 100% before triggering the hangar shutter upward slide
        setTimeout(() => {
          setIsExiting(true);
          document.body.style.overflow = "";
        }, 200);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = "";
    };
  }, []);

  if (isDone) {
    return null;
  }

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="aeronex-preloader"
          initial={{ y: 0 }}
          animate={{ y: isExiting ? "-100%" : 0 }}
          transition={{
            duration: 0.65,
            ease: [0.76, 0, 0.24, 1], // Architectural high-speed shutter ease
          }}
          onAnimationComplete={() => {
            if (isExiting) {
              setIsDone(true);
            }
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-navy p-6 select-none sm:p-10 pointer-events-auto"
          aria-hidden="true"
        >
          {/* Top Telemetry Strip */}
          <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-wider text-white/50">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-white/80">DNMM / LOS · AIRSIDE OPS DESK</span>
            </div>

            <div className="hidden sm:block text-white/40">
              STATION: EAN JET HANGAR MMIA
            </div>

            <div className="tabular-nums text-accent">
              {COMPANY.rc}
            </div>
          </div>

          {/* Centerpiece: Logo, Metallic Hairline, Telemetry Counter */}
          <div className="my-auto flex flex-col items-center text-center">
            {/* Aeronex Logo */}
            <div className="relative mb-6 h-10 w-48 sm:h-12 sm:w-60">
              <Image
                src="/images/logo-horizontal-white.png"
                alt="Aeronex"
                fill
                priority
                sizes="(max-width: 640px) 192px, 240px"
                className="object-contain"
              />
            </div>

            {/* Overline Tagline */}
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-accent/90">
              SAFETY &amp; PRECISION · LAGOS MMIA
            </p>

            {/* 1px Gold / Mint Hairline Progress Track */}
            <div className="relative mt-7 h-[1px] w-64 max-w-[80vw] overflow-hidden bg-white/15 sm:w-72">
              <motion.div
                className="absolute inset-y-0 left-0 bg-accent shadow-[0_0_8px_rgba(119,255,170,0.6)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>

            {/* Live Numerical Counter & Status */}
            <div className="mt-4 flex flex-col items-center gap-1.5">
              <span className="font-mono text-sm font-bold tabular-nums tracking-widest text-accent sm:text-base">
                {String(progress).padStart(3, "0")}%
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-white/60 sm:text-[11px]">
                {statusText}
              </span>
            </div>
          </div>

          {/* Bottom Telemetry Footer */}
          <div className="flex flex-col gap-2 font-mono text-[10px] uppercase tracking-wider text-white/40 sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
            <span>MURTALA MUHAMMED INTERNATIONAL AIRPORT</span>
            <span className="hidden sm:inline">COORD: 06°34&apos;38&quot;N 003°19&apos;16&quot;E</span>
            <span>INTEGRATED AVIATION &amp; CARGO</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
