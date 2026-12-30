import StickyCta from "@/components/site/sticky-cta";
import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import { finetuneCopy } from "@/components/site/finetune-copy";
import type { Locale } from "@/lib/i18n";
import { GpuRentButton } from "@/components/site/gpu-offers";
import FinetuneVolumes from "@/components/site/finetune-volumes";
import { Memory, Pipeline, Weights } from "@/components/site/finetune-art";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getOctaNetworkSnapshot } from "@/lib/octa-network";

const docs = "https://docs.octa.space/compute";
const h2 = "text-center text-3xl font-semibold text-balance sm:text-5xl";
const card = "glass-1 border-border/10 rounded-2xl border p-6";
const muted = "text-muted-foreground";
const note = `${muted} mx-auto max-w-3xl text-center text-sm`;
const wrap = "max-w-container mx-auto flex flex-col gap-10";

export default async function FineTunePage({ locale }: { locale: Locale }) {
  const t = finetuneCopy(locale);
  const { gpus } = await getOctaNetworkSnapshot();
  const market = siteConfig.console.compute;
  const cheapest = gpus.filter((g) => t.gpus.some(([match]) => g.model.includes(match))).flatMap((g) => (g.price === null ? [] : [g.price]));
  const from = cheapest.length ? t.ui.from.replace("{p}", `$${Math.min(...cheapest).toFixed(2)}`) : t.ui.payg;
  const buttons = (apps: string) => (
    <div className="flex flex-wrap justify-center gap-4">
      <Button size="lg" asChild><a href={market} target="_blank" rel="noopener">{t.explore}</a></Button>
      <Button size="lg" variant="outline" asChild><a href={`${docs}/applications`} target="_blank" rel="noopener">{apps}</a></Button>
    </div>
  );
  const grid = (items: string[][], cols: string) => (
    <div className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map(([title, text]) => (
        <div key={title} className={card}><h3 className="text-xl font-semibold">{title}</h3><p className={`${muted} mt-2 text-sm`}>{text}</p></div>
      ))}
    </div>
  );

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(t.faq)) }} />

      <Section>
        <div className="max-w-container mx-auto grid items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase">{t.eyebrow}</p>
            <h1 className="from-foreground via-foreground to-brand bg-linear-to-br bg-clip-text pb-2 text-4xl font-semibold tracking-tight text-balance text-transparent sm:text-6xl">{t.h1}</h1>
            <p className={`${muted} text-lg`}>{t.intro}</p>
            {buttons(t.apps)}
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {[t.ui.onGpus.replace("{from}", from), t.ui.noSub, t.ui.noBuy].map((item) => (
                <li key={item}><span aria-hidden className="text-brand mr-2">✓</span>{item}</li>
              ))}
            </ul>
          </div>
          <Pipeline />
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t.why[0]}</h2>
          <div className={`${muted} mx-auto flex max-w-3xl flex-col gap-4 text-center text-lg`}><p>{t.why[1]}</p><p>{t.why[2]}</p></div>
          {grid(t.benefits, "lg:grid-cols-3")}
        </div>
      </Section>

      <FinetuneVolumes locale={locale} />

      <Section id="gpus">
        <div className={wrap}>
          <h2 className={h2}>{t.gpuTitle}</h2>
          <p className={`${muted} text-center text-lg`}>{t.gpuIntro}</p>
          <div className="grid gap-4 md:grid-cols-2">
            {t.gpus.map(([match, name, vram, type, text]) => {
              const offers = gpus.filter((g) => g.model.includes(match));
              const free = offers.reduce((sum, g) => sum + g.available, 0);
              const prices = offers.flatMap((g) => (g.price === null ? [] : [g.price]));
              return (
                <div key={match} className="border-brand/30 bg-brand/5 hover:border-brand flex flex-col gap-4 rounded-2xl border p-6 transition duration-300 motion-safe:hover:-translate-y-1 sm:p-8">
                  <h3 className="text-lg font-semibold">{name}</h3>
                  {match === "RTX 4090" && <p className="border-brand text-brand w-fit rounded-full border px-3 py-1 text-xs font-semibold">{t.ui.start}</p>}
                  <p><span className="text-5xl font-semibold tracking-tight">{vram}</span> <span className={muted}>{type} VRAM</span></p>
                  <Memory gb={parseInt(vram, 10)} />
                  <p className={`${muted} flex-1 text-sm`}>{text}</p>
                  {free > 0 && prices.length > 0 && <p className="text-sm tabular-nums">{t.ui.available.replace("{n}", String(free)).replace("{p}", `$${Math.min(...prices).toFixed(2)}`)}</p>}
                  <GpuRentButton initial={gpus} match={match} href={market} name={match} locale={locale} />
                </div>
              );
            })}
          </div>
          <p className={note}>{t.gpuNote}</p>
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t.methodsTitle}</h2>
          <p className={`${muted} mx-auto max-w-2xl text-center text-lg`}>{t.methodsIntro}</p>
          <div className="grid gap-4 lg:grid-cols-3">
            {t.methods.map(([short, name, text], i) => (
              <div key={short} className={card}><div className="mb-6"><Weights method={i} /></div><p className="text-brand text-4xl font-semibold">{short}</p><h3 className="mt-2 font-semibold">{name}</h3><p className={`${muted} mt-3 text-sm`}>{text}</p></div>
            ))}
          </div>
          <p className={note}>{t.weightsKey}</p>
          <p className={note}>{t.methodsNote}</p>
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t.toolsTitle}</h2>
          <p className={`${muted} text-center text-lg`}>{t.toolsIntro}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.tools.map(([title, text], i) => (
              <a key={title} href={`${docs}/${i === 3 ? "configure" : "applications"}`} target="_blank" rel="noopener" className={`${card} hover:border-brand flex flex-col gap-3`}>
                <h3 className="text-xl font-semibold">{title}</h3><p className={`${muted} flex-1 text-sm`}>{text}</p><span className="text-brand text-sm">{t.toolsLink}</span>
              </a>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t.stepsTitle}</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map(([title, text], i) => (
              <li key={title} className="relative pt-2"><span aria-hidden className="from-brand absolute top-8 right-[-1.5rem] left-16 hidden h-px bg-linear-to-r to-transparent lg:block" /><span className="border-brand/50 bg-brand/10 text-brand flex size-12 items-center justify-center rounded-full border font-semibold">0{i + 1}</span><h3 className="mt-2 font-semibold">{title}</h3><p className={`${muted} mt-2 text-sm`}>{text}</p></li>
            ))}
          </ol>
          <p className={note}>{t.stepsNote}</p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          <h2 className={h2}>{t.cloudTitle}</h2>
          <p className={`${muted} text-center text-lg`}>{t.cloudIntro}</p>
          <ul className="mx-auto list-disc pl-5">{t.cloud.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className={note}>{t.cloudNote}</p>
        </div>
      </Section>

      <FAQ t={t.faq} />
      <StickyCta href={market} label={t.explore} note={from} />

      <Section className="text-center">
        <div className="flex flex-col items-center gap-6">
          <h2 className={h2}>{t.endTitle}</h2>
          <p className={`${muted} text-lg`}>{t.endText}</p>
          {buttons(t.endApps)}
        </div>
      </Section>
    </main>
  );
}
