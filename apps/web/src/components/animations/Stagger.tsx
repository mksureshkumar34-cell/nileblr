"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { distance, duration, easeOut, stagger, viewportMargin } from "@/config/animations";
import { useMotionSafe } from "@/hooks/useReducedMotion";

interface StaggerProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger.children, delayChildren: stagger.delayStart }
  }
};

/**
 * Wraps a group of siblings (a grid of cards, a list of nav links) so each
 * StaggerItem child reveals in sequence rather than all at once. Pair with
 * StaggerItem below, not arbitrary children.
 */
export function Stagger({ children, as = "div", className }: StaggerProps) {
  const motionSafe = useMotionSafe();
  const MotionTag = motion[as as "div"];

  if (!motionSafe) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag className={className} initial="hidden" whileInView="visible" viewport={{ once: true, margin: viewportMargin }} variants={container}>
      {children}
    </MotionTag>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

const item = {
  hidden: { opacity: 0, y: distance.sm },
  visible: { opacity: 1, y: 0, transition: { duration: duration.base, ease: easeOut } }
};

export function StaggerItem({ children, as = "div", className }: StaggerItemProps) {
  const motionSafe = useMotionSafe();
  const MotionTag = motion[as as "div"];

  if (!motionSafe) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag className={className} variants={item}>
      {children}
    </MotionTag>
  );
}
