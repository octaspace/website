import { ChevronDown } from "lucide-react";

import type { Dictionary } from "@/lib/i18n";

import { Section } from "../../ui/section";

// Native <details>: opens without JavaScript, and the answers are in the HTML
// for search engines. The FAQPage JSON-LD comes from faqJsonLd, the same text.
export default function FAQ({ t }: { t: Dictionary["faq"] }) {
  return (
    <Section id="faq">
      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        <h2 className="text-center text-3xl font-semibold sm:text-5xl">
          {t.title}
        </h2>
        <div className="divide-border/15 border-border/15 flex flex-col divide-y border-y">
          {t.items.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="text-muted-foreground size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="text-muted-foreground mt-3 text-sm sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function faqJsonLd(t: Dictionary["faq"]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
