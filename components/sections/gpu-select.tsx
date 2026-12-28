"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

// A dropdown we draw ourselves: the browser's own list can't be styled.
export default function GpuSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { model: string; label: string }[];
  value: string;
  onChange: (model: string) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const selected = Math.max(0, options.findIndex((o) => o.model === value));

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].model);
    setOpen(false);
  };

  return (
    <div className="relative flex flex-col gap-1 text-sm">
      <span id={`${id}-label`}>{label}</span>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        className="border-border/15 bg-background focus-visible:ring-brand flex w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-base outline-none focus-visible:ring-2"
        onClick={() => (open ? setOpen(false) : show())}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") return setOpen(false);
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!open) return show();
            const step = e.key === "ArrowDown" ? 1 : -1;
            setActive((a) => Math.min(options.length - 1, Math.max(0, a + step)));
          } else if (open && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            pick(active);
          }
        }}
      >
        {options[selected]?.label}
        <ChevronDown aria-hidden className={`text-muted-foreground size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          ref={list}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="border-border/15 bg-background absolute top-full right-0 left-0 z-30 mt-1 max-h-64 overflow-y-auto overscroll-contain rounded-md border p-1 shadow-2xl [scrollbar-color:color-mix(in_oklab,var(--foreground)_25%,transparent)_transparent] [scrollbar-width:thin]"
        >
          {options.map((o, i) => (
            <li
              key={o.model}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === selected}
              className={`flex cursor-pointer items-center justify-between rounded px-3 py-2 text-base ${i === active ? "bg-brand/20" : ""}`}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(i)}
            >
              {o.label}
              {i === selected && <Check aria-hidden className="text-brand size-4" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
