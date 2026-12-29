import type { ReactNode } from "react";

// Small, dependency-free syntax colouring for the curl, Python and JavaScript examples.
const rules: [className: string, pattern: string][] = [
  ["text-[#ce9178]", String.raw`"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|https?://[^\s"']+`],
  ["text-[#8b949e] italic", String.raw`(?<![^\s])(?:#|//)[^\n]*`],
  ["text-[#c586c0]", String.raw`\b(?:curl|import|from|as|export|default|const|let|var|async|await|function|return|new|if|else|for|while|in|of|with)\b`],
  ["text-[#9cdcfe]", String.raw`(?<![^\s])--?[A-Za-z][\w-]*`],
  ["text-[#569cd6]", String.raw`\b(?:True|False|None|true|false|null|undefined)\b|\$[A-Z_]+`],
  ["text-[#b5cea8]", String.raw`\b\d+(?:\.\d+)?\b`],
  ["text-[#4ec9b0]", String.raw`\b[A-Z][a-z]\w*`],
  ["text-[#dcdcaa]", String.raw`\b[A-Za-z_]\w*(?=\()`],
  ["text-[#9cdcfe]", String.raw`\b[A-Za-z_]\w*(?=\s*[:=])|(?<=\.)[A-Za-z_]\w*`],
];
const tokens = new RegExp(rules.map(([, pattern]) => `(${pattern})`).join("|"), "g");

export function paint(code: string) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(tokens)) {
    out.push(<span key={`t${last}`}>{code.slice(last, match.index)}</span>);
    out.push(<span key={match.index} className={rules[match.slice(1).findIndex(Boolean)][0]}>{match[0]}</span>);
    last = match.index + match[0].length;
  }
  out.push(<span key={`t${last}`}>{code.slice(last)}</span>);
  return out;
}
