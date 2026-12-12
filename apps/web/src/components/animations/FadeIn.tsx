"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { duration, distance, easeOut } from "@/config/animations";
import { useMotionSafe } from "@/hooks/useReducedMotion";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: ElementType;
  className?: string;
}

/**
 * Mount-time fade + rise. Use for above-the-fold content (hero copy, page
 * headers) that should animate in once, on load, regardless of scroll
 * position — not for content further down the page (use Reveal for that).
 */
export default function FadeIn({ children, delay = 0, y = distance.sm, as = "div", className }: FadeInProps) {
  const motionSafe = useMotionSafe();
  const MotionTag = motion[as as "div"];

  if (!motionSafe) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.base, delay, ease: easeOut }}
    >
      {children}
    </MotionTag>
  );
}
