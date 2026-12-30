import { gpuUses } from "@/components/site/gpu-uses";
import { localFaq } from "@/components/site/gpu-extra";
import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import GpuOffers, { GpuAvailability, GpuHeadline, GpuRentButton } from "@/components/site/gpu-offers";
import MiningGpuModel from "@/components/site/mining-gpu-model";
import heroFx from "@/components/site/mining-hero.module.css";
import { Button } from "@/components/ui/button";
import Glow from "@/components/ui/glow";
import { Section } from "@/components/ui/section";
import { gpuT } from "@/components/site/gpu-copy";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import { getOctaNetworkSnapshot } from "@/lib/octa-network";

export type GpuInfo = {
  name: string;
  match: string; // part of the model name the API returns
  intro: string;
  stats: string[][];
  usesTitle: string;
  closing: string;
  columns: string[];
  specs: string[][];
  uses: string[][];
  compare: string[][]; // [card, API match, memory, bandwidth, CUDA cores]
  models: [string, number][]; // [label, billions of parameters]
  memory: number; // GB per card
  model3d?: string;
  modelCredit?: { title: string; author: string; source: string };
  faq: { title: string; items: { question: string; answer: string }[] };
};

const heading = "text-center text-3xl font-semibold text-balance sm:text-5xl";

// On phones there is no room for columns: each row becomes a block, with the
// column name above its value. A value shared by every column is shown once.
function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  const columns = head.length - 1;
  return (
    <div className="glass-1 border-border/10 overflow-hidden rounded-2xl border sm:overflow-x-auto">
      <table className="block w-full text-left text-sm sm:table">
        <thead className="bg-brand/10 max-sm:hidden">
          <tr>{head.map((c) => <th key={c} scope="col" className="p-4 font-semibold">{c}</th>)}</tr>
        </thead>
        <tbody className="block sm:table-row-group">
          {rows.map(([label, ...values]) => {
            const same = values.length > 1 && values.every((v) => v === values[0]);
            return (
              <tr key={label} className={`border-border/10 grid gap-x-3 gap-y-3 border-t p-4 first:border-t-0 sm:table-row sm:p-0 sm:first:border-t ${columns === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                <th scope="row" className="col-span-full block font-semibold sm:table-cell sm:p-4 sm:font-medium">{label}</th>
                {values.map((v, i) => (
                  <td key={i} className={`text-muted-foreground block min-w-0 break-words tabular-nums sm:table-cell sm:p-4 ${same ? (i ? "max-sm:hidden" : "col-span-full") : ""}`}>
                    {!same && <span className="text-brand block text-xs font-medium sm:hidden">{head[i + 1]}</span>}
                    {v}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default async function GpuPage({ gpu, locale }: { gpu: GpuInfo; locale: Locale }) {
  const t = gpuT(locale);
  const en = locale === "en";
  const use = en ? gpu : gpuUses[locale]?.[gpu.name];
  const name = gpu.name;
  const upTo = (v: string) => v.replace("Up to", t("Up to")).replace("By the minute", t("By the minute"));
  const statLabel = (l: string) => (en ? l : t(l.includes("bandwidth") ? "memory bandwidth" : l.includes("memory") ? "memory" : l));
  const { gpus } = await getOctaNetworkSnapshot();
  const rent = siteConfig.console.compute;

  const faq = en ? gpu.faq : localFaq[locale]?.(gpu.name);

  return (
    <main className="flex-1">
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }} />}

      <Section className="relative overflow-hidden pt-10 md:pt-16">
        <Glow variant="top" className="opacity-40" />
        <div className="max-w-container relative mx-auto grid items-center gap-8 lg:min-h-[36rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="relative z-10 flex flex-col items-start gap-6">
            <GpuHeadline locale={locale} initial={gpus} match={gpu.match} name={gpu.name} className={`pb-1 text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-6xl sm:leading-[1.08]`} />
            <GpuAvailability locale={locale} initial={gpus} match={gpu.match} />
            <p className="text-muted-foreground max-w-xl text-lg">{en ? gpu.intro : t("{name} with {mem} GB of memory, rented from independent providers and billed by the minute.", { name, mem: gpu.memory })}</p>
            <div className="flex flex-wrap gap-4">
              <GpuRentButton locale={locale} initial={gpus} match={gpu.match} href={rent} name={gpu.name} />
              <Button variant="outline" size="lg" className="h-12 rounded-lg px-6 text-base" asChild>
                <a href="#prices">{t("See live prices")}</a>
              </Button>
            </div>
          </div>
          {/* The card floats in a projector beam, in front of its memory size. */}
          <div className="relative aspect-[5/4] w-full lg:w-[calc(100%+7rem)] lg:-translate-x-6">
            <span aria-hidden className="absolute inset-x-0 top-0 text-center text-[clamp(5rem,22vw,13rem)] leading-none font-bold tracking-[-0.06em] whitespace-nowrap text-transparent [-webkit-text-stroke:2px_color-mix(in_oklab,var(--foreground)_42%,transparent)] [mask-image:linear-gradient(black_65%,transparent)] lg:text-[11rem] xl:text-[13rem]">
              {gpu.memory} GB
            </span>
            <span aria-hidden className="from-brand/20 absolute inset-x-[8%] top-[35%] bottom-[14%] bg-linear-to-t to-transparent blur-md [clip-path:polygon(0_0,100%_0,72%_100%,28%_100%)]" />
            <svg viewBox="-250 -60 500 120" className="text-brand absolute inset-x-0 bottom-0 opacity-70 w-full overflow-visible" fill="none" stroke="currentColor" aria-hidden>
              <ellipse rx="240" ry="52" opacity=".15" />
              <ellipse rx="190" ry="41" opacity=".45" strokeDasharray="2 7" className={heroFx.dashes} />
              <ellipse rx="130" ry="28" opacity=".8" fill="currentColor" fillOpacity=".16" />
              {[0, 1].map((i) => (
                <ellipse key={i} rx="130" ry="28" className={heroFx.ring} style={{ animationDelay: `${-i * 1.8}s` }} />
              ))}
            </svg>
            <div className="absolute inset-x-0 top-[8%] bottom-[8%]">
              <MiningGpuModel src={gpu.model3d} autoOrient={Boolean(gpu.model3d)} zoom={1.08} />
            </div>
          </div>
        </div>
        <dl className="max-w-container border-border/10 divide-border/10 relative mx-auto mt-8 grid grid-cols-2 border-y lg:grid-cols-4 lg:divide-x">
          {gpu.stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse px-4 py-5 text-center">
              <dt className="text-muted-foreground text-sm">{statLabel(label)}</dt>
              <dd className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{upTo(value)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="prices" className="md:py-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <h2 className={heading}>{t("{name} rental price per hour", { name })}</h2>
          <GpuOffers locale={locale} initial={gpus} match={gpu.match} href={rent} memory={gpu.memory} />
          <p className="text-muted-foreground text-center text-sm">
            {t("Per GPU-hour, at the low end of available offers. Disk and traffic are extra.")}
          </p>
        </div>
      </Section>

      <Section className="md:py-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <h2 className={heading}>{t("Which models fit on an {name}?", { name })}</h2>
          <div className="glass-1 border-border/10 flex flex-col gap-8 rounded-2xl border p-6">
            {gpu.models.map(([label, billions]) => (
              <div key={label} className="grid gap-3 sm:grid-cols-[9rem_1fr]">
                <h3 className="font-semibold">{en ? label : `${billions}B ${t("parameters")}`}</h3>
                <ul className="flex flex-col gap-2">
                  {([["16-bit", 2], ["8-bit", 1], ["4-bit", 0.5]] as const).map(([precision, bytes]) => {
                    const gb = billions * bytes;
                    const cards = Math.ceil(gb / gpu.memory);
                    return (
                      <li key={precision} className="grid grid-cols-[3.5rem_1fr_8.5rem] items-center gap-3 text-sm tabular-nums">
                        <span className="text-muted-foreground">{precision}</span>
                        <span className="bg-foreground/10 h-3 overflow-hidden rounded-sm">
                          <span className={`block h-full ${cards > 1 ? "bg-brand/30" : "bg-brand"}`} style={{ width: `${Math.min(gb / gpu.memory, 1) * 100}%` }} />
                        </span>
                        <span className="text-right">~{gb} GB{cards > 1 && `, ${cards} GPUs`}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground text-center text-sm">
            {t("A full bar is one card’s {mem} GB. Figures cover the weights alone, so leave headroom for context cache and software.", { mem: gpu.memory })}
          </p>
        </div>
      </Section>

      {use && (
      <Section className="md:py-10">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <h2 className={heading}>{use.usesTitle}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {use.uses.map(([title, text]) => (
              <div key={title} className="glass-1 border-border/10 hover:border-brand/50 rounded-2xl border p-6 transition duration-300 [box-shadow:inset_0_-32px_64px_-40px_var(--brand)] motion-safe:hover:-translate-y-1">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      )}

      <Section className="md:py-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <h2 className={heading}>{t("{name} specifications", { name })}</h2>
          <Table head={["", ...gpu.columns]} rows={gpu.specs.map(([label, ...values]) => [t(label === "Memory bandwidth" ? "Bandwidth" : label), ...values.map(upTo)])} />
          <p className="text-muted-foreground text-center text-sm">{t("Source: NVIDIA published specifications.")}</p>
        </div>
      </Section>

      <Section className="md:py-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <h2 className={heading}>{t("{name} compared", { name })}</h2>
          <Table
            head={["GPU", t("Memory"), t("Bandwidth"), t("CUDA cores"), t("Live price")]}
            rows={gpu.compare.map(([card, match, ...specs]) => {
              const prices = gpus.filter((g) => g.label === match || (match === gpu.match && g.model.includes(match))).flatMap((g) => (g.price === null ? [] : [g.price]));
              return [card, ...specs.map(upTo), prices.length ? `${t("from")} $${Math.min(...prices).toFixed(2)}/${en ? "hr" : "h"}` : t("See marketplace")];
            })}
          />
        </div>
      </Section>

      <Section className="md:py-10">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <h2 className={heading}>{t("How to rent an {name}", { name })}</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[t("Create an OctaSpace account and add funds."), t("Open the compute marketplace in the console."), t("Pick an {name} node by price and location.", { name }), t("Deploy your workload, and stop it when you’re done.")].map((step, i) => (
              <li key={step} className="glass-1 border-border/10 rounded-2xl border p-6">
                <span className="bg-brand/15 border-brand/40 flex size-10 items-center justify-center rounded-full border font-semibold shadow-[0_0_24px_var(--brand)]">{i + 1}</span>
                <p className="mt-4 text-sm">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {faq && <FAQ t={faq} />}

      <section className="px-4 py-16">
        <div className="max-w-container glass-1 border-border/10 mx-auto flex flex-col items-center gap-6 rounded-3xl border px-6 py-16 text-center">
          <h2 className={heading}>{en ? gpu.closing : t("{name}, billed by the minute", { name })}</h2>
          <GpuAvailability locale={locale} initial={gpus} match={gpu.match} />
          <GpuRentButton locale={locale} initial={gpus} match={gpu.match} href={rent} name={gpu.name} className="w-full sm:w-auto" />
        </div>
      </section>
    </main>
  );
}
