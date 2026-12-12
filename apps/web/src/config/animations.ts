// Single source of truth for motion timing across the site.
// Keep every animation component reading from here rather than hardcoding
// durations/easing so the overall "intensity" can be tuned in one place.

export const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const duration = {
  fast: 0.18,
  base: 0.4,
  slow: 0.7
};

export const distance = {
  sm: 12,
  md: 24,
  lg: 40
};

export const stagger = {
  children: 0.08,
  delayStart: 0.05
};

export const parallax = {
  sm: 10,
  md: 20,
  lg: 30
};

// rootMargin used by whileInView / useInView so reveals fire a little before
// the element is fully on screen, not right at the viewport edge.
export const viewportMargin = "-10% 0px -10% 0px";
