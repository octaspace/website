"use client";

import { useEffect } from "react";

// Page-wide motion: sections rise in, cards catch the light, [data-count] numbers count up.
export default function MarketFx() {
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count), text = el.textContent, start = performance.now();
      const step = (now: number) => {
        const k = Math.min((now - start) / 1400, 1);
        el.textContent = k < 1 ? Math.round(end * (1 - (1 - k) ** 3)).toLocaleString(document.documentElement.lang || "en") : text;
        if (k < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const watch = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        watch.unobserve(target);
        if (target.matches("[data-count]")) count(target as HTMLElement);
        else target.animate([{ opacity: 0, transform: "translateY(36px)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    // Only what is still below the screen, so nothing already visible blinks.
    main.querySelectorAll("section, [data-count]").forEach((el) => {
      if (el.matches("[data-count]") || el.getBoundingClientRect().top > innerHeight) watch.observe(el);
    });

    let lit: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>("li.glass-1");
      if (lit && lit !== card) lit.style.backgroundImage = "";
      lit = card;
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.backgroundImage = `radial-gradient(260px circle at ${e.clientX - box.left}px ${e.clientY - box.top}px, color-mix(in oklab, var(--brand) 22%, transparent), transparent 70%)`;
    };
    main.addEventListener("pointermove", move);

    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      main.removeEventListener("pointermove", move);
    };
  }, []);

  return null;
}
