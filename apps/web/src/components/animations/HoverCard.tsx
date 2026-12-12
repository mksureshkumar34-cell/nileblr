"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { useMotionSafe } from "@/hooks/useReducedMotion";

interface HoverCardProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  lift?: number;
}

/**
 * Adds a subtle lift + press micro-interaction to a card/button-like
 * element. Pointer-only by design — Framer's hover/tap gestures already
 * no-op gracefully on touch, so this degrades harmlessly on mobile.
 */
export default function HoverCard({ children, as = "div", className, lift = 4 }: HoverCardProps) {
  const motionSafe = useMotionSafe();
  const MotionTag = motion[as as "div"];

  if (!motionSafe) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      whileHover={{ y: -lift, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </MotionTag>
  );
}
