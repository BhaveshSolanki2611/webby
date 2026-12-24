"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Clock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/interaction/Magnetic";
import { AuroraBackdrop } from "@/components/three/AuroraBackdrop";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const big = window.matchMedia("(min-width: 768px)").matches;
    setEnable3D(big && !reduce);
  }, [reduce]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-grid pt-28 pb-20"
    >
      <AuroraBackdrop />

      {/* Full-bleed 3D field (desktop ≥768px) */}
      {enable3D && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <HeroScene />
        </div>
      )}

      {/* Mobile-only CSS starfield + blob (< 768px) */}
      {!enable3D && (
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
          <div className="mobile-stars-layer" />
          <div className="mobile-blob" />
        </div>
      )}

      {/* Readability vignette — darker behind headline + edges so text stays high-contrast over the 3D field */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_62%_56%_at_50%_46%,rgba(6,7,16,0.58)_0%,rgba(6,7,16,0.68)_58%,rgba(6,7,16,0.95)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-bg/85 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-1/2 bg-gradient-to-t from-bg via-bg/75 to-transparent" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-fg-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Now onboarding founding clients — worldwide
        </motion.div>

        <h1 className="mt-6 text-balance text-[2.05rem] font-semibold leading-[1.05] sm:text-6xl sm:leading-[1.02] md:text-7xl">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.06 }}
            className="block"
          >
            Modern websites that
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.16 }}
            className="block text-aurora-animated text-glow"
          >
            win customers
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.26 }}
            className="block"
          >
            built in days, not months.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.36 }}
          className="mx-auto mt-7 max-w-2xl text-pretty text-base text-fg-muted sm:text-lg"
        >
          We design and build a custom, fully-working demo of your website{" "}
          <span className="text-fg">free, ready in a week</span> — then take it live with a fast,
          secure, enterprise-grade build.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.46 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Magnetic>
            <Button href="#contact" size="lg" data-cursor="Let's go" className="w-full sm:w-auto">
              Get my free demo
              <ArrowRight size={18} />
            </Button>
          </Magnetic>
          <Magnetic>
            <Button
              href="#how-it-works"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              See how it works
            </Button>
          </Magnetic>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-fg-faint"
        >
          <li className="flex items-center gap-1.5">
            <Clock size={14} className="text-primary" /> Demo ready in a week
          </li>
          <li className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-primary" /> No commitment
          </li>
          <li className="flex items-center gap-1.5">
            <Sparkles size={14} className="text-primary" /> You own everything
          </li>
        </motion.ul>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-line-strong p-1">
          <motion.span
            className="h-2 w-1 rounded-full bg-primary"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
