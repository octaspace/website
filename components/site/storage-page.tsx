import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import { comfyPath } from "@/components/site/comfy-copy";
import { finetuneLocales, finetunePath } from "@/components/site/finetune-copy";
import StickyCta from "@/components/site/sticky-cta";
import { storageCopy, storageNudges } from "@/components/site/storage-copy";
import { VolumeStage } from "@/components/site/storage-stage";
import { DownloadCost, StorageCalculator } from "@/components/site/storage-widgets";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/lib/i18n";
import { getOctaNetworkSnapshot } from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

const h2 = "max-w-3xl text-center text-3xl font-semibold tracking-tight text-balance sm:text-5xl";
const wrap = "max-w-container mx-auto flex flex-col items-center gap-10";
const primary = "bg-foreground text-background hover:bg-foreground/90 inline-flex h-12 items-center rounded-lg px-7 font-semibold";
const secondary = "border-foreground/20 hover:bg-foreground/5 inline-flex h-12 items-center rounded-lg border px-7 font-semibold";
const link = "underline underline-offset-4";
const docs = "https://docs.octa.space/compute/volumes";

export default async function StoragePage({ locale }: { locale: Locale }) {
  const t = storageCopy[locale];
  const rent = siteConfig.console.compute;
  const n = storageNudges[locale];
  const { gpus } = await getOctaNetworkSnapshot();
  const prices = gpus.filter((g) => /nvidia|rtx/i.test(g.model)).flatMap((g) => (g.price === null ? [] : [g.price]));
  const low = prices.length ? Math.min(...prices) : null;
  // Show real cards with live prices; fall back to plain node names if none are listed.
  const live = gpus.filter((g) => /rtx/i.test(g.model) && g.available > 0 && g.price !== null).sort((a, b) => b.price! - a.price!).slice(0, 3);
  const stage = live.length > 1 ? live.map((g) => ({ name: g.label, price: `$${g.price!.toFixed(2)}/h` })) : [{ name: t[6], price: "" }, { name: t[7], price: "" }];
  const fromGpu = low === null ? null : n[3].replace("{p}", `$${low.toFixed(2)}`);
  const home = locale === "en" ? "" : `/${locale}`;
  const faq = { title: t[70], items: Array.from({ length: 9 }, (_, i) => ({ question: t[71 + i * 2], answer: t[72 + i * 2] })) };
  const uses = [
    `${home}/ai-inference`,
    comfyPath(locale),
    finetunePath((finetuneLocales as Locale[]).includes(locale) ? locale : "en"),
    comfyPath(locale),
    "https://docs.octa.space/guides/ml-training-with-jupyter",
  ];
  const rent1 = <a href={rent} {...linkTarget(rent)} className={primary}>{t[4]} →</a>;

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }} />

      <Section>
        <div className={wrap}>
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="text-brand font-semibold">{t[0]}</p>
            <h1 className="from-foreground via-foreground to-brand max-w-5xl bg-linear-to-br bg-clip-text pb-2 text-4xl font-semibold tracking-[-0.04em] text-balance text-transparent sm:text-7xl">{t[1]}</h1>
            <p className="text-2xl font-semibold text-balance">{t[2]}</p>
            <p className="text-muted-foreground max-w-2xl text-lg text-balance">{t[3]}</p>
            <div className="flex flex-wrap justify-center gap-3">{rent1}<a href="#how" className={secondary}>{t[5]}</a></div>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              {[n[0], fromGpu, n[1], n[2]].filter(Boolean).map((item) => (
                <li key={item}><span aria-hidden className="text-brand mr-2">✓</span>{item}</li>
              ))}
            </ul>
          </div>
          <VolumeStage t={t} gpus={stage} />
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t[13]}</h2>
          <p className="text-muted-foreground max-w-2xl text-center text-lg">{t[14]}</p>
          <div className="grid w-full max-w-4xl gap-10 md:grid-cols-2">
            {[[t[15], t.slice(16, 19), "border-foreground/20"], [t[8], t.slice(19, 22), "border-brand"]].map(([title, items, colour]) => (
              <div key={title as string} className={`border-t-2 pt-5 ${colour}`}>
                <h3 className="mb-4 text-xl font-semibold">{title}</h3>
                <ul className="text-muted-foreground flex flex-col gap-3">{(items as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{n[4]}</h2>
          <DownloadCost n={n} price={low} />
          {rent1}
        </div>
      </Section>

      <Section id="how">
        <div className={wrap}>
          <h2 className={h2}>{t[22]}</h2>
          <ol className="grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {t.slice(23, 29).map((step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span className="border-brand flex size-10 shrink-0 items-center justify-center rounded-full border font-semibold">{i + 1}</span>
                <span className="pt-2">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t[29]}</h2>
          <ul className="w-full max-w-4xl">
            {uses.map((href, i) => (
              <li key={t[30 + i * 2]} className="border-foreground/10 grid gap-2 border-t py-6 md:grid-cols-[16rem_1fr_auto] md:items-center">
                <h3 className="text-xl font-semibold">{t[30 + i * 2]}</h3>
                <p className="text-muted-foreground">{t[31 + i * 2]}</p>
                <a href={href} className={link} aria-label={`${t[41]}: ${t[30 + i * 2]}`}>{t[41]}</a>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground max-w-2xl text-center text-sm">{t[40]}</p>
        </div>
      </Section>

      <Section id="pricing">
        <div className={wrap}>
          <h2 className={h2}>{t[42]}</h2>
          <p className="text-2xl"><strong>$0.10</strong> {t[43]}</p>
          <p className="text-muted-foreground -mt-6">{n[10]}</p>
          <StorageCalculator t={t} />
          <div className="text-muted-foreground flex max-w-2xl flex-col gap-3 text-center text-sm">
            <p>{t[46]}</p>
            <p className="text-foreground font-semibold">{t[47]}</p>
          </div>
          {rent1}
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t[48]}</h2>
          <div className="text-muted-foreground flex max-w-2xl flex-col gap-4 text-center text-lg">{t.slice(49, 52).map((x) => <p key={x}>{x}</p>)}</div>
          <p className="flex flex-wrap justify-center gap-6">
            <a href={`${docs}#your-data-and-its-safety`} target="_blank" rel="noopener" className={link}>{t[52]}</a>
            <a href="https://docs.octa.space/legal/privacy-policy" target="_blank" rel="noopener" className={link}>{t[53]}</a>
          </p>
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t[54]}</h2>
          <dl className="w-full max-w-4xl">
            {[[t[55], t[56]], [t[57], `$0.10 ${t[43]}`], [t[58], t[59]], [t[60], t[61]], [t[62], t[63]], [t[64], t[65]], [t[66], t[67]], [t[68], t[69]]].map(([term, detail]) => (
              <div key={term} className="border-foreground/10 grid gap-1 border-t py-4 sm:grid-cols-[14rem_1fr]">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <FAQ t={faq} />
      <StickyCta href={rent} label={t[4]} note={fromGpu ? `${n[0]} · ${fromGpu}` : n[0]} />

      <Section>
        <div className={wrap}>
          <h2 className={h2}>{t[89]}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="glow" size="lg" className="h-12" asChild><a href="https://console.octa.space" target="_blank" rel="noopener">{t[90]} →</a></Button>
            <a href={rent} {...linkTarget(rent)} className={secondary}>{t[91]}</a>
          </div>
        </div>
      </Section>
    </main>
  );
}
