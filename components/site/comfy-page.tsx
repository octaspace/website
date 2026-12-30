import ComfyExamples from "@/components/site/comfy-examples";
import { refine } from "@/components/site/comfy-refine";
import { ArrowLeftRight, Globe, Image as ImageIcon, type LucideIcon, Maximize2, SlidersHorizontal, Video, Wallet } from "lucide-react";
import { ArrowUpRight, BookOpen } from "lucide-react";

import { comfyCopy } from "@/components/site/comfy-copy";
import type { Locale } from "@/lib/i18n";
import { comfyMore } from "@/components/site/comfy-more";
import { gpuPath } from "@/components/site/gpu-copy";
import StickyCta from "@/components/site/sticky-cta";
import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import ComfyPicker from "@/components/site/comfy-picker";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { getOctaNetworkSnapshot } from "@/lib/octa-network";

const guide = "https://docs.octa.space/guides/comfyui-on-a-volume";

const img = (name: string) => `https://mintcdn.com/octa-space/Z6b1142Uw2UZvrUU/images/guides/comfyui-${name}.webp?fit=max&auto=format&q=85`;

const shots = ["configure", "session", "workflow"];

// A ComfyUI-style canvas: coloured wires feed a sampler and an image comes out.
function Graph({ t }: { t: string[] }) {
  const nodes = [[10, 30, 180, 112, t[4]], [10, 250, 180, 112, t[5]], [250, 120, 180, 170, t[6]], [490, 70, 180, 250, t[7]]] as const;
  const wires = [["M190 86C230 86 210 180 250 180", "#a78bfa"], ["M190 306C230 306 210 230 250 230", "#fbbf24"], ["M430 190C470 190 450 126 490 126", "#2dd4bf"]];
  return (
    <svg viewBox="0 0 680 390" aria-hidden className="w-full">
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" opacity=".1" /></pattern>
      </defs>
      <rect width="680" height="390" fill="url(#dots)" />
      {nodes.map(([x, y, w, h, name]) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <rect width={w} height={h} rx="10" fill="#141418" stroke="#fff" strokeOpacity=".14" />
          <path d={`M0 32H${w}`} stroke="#fff" strokeOpacity=".1" />
          <circle cx="14" cy="16" r="4" fill="#52525b" />
          <text x="26" y="21" fill="#fafafa" fontSize="13" fontWeight="600">{name}</text>
        </g>
      ))}
      {[[24, 76, 120], [24, 98, 90]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height="7" rx="3.5" fill="#3f3f46" />)}
      <g fill="#d4d4d8" fontSize="11.5" fontFamily="monospace">
        {["portrait of a woman,", "rainy rocky coast,", "cinematic light"].map((line, i) => <text key={line} x="24" y={304 + i * 18}>{line}</text>)}
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="264" y={170 + i * 34} width="152" height="22" rx="6" fill="#27272a" />
          <rect x="264" y={170 + i * 34} width={[96, 60, 126][i]} height="22" rx="6" fill="#3f3f46" />
        </g>
      ))}
      <rect x="264" y="272" height="5" rx="2.5" fill="#2dd4bf"><animate attributeName="width" values="0;152;152" keyTimes="0;.6;1" dur="4s" repeatCount="indefinite" /></rect>
      <svg x="502" y="112" width="156" height="194" viewBox="0 0 156 194">
        <image href="/comfyui/portrait.webp" width="156" height="194" preserveAspectRatio="xMidYMid slice" />
        <rect width="156" height="194" fill="#141418"><animate attributeName="height" values="194;0;0;194" keyTimes="0;.6;.97;1" dur="4s" repeatCount="indefinite" /></rect>
      </svg>
      {wires.map(([d, color]) => (
        <g key={color}>
          <path d={d} fill="none" stroke={color} strokeWidth="2.5" />
          <circle r="4" fill="#fff"><animateMotion path={d} dur="2s" repeatCount="indefinite" /></circle>
        </g>
      ))}
      {[[190, 86, "#a78bfa"], [250, 180, "#a78bfa"], [190, 306, "#fbbf24"], [250, 230, "#fbbf24"], [430, 190, "#2dd4bf"], [490, 126, "#2dd4bf"]].map(([x, y, color]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={String(color)} />)}
    </svg>
  );
}

const heroFacts: Record<Locale, string[]> = {
  en: ["GPU rental from", "per GB a month to keep your models"],
  de: ["GPU-Miete ab", "pro GB und Monat für deine Modelle"],
  it: ["Noleggio GPU da", "per GB al mese per i tuoi modelli"],
  uk: ["Оренда GPU від", "за ГБ на місяць для ваших моделей"],
  ru: ["Аренда GPU от", "за ГБ в месяц для ваших моделей"],
  zh: ["GPU 租用起价", "每 GB 每月保存模型"],
};

const nudges: Record<Locale, string[]> = {
  en: ["GPUs from", "No subscription", "No hardware to buy"],
  de: ["GPUs ab", "Kein Abo", "Keine Hardware kaufen"],
  it: ["GPU da", "Nessun abbonamento", "Nessun hardware da comprare"],
  uk: ["GPU від", "Без підписки", "Не треба купувати обладнання"],
  ru: ["GPU от", "Без подписки", "Не нужно покупать железо"],
  zh: ["GPU 起价", "无需订阅", "无需购买硬件"],
};

const heading = "text-center text-3xl font-semibold text-balance sm:text-5xl";

export default async function ComfyPage({ locale }: { locale: Locale }) {
  const t = comfyCopy[locale];
  const extra = refine[locale];
  const m = comfyMore[locale];
  const steps = [20, 22, 24].map((i, step) => [t[i], t[i + 1], shots[step]]);
  const faq = { title: t[32], items: [33, 35, 37, 39, 41, 43].map((i) => ({ question: t[i], answer: i === 33 ? `${extra.tiers.map((text, n) => `${[8, 12, 24, "48+"][n]} GB: ${text}.`).join(" ")} ${extra.note}` : t[i + 1] })) };
  faq.items.push(...[34, 36, 38, 40].map((i) => ({ question: m[i], answer: m[i + 1] })));
  const { gpus } = await getOctaNetworkSnapshot();
  // Opens the marketplace with the Comfy UI application already selected.
  const rent = "https://console.octa.space/marketplace/compute?app=3776b791-a8a4-458a-96dc-a4d6a92d3e38";

  const cards = (from: number, icons: LucideIcon[], cols: string) => (
    <div className={`grid gap-x-10 gap-y-12 sm:grid-cols-2 ${cols}`}>
      {icons.map((Icon, n) => {
        const i = from + n * 2;
        return (
          <div key={i} className="border-border/15 border-t pt-6">
            <Icon aria-hidden className="text-brand size-7" strokeWidth={1.5} />
            <h3 className="mt-5 text-xl font-semibold">{m[i]}</h3>
            <p className="text-muted-foreground mt-2 leading-relaxed">{m[i + 1]}</p>
          </div>
        );
      })}
    </div>
  );

  const prices = gpus.filter((g) => /nvidia|rtx/i.test(g.model)).flatMap((g) => (g.price === null ? [] : [g.price]));
  const facts = [
    ...(prices.length ? [[`$${Math.min(...prices).toFixed(2)}/h`, heroFacts[locale][0]]] : []),
    ["$0.10", heroFacts[locale][1]],
  ];

  const [fromLabel, noSub, noBuy] = nudges[locale];
  const price = prices.length ? `${fromLabel} $${Math.min(...prices).toFixed(2)}/h` : noSub;

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }} />
      <Section className="border-border/10 overflow-hidden border-b md:py-24">
        <div className="max-w-container mx-auto grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.08]">{t[0]}</h1>
            <p className="text-muted-foreground max-w-xl text-lg">{t[1]}</p>
            <div className="flex flex-wrap gap-4">
              <a href={rent} target="_blank" rel="noopener" className="bg-foreground text-background hover:bg-foreground/90 inline-flex h-12 items-center rounded-lg px-7 font-semibold">{t[2]} →</a>
              <a href="#gpus" className="border-border/15 hover:bg-foreground/5 inline-flex h-12 items-center rounded-lg border px-7 font-semibold">{t[3]}</a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {[...new Set([price, noSub, noBuy])].map((item) => (
                <li key={item}><span aria-hidden className="text-brand mr-2">✓</span>{item}</li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div aria-hidden className="bg-brand/20 pointer-events-none absolute -inset-6 rounded-full blur-3xl" />
            <div className="border-border/15 relative overflow-hidden rounded-2xl border bg-[#0d0d10] p-3 shadow-2xl sm:p-6">
              <Graph t={t} />
            </div>
          </div>
        </div>
        <dl className="max-w-container border-border/10 mx-auto mt-16 grid gap-8 border-t pt-8 sm:grid-cols-2">
          {facts.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse gap-1">
              <dt className="text-muted-foreground text-sm">{label}</dt>
              <dd className="text-3xl font-semibold tracking-tight tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="md:py-28">
        <div className="max-w-container mx-auto flex flex-col gap-10">
          <h2 className={heading}>{extra.heading}</h2>
          <ComfyExamples titles={extra.examples} illustration={extra.illustration} simulated={extra.simulated} />
        </div>
      </Section>

      <Section className="md:py-28">
        <div className="max-w-container mx-auto flex flex-col gap-10">
          <h2 className={heading}>{m[0]}</h2>
          <p className="text-muted-foreground mx-auto max-w-3xl text-center text-lg">{m[1]}</p>
          {cards(2, [Wallet, Globe, ArrowLeftRight], "lg:grid-cols-3")}
        </div>
      </Section>

      <Section className="md:py-28">
        <div className="max-w-container mx-auto flex flex-col gap-10">
          <h2 className={heading}>{m[8]}</h2>
          {cards(9, [ImageIcon, Video, Maximize2, SlidersHorizontal], "lg:grid-cols-4")}
        </div>
      </Section>

      <Section id="gpus" className="scroll-mt-16 md:py-28">
        <div className="max-w-container mx-auto flex flex-col gap-10">
          <h2 className={heading}>{t[8]}</h2>
          <ComfyPicker initial={gpus} href={rent} t={t} extra={extra} />
        </div>
      </Section>

      <Section className="md:py-28">
        <div className="max-w-container mx-auto flex flex-col gap-16">
          <h2 className={heading}>{t[19]}</h2>
          {steps.map(([name, text, shot], i) => (
            <div key={name} className="grid items-center gap-8 lg:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="text-2xl font-semibold">{i + 1}. {name}</h3>
                <p className="text-muted-foreground mt-3">{text}</p>
              </div>
              <img src={img(shot)} alt={name} loading="lazy" className="border-brand/30 w-full rounded-2xl border" />
            </div>
          ))}
          <a
            href={guide}
            target="_blank"
            rel="noopener"
            className="group glass-1 border-brand/40 hover:border-brand focus-visible:ring-brand flex flex-col items-start gap-4 rounded-2xl border p-6 transition-colors outline-none focus-visible:ring-2 sm:flex-row sm:items-center"
          >
            <span aria-hidden className="bg-brand/15 text-brand flex size-12 shrink-0 items-center justify-center rounded-xl">
              <BookOpen className="size-6" />
            </span>
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-lg font-semibold">{t[26]}</span>
              <span className="text-muted-foreground text-sm">{t[27]}</span>
            </span>
            <span className="bg-foreground text-background inline-flex h-10 items-center justify-center gap-2 self-stretch rounded-md px-5 text-sm font-medium sm:self-auto">
              {t[28]}
              <ArrowUpRight aria-hidden className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </Section>

      <Section id="tutorial" className="md:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6">
          <h2 className={heading}>{t[29]}</h2>
          <iframe
            className="border-brand/30 aspect-video w-full rounded-2xl border [box-shadow:0_30px_100px_-30px_var(--brand)]"
            src="https://www.youtube-nocookie.com/embed/tvmYmwtwLeA"
            title="OctaSpace ComfyUI video tutorial"
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
          />
          <a href="https://youtu.be/tvmYmwtwLeA" target="_blank" rel="noopener" className="underline underline-offset-4">
            {t[30]}
          </a>
        </div>
      </Section>

      <Section className="md:py-28">
        <div className="mx-auto flex max-w-4xl flex-col gap-10">
          <h2 className={heading}>{m[17]}</h2>
          <div className="border-border/10 overflow-hidden rounded-2xl border">
            {/* On phones each row becomes a block, with the column name above its value. */}
            <table className="block w-full text-left text-sm sm:table">
              <thead className="bg-brand/10 max-sm:hidden">
                <tr><td className="p-4" /><th scope="col" className="p-4">{m[18]}</th><th scope="col" className="p-4">{m[19]}</th></tr>
              </thead>
              <tbody className="block sm:table-row-group">
                {[20, 23, 26, 29].map((i) => (
                  <tr key={i} className="border-border/10 block border-t p-4 first:border-t-0 sm:table-row sm:p-0 sm:first:border-t">
                    <th scope="row" className="block text-base font-semibold sm:table-cell sm:p-4 sm:text-sm sm:font-medium">{m[i]}</th>
                    <td className="block pt-3 sm:table-cell sm:p-4">
                      <span className="text-brand block text-xs font-medium sm:hidden">{m[18]}</span>
                      {m[i + 1]}
                    </td>
                    <td className="text-muted-foreground block pt-3 sm:table-cell sm:p-4">
                      <span className="text-foreground block text-xs font-medium sm:hidden">{m[19]}</span>
                      {m[i + 2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className={`${heading} mt-12`}>{m[32]}</h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {[["rtx-4090", "RTX 4090"], ["rtx-5090", "RTX 5090"], ["rtx-pro-6000", "RTX PRO 6000"], ["h100", "H100"]].map(([slug, name]) => (
              <li key={slug}>
                <a href={gpuPath(locale, slug)} className="glass-1 border-brand/40 hover:border-brand block rounded-full border px-6 py-3 font-medium">
                  {m[33].replace("{n}", name)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FAQ t={faq} />
      <StickyCta href={rent} label={t[2]} note={price} />

      <Section className="text-center md:py-28">
        <h2 className={heading}>{t[31]}</h2>
        <Button variant="glow" size="lg" className="mt-8" asChild><a href={rent} target="_blank" rel="noopener">{t[2]}</a></Button>
      </Section>
    </main>
  );
}
