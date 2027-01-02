"use client";

import { useEffect, useRef, useState } from "react";

// True while enough of the element is on screen, so demos don't play unseen.
export function useInView<T extends HTMLElement>(threshold = 0.6) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}
