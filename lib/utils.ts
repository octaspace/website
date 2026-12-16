import { type ClassValue,clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// External links open in a new tab; site paths and mailto: stay in place.
// Never `noreferrer`: the console tells visitors from octa.space by the Referer
// (the browser sends the bare origin, no path). `noopener` is what protects the page.
export function linkTarget(href: string) {
  return /^https?:\/\//.test(href)
    ? { target: "_blank", rel: "noopener" }
    : {}
}
