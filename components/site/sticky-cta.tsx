"use client";

import { useEffect, useState } from "react";

// Keeps the main action within reach once the hero button has scrolled away.
export default function StickyCta({ href, label, note }: { href: string; label: string; note: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      setShown(window.scrollY > 700 && !nearEnd);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className={`bg-background/90 border-border/15 fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl items-center justify-between gap-4 rounded-2xl border p-3 pl-5 shadow-2xl backdrop-blur transition duration-300 ${shown ? "" : "invisible translate-y-24 opacity-0"}`}>
      <span className="text-muted-foreground text-sm">{note}</span>
      <a href={href} target="_blank" rel="noopener" className="bg-brand shrink-0 rounded-lg px-5 py-3 text-sm font-semibold text-white">{label} →</a>
    </div>
  );
}
