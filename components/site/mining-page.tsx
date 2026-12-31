import { tr } from "@/components/site/octaai-i18n";
import { consoleMining } from "@/components/site/mining-links";
import { ArrowUpRight, BookOpen, Cpu } from "lucide-react";

import { AudienceArt, CostArt, EarnArt, GpuCpuArt, MarketplaceArt, MultiGpuArt, NotCloudArt, PowerArt, SingleGpuArt, stepArt, VignetteCard } from "@/components/site/mining-cards";
import { MiningSticky } from "@/components/site/mining-convert";
import MiningPicker from "@/components/site/mining-picker";
import MiningFacts from "@/components/site/mining-facts";
import { miningSections } from "@/components/site/mining-copy-sections";
import { miningFaq } from "@/components/site/mining-copy-faq";
import { miningCards } from "@/components/site/mining-copy-cards";
import { miningCopy } from "@/components/site/mining-copy";
import type { Locale } from "@/lib/i18n";
import MiningHeroIllustration from "@/components/site/mining-hero";
import heroFx from "@/components/site/mining-hero.module.css";
import MiningMarket from "@/components/site/mining-market";
import ArtSlot from "@/components/site/art-slot";
import MiningCalculator from "@/components/sections/mining-calculator";
import RisingLargeIllustration from "@/components/illustrations/rising-large";
import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import { Button } from "@/components/ui/button";
import Glow from "@/components/ui/glow";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getOctaNetworkSnapshot } from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

const guide = "https://docs.octa.space/mining/rented-nodes";

// Put files in public/mining/ and set the path, e.g. "/mining/hero.webp".
// An empty string shows the built-in animation.
const art = {
  hero: "",
  steps: ["", "", "", ""],
};

const heading = "text-center text-3xl font-semibold text-balance sm:text-5xl";

function Cards({ title, description, items }: { title: string; description?: string; items: { title: string; text: string; Art: () => React.ReactNode }[] }) {
  return (
    <Section className="md:py-10">
      <div className="max-w-container mx-auto flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h2 className={heading}>{title}</h2>
          {description && <p className="text-muted-foreground text-center sm:text-lg">{description}</p>}
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {items.map(({ title, text, Art }) => (
            <VignetteCard key={title} title={title} text={text} tall={Boolean(description)}>
              <Art />
            </VignetteCard>
          ))}
        </ul>
      </div>
    </Section>
  );
}



const url = "https://octa.space/gpu-mining";
const pageLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: "Rent GPUs for Crypto Mining",
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "OctaSpace", url: "https://octa.space/" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "OctaSpace", item: "https://octa.space/" },
        { "@type": "ListItem", position: 2, name: miningCopy.en.nav, item: url },
      ],
    },
  ],
};



export default async function MiningPage({ locale }: { locale: Locale }) {
  const copy = miningCopy[locale];
  const cards = miningCards[locale];
  const t = miningSections[locale];
  const faq = miningFaq[locale];
  const steps = [1, 3, 5, 7].map((i) => [t[i], t[i + 1]]);
  const videoSteps = t.slice(14, 17);
  const { network, gpus } = await getOctaNetworkSnapshot();
  const rent = consoleMining;

  return (
    <main className="flex-1">
      {locale === "en" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }}
      />
      <Section data-placement="hero" className="relative overflow-hidden">
        <Glow variant="top" className="opacity-60" />
        <div className="max-w-container relative mx-auto grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <h1 className={`${heroFx.title} pb-1 text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-6xl sm:leading-[1.08]`}>
              {copy.title}
            </h1>
            <p className="text-muted-foreground max-w-xl text-lg">
              {copy.subtitle}
            </p>
            <MiningPicker initial={gpus} locale={locale} href={rent} />
            <a href="#how" className="text-muted-foreground hover:text-foreground text-sm underline underline-offset-4">{copy.how}</a>
          </div>
          {art.hero ? (
            <ArtSlot src={art.hero} alt="Mining on OctaSpace" icon={Cpu} className="aspect-[4/3]" />
          ) : (
            <MiningHeroIllustration />
          )}
        </div>
        <MiningFacts />
      </Section>

      <MiningSticky initial={gpus} locale={locale} href={rent} label={copy.cta} />

      <Cards
        title={cards[0]}
        items={[
          { title: cards[1], Art: MarketplaceArt, text: cards[2] },
          { title: cards[3], Art: NotCloudArt, text: cards[4] },
          { title: cards[5], Art: AudienceArt, text: cards[6] },
        ]}
      />

      <Cards
        title={cards[7]}
        description={cards[8]}
        items={[
          { title: cards[9], Art: SingleGpuArt, text: cards[10] },
          { title: cards[11], Art: MultiGpuArt, text: cards[12] },
          { title: cards[13], Art: GpuCpuArt, text: cards[14] },
        ]}
      />

      <Cards
        title={cards[15]}
        items={[
          { title: cards[16], Art: CostArt, text: cards[17] },
          { title: cards[18], Art: PowerArt, text: cards[19] },
          { title: cards[20], Art: EarnArt, text: cards[21] },
        ]}
      />

      <MiningMarket stats={network} gpus={gpus} locale={locale} />

      <Section id="how">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <h2 className={heading}>{t[0]}</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([name, text], i) => {
              const Art = stepArt[i];
              return (
                <VignetteCard key={name} title={`${i + 1}. ${name}`} text={text}>
                  {art.steps[i] ? (
                    <ArtSlot src={art.steps[i]} alt={`Screenshot: ${name}`} icon={Cpu} className="size-full" />
                  ) : (
                    <Art />
                  )}
                </VignetteCard>
              );
            })}
          </ol>
          <a
            href={guide}
            {...linkTarget(guide)}
            className="group glass-1 border-brand/40 hover:border-brand focus-visible:ring-brand flex flex-col items-start gap-4 rounded-2xl border p-6 transition-colors outline-none focus-visible:ring-2 sm:flex-row sm:items-center [background:radial-gradient(60%_140%_at_100%_50%,color-mix(in_oklab,var(--brand)_18%,transparent),transparent)]"
          >
            <span aria-hidden className="bg-brand/15 text-brand flex size-12 shrink-0 items-center justify-center rounded-xl">
              <BookOpen className="size-6" />
            </span>
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-lg font-semibold">{t[9]}</span>
              <span className="text-muted-foreground text-sm">{t[10]}</span>
            </span>
            <span className="bg-foreground text-background inline-flex h-10 items-center gap-2 self-stretch justify-center rounded-md px-5 text-sm font-medium sm:self-auto">
              {t[11]}
              <ArrowUpRight aria-hidden className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </Section>

      <Section id="calculator" className="md:py-10">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <h2 className={heading}>{t[12]}</h2>
          <MiningCalculator initial={gpus} locale={locale} />
        </div>
      </Section>

      <Section id="tutorial" className="md:py-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <h2 className={heading}>{t[13]}</h2>
          <iframe
            className="border-border/15 aspect-video w-full rounded-2xl border"
            src="https://www.youtube-nocookie.com/embed/3T6hv4JVMDs?enablejsapi=1"
            title={tr(locale, "Mine crypto without buying a GPU: OctaSpace tutorial")}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
          />
          <ol className="text-muted-foreground list-decimal pl-5">
            {videoSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <a href="https://www.youtube.com/watch?v=3T6hv4JVMDs" {...linkTarget("https://youtube.com")} className="underline underline-offset-4">
            {t[17]}
          </a>
        </div>
      </Section>

      <FAQ t={faq} />
      {/* One block: the text, then the horizon rising under it, lit by a single glow. */}
      <section className="relative overflow-hidden px-4 pt-20 [background:radial-gradient(60%_60%_at_50%_100%,color-mix(in_oklab,var(--brand)_20%,transparent),transparent)] sm:pt-28">
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-8 text-center">
          <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            {t[18]}
          </h2>
          <Button variant="glow" size="lg" asChild>
            <a href={rent} {...linkTarget(rent)}>{copy.cta}</a>
          </Button>
        </div>
        {/* The padding leaves room for the arc's own light above it. */}
        <div aria-hidden className="max-w-container -mx-4 h-72 px-4 pt-20 sm:mx-auto [mask-image:linear-gradient(#000_55%,transparent)] [&_[data-slot=glow]]:hidden">
          <RisingLargeIllustration />
        </div>
      </section>
    </main>
  );
}
