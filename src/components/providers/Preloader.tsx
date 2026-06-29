"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/layout/Logo";

/**
 * Branded intro curtain shown once per session. Counts to 100, then the panel
 * splits/slides away to reveal the page. Skipped for reduced-motion users.
 */
export function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) return;
    if (sessionStorage.getItem("webby-introduced")) return;

    setShow(true);
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const duration = 1300;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("webby-introduced", "1");
        setTimeout(() => {
          setShow(false);
          document.body.style.overflow = "";
        }, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-bg"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Logo className="scale-150" />
          </motion.div>

          <div className="mt-10 h-px w-56 overflow-hidden bg-white/10">
            <motion.div
              className="h-full"
              style={{ background: "var(--aurora)", width: `${count}%` }}
            />
          </div>
          <div className="mt-4 font-[family-name:var(--font-mono,var(--font-display))] text-sm tabular-nums text-fg-muted">
            {count}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
