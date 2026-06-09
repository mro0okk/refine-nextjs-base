"use client";

import { useEffect, useState } from "react";

/** Pixel values mirror the --breakpoint-* tokens in globals.css (single source). */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

/** Current breakpoint + isAbove/isBelow helpers (§D). */
export function useBreakpoint() {
  const [width, setWidth] = useState<number>(0);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const breakpoint: Breakpoint =
    width >= BREAKPOINTS["2xl"]
      ? "2xl"
      : width >= BREAKPOINTS.xl
        ? "xl"
        : width >= BREAKPOINTS.lg
          ? "lg"
          : width >= BREAKPOINTS.md
            ? "md"
            : "sm";

  return {
    breakpoint,
    width,
    isAbove: (bp: Breakpoint) => width >= BREAKPOINTS[bp],
    isBelow: (bp: Breakpoint) => width < BREAKPOINTS[bp],
  };
}
