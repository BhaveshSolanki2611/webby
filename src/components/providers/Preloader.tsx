"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/layout/Logo";

/**
 * Branded intro curtain shown once per session. Counts to 100, then the panel
 * splits/slides away to reveal the page. Skipped for reduced-motion users.
 */
export function Preloader() {
  // Disabled blocking intro curtain so hero CTAs are immediately usable on desktop & mobile.
  return null;
}
