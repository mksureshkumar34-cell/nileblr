"use client";

import { useReducedMotion as useFramerReducedMotion } from "framer-motion";

/**
 * Returns true when the visitor has NOT asked for reduced motion — i.e. it's
 * safe to animate. Wraps Framer's hook so call sites read positively
 * ("if motionSafe") instead of double-negatives ("if !prefersReducedMotion").
 */
export function useMotionSafe(): boolean {
  const prefersReduced = useFramerReducedMotion();
  return !prefersReduced;
}
