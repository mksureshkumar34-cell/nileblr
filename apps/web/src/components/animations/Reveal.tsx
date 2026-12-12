"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { duration, distance, easeOut, viewportMargin } from "@/config/animations";
import { useMotionSafe } from "@/hooks/useReducedMotion";

export type RevealType = "fade-up" | "fade" | "scale" | "slide-left" | "slide-right";

interface RevealProps {
  children: ReactNode;
  type?: RevealType;
  delay?: number;
  className?: string;
}

const variants: Record<RevealType, { hidden: Record<string, number>; visible: Record<string, number> }> = {
  "fade-up": { hidden: { opacity: 0, y: distance.md }, visible: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  scale: { hidden: { opacity: 0, scale: 0.96 }, visible: { opacity: 1, scale: 1 } },
  "slide-left": { hidden: { opacity: 0, x: distance.lg }, visible: { opacity: 1, x: 0 } },
  "slide-right": { hidden: { opacity: 0, x: -distance.lg }, visible: { opacity: 1, x: 0 } }
};

/**
 * Scroll-triggered reveal. Animates once when the element enters the
 * viewport (never re-triggers on scroll back up). This is the workhorse
 * used across most section components.
 */
export default function Reveal({ children, type = "fade-up", delay = 0, className }: RevealProps) {
  const motionSafe = useMotionSafe();
  const v = variants[type];

  if (!motionSafe) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: viewportMargin }}
      variants={v}
      transition={{ duration: duration.base, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
