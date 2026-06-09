"use client";

import { useEffect, useRef, useState } from "react";

/** Debounced ResizeObserver on a ref'd element -> { width, height } (§H). */
export function useResize<T extends HTMLElement = HTMLDivElement>(delay = 150) {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver((entries) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const rect = entries[0]?.contentRect;
        if (rect) setSize({ width: rect.width, height: rect.height });
      }, delay);
    });
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [delay]);

  return { ref, ...size };
}
