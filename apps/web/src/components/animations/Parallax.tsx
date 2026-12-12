"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect, type ReactNode } from "react";
import { useMotionSafe } from "@/hooks/useReducedMotion";

interface ParallaxProps {
  children: ReactNode;
  /** Max vertical travel in px. Keep small (5-30) — this is a subtle depth
   * cue, not a scroll effect the visitor should consciously notice. */
  offset?: number;
  className?: string;
}

export default function Parallax({ children, offset = 20, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const motionSafe = useMotionSafe();
  const [isCoarsePointer, setIsCoarsePointer] = useState(true);

  useEffect(() => {
    setIsCoarsePointer(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const bounded = Math.max(-30, Math.min(30, offset));
  const y = useTransform(scrollYProgress, [0, 1], [-bounded, bounded]);

  if (!motionSafe || isCoarsePointer) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
