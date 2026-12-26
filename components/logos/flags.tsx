import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// A flag per language, as inline SVG: emoji flags do not render on Windows
// (it shows the letters "DE", "IT" instead). English uses the UK flag. Plain
// shapes, no clipPath or ids, so any number of copies can share a page.
const shapes: Record<Locale, React.ReactNode> = {
  en: (
    <>
      <path fill="#012169" d="M0 0h640v480H0z" />
      <path
        fill="#fff"
        d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0z"
      />
      <path
        fill="#C8102E"
        d="m424 281 216 159v40L369 281zm-184 20 6 35L54 480H0zM640 0v3L391 191l2-44L590 0zM0 0l239 176h-60L0 42z"
      />
      <path fill="#fff" d="M241 0v480h160V0zM0 160v160h640V160z" />
      <path fill="#C8102E" d="M0 193v96h640v-96zM273 0v480h96V0z" />
    </>
  ),
  de: (
    <>
      <path fill="#000" d="M0 0h640v160H0z" />
      <path fill="#D00" d="M0 160h640v160H0z" />
      <path fill="#FFCE00" d="M0 320h640v160H0z" />
    </>
  ),
  it: (
    <>
      <path fill="#009246" d="M0 0h214v480H0z" />
      <path fill="#fff" d="M213 0h214v480H213z" />
      <path fill="#CE2B37" d="M426 0h214v480H426z" />
    </>
  ),
  uk: (
    <>
      <path fill="#0057B7" d="M0 0h640v240H0z" />
      <path fill="#FFD700" d="M0 240h640v240H0z" />
    </>
  ),
  ru: (
    <>
      <path fill="#fff" d="M0 0h640v160H0z" />
      <path fill="#0039A6" d="M0 160h640v160H0z" />
      <path fill="#D52B1E" d="M0 320h640v160H0z" />
    </>
  ),
  zh: (
    <>
      <path fill="#EE1C25" d="M0 0h640v480H0z" />
      <path fill="#FF0" d="M120 48 136 98 188 98 146 128 162 178 120 148 78 178 94 128 52 98 104 98zM219 60 231 47 222 32 238 39 249 26 248 43 264 50 247 54 245 71 236 56zM264 99 280 92 277 74 290 87 305 79 297 95 309 107 292 104 284 120 281 102zM265 161 282 161 287 144 293 160 311 160 297 171 303 187 288 177 275 188 279 171zM221 201 238 207 248 194 248 211 264 217 247 222 246 239 237 225 220 229 231 216z" />
    </>
  ),
};

export default function Flag({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 640 480"
      aria-hidden="true"
      className={cn("h-3.5 w-auto shrink-0 rounded-[2px]", className)}
    >
      {shapes[locale]}
    </svg>
  );
}
