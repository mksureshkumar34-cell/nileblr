"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Section } from "@/lib/api";
import { useMotionSafe } from "@/hooks/useReducedMotion";

export default function HeroSection({ section }: { section: Section }) {
  const slides = section.items?.length
    ? section.items.map((it: any, i: number) => ({
        label: it.label || "",
        headline: it.headline || "",
        bg: section.images?.[i]?.src || section.images?.[0]?.src,
        position: typeof it.position === "string" ? it.position : undefined
      }))
    : section.images?.map((img, i) => ({
        label: "",
        headline: img.alt || "",
        bg: img.src,
        position: undefined as string | undefined
      })) || [];

  const [active, setActive] = useState(0);
  const motionSafe = useMotionSafe();
  const buttons = section.buttons || [];

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  if (!slides.length) return null;

  const current = slides[active];
  const textTransition = motionSafe ? { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } : { duration: 0 };

  return (
    <section className="hero" aria-label="Hero">
      {slides.map((s, i) =>
        s.bg ? (
          <div
            key={i}
            className={`hero-bg${motionSafe && i === active ? " hero-bg-active" : ""}`}
            style={{ backgroundImage: `url(${s.bg})`, opacity: i === active ? 1 : 0, ...(s.position ? { backgroundPosition: s.position } : {}) }}
            aria-hidden="true"
          />
        ) : null
      )}
      <div className="hero-scrim" aria-hidden="true" />
      <div className="container hero-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="hero-copy"
            initial={motionSafe ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motionSafe ? { opacity: 0, y: -10 } : undefined}
            transition={textTransition}
          >
            {current.label && (
              <motion.div
                className="hero-label"
                initial={motionSafe ? { opacity: 0, y: 8 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...textTransition, delay: 0.05 }}
              >
                {current.label}
              </motion.div>
            )}
            <motion.h1
              initial={motionSafe ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...textTransition, delay: 0.12 }}
            >
              {current.headline}
            </motion.h1>
            {buttons.length > 0 && (
              <motion.div
                className="hero-actions"
                initial={motionSafe ? { opacity: 0, y: 12 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...textTransition, delay: 0.22 }}
              >
                {buttons.map((b, i) => (
                  <Link key={i} href={b.href || "#"} className={`button ${b.variant || (i === 0 ? "primary" : "outline")}`}>
                    {b.label}
                  </Link>
                ))}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
        {slides.length > 1 && (
          <div className="hero-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === active}
                className={i === active ? "active" : ""}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
