"use client";

import T from "@/components/site/ai-t";
import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="text-muted-foreground hover:text-foreground text-sm underline"
      onClick={() => navigator.clipboard.writeText(text).then(() => setDone(true), () => setDone(false))}
    >
      <T>{done ? "Copied" : "Copy"}</T>
    </button>
  );
}
