"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMotionSafe } from "@/hooks/useReducedMotion";

interface AnimatedCounterProps {
  /** The value exactly as authored in CMS content, e.g. "16+", "500", "13". */
  value: string | number;
  duration?: number;
  className?: string;
}

interface ParsedValue {
  prefix: string;
  number: number;
  suffix: string;
  decimals: number;
}

function parseValue(raw: string | number): ParsedValue | null {
  const str = String(raw).trim();
  const match = str.match(/^(\D*)([\d,]*\.?\d+)(\D*)$/);
  if (!match) return null;
  const numeric = Number(match[2].replace(/,/g, ""));
  if (Number.isNaN(numeric)) return null;
  const decimalPart = match[2].split(".")[1];
  return { prefix: match[1], number: numeric, suffix: match[3], decimals: decimalPart ? decimalPart.length : 0 };
}

/**
 * Animates a number from 0 up to the value already present in CMS content
 * when it scrolls into view. Never invents a number — if the value doesn't
 * parse as numeric (e.g. "N/A"), it just renders the original text.
 */
export default function AnimatedCounter({ value, duration = 1.4, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const motionSafe = useMotionSafe();
  const parsed = parseValue(value);
  const [display, setDisplay] = useState(parsed ? 0 : null);

  useEffect(() => {
    if (!parsed || !inView) return;
    if (!motionSafe) {
      setDisplay(parsed.number);
      return;
    }
    const controls = animate(0, parsed.number, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Number(v.toFixed(parsed.decimals)))
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, motionSafe]);

  if (!parsed) {
    return (
      <span className={className} ref={ref}>
        {value}
      </span>
    );
  }

  const formatted = parsed.decimals ? display?.toFixed(parsed.decimals) : Math.round(display ?? 0).toLocaleString();

  return (
    <span className={className} ref={ref}>
      {parsed.prefix}
      {formatted}
      {parsed.suffix}
    </span>
  );
}
