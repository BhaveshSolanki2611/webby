"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Signature custom cursor: a blend-mode dot that tracks the pointer 1:1, plus a
 * springy ring that lags behind and morphs over interactive elements. Disabled
 * on touch / coarse-pointer devices (native cursor stays).
 *
 * Add `data-cursor="view"` (or any label) to an element to show a labelled
 * cursor; add `data-cursor="hover"` for the enlarged ring without a label.
 */
export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.5 });

  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest<HTMLElement>(
        "a, button, input, textarea, select, [data-cursor]",
      );
      if (el) {
        setHovering(true);
        const c = el.getAttribute("data-cursor");
        setLabel(c && c !== "hover" ? c : null);
      } else {
        setHovering(false);
        setLabel(null);
      }
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringScale = label ? 2.6 : hovering ? 1.9 : down ? 0.8 : 1;

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x, y }}
        animate={{ scale: hovering ? 0 : down ? 0.6 : 1 }}
        transition={{ duration: 0.18 }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: ringScale,
          backgroundColor: label
            ? "rgba(34,211,238,0.95)"
            : hovering
              ? "rgba(34,211,238,0.10)"
              : "rgba(34,211,238,0)",
          borderColor: hovering ? "rgba(34,211,238,0.9)" : "rgba(34,211,238,0.6)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
      {label && (
        <motion.div
          className="cursor-label"
          style={{ x: ringX, y: ringY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {label}
        </motion.div>
      )}
    </>
  );
}
