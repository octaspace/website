import { hostFaq } from "@/components/site/host-faq";
import T from "@/components/site/host-t";
import { serviceFacts } from "@/components/site/host-service-facts";
import { AudioLines, Box, Cpu, Globe, HardDrive, Monitor, ShieldCheck, Wallet } from "lucide-react";

import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import HostBar from "@/components/site/host-bar";
import RisingLargeIllustration from "@/components/illustrations/rising-large";
import Glow from "@/components/ui/glow";
import { HostVendors } from "@/components/site/host-vendors";
import { hostT } from "@/components/site/host-copy";
import type { Locale } from "@/lib/i18n";
import { HostCalculator } from "@/components/site/host-calculator";
import { DayBar, ServiceArt } from "@/components/site/host-visuals";
import { HostIdleJobs } from "@/components/site/host-idle";
import { HostHero } from "@/components/site/host-hero";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { linkTarget } from "@/lib/utils";

const docs = "https://docs.octa.space/hosting";
const h2 = "text-3xl font-semibold tracking-tight text-balance sm:text-5xl";
const lead = "text-muted-foreground max-w-2xl text-base text-pretty sm:text-lg";
const wrap = "max-w-container mx-auto flex flex-col items-center gap-10";
const head = "flex flex-col items-center gap-4 text-center";
const card = "glass-1 border-border/10 rounded-2xl border p-5 sm:p-8";
const button = "inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-center font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none";
const primary = `${button} bg-foreground text-background hover:bg-foreground/90 shadow-lg`;
const secondary = `${button} border border-foreground/20 hover:bg-foreground/5`;
const link = "underline underline-offset-4";

const services = [
  { Icon: Cpu, name: "Compute", text: "Renters run AI, training, notebooks, game servers and more in Docker containers.", paid: "Hours, storage and traffic" },
  { Icon: Globe, name: "VPN", text: "Users route internet traffic through your connection.", paid: "Every GB of traffic" },
  { Icon: Box, name: "Rendering", text: "OctaRender customers render Blender frames on your machine.", paid: "Hours of rendering" },
  { Icon: AudioLines, name: "AI inference", text: "Between rentals, the platform runs chat, image, video, music and speech jobs when demand calls for more capacity.", paid: "Each finished job" },
];
const steps = [
  ["Prepare your machine", "Install a supported system and, for GPUs, the NVIDIA, AMD or Intel driver."],
  ["Install the node", "Create an enrollment key with your services and prices, then run one command."],
  ["Add your wallet", "Enter a USDC on Base payout address. Turn on AI inference in the node’s settings."],
  ["Pass the checks", "Verification and benchmarks run automatically."],
  ["Get listed", "Renters can find your node. Watch it and your earnings in the console."],
];
const requirements = [
  ["Systems", "Ubuntu 22.04, 24.04 or 26.04 (x86_64), HiveOS, or Windows 10/11 for compute and rendering"],
  ["Compute", "Recommended: 8 CPU cores, 32 GB RAM, 500 GB disk, NVIDIA RTX 30 series or newer, or an AMD GPU"],
  ["Rendering", "RAM of at least VRAM × GPUs × 2, and about 8 CPU cores per GPU"],
  ["VPN", "1 CPU core, 1 GB RAM, 10 GB disk and a static public IPv4 address"],
  ["AI inference", "Every GPU in the node must be supported: broadly RTX 30 series and newer, plus selected workstation and data center cards"],
  ["Disk", "Plan for about 250 GB free on the root partition"],
];
const prices = [
  ["Compute", "Your base, storage and traffic prices"],
  ["Rendering", "Your base price"],
  ["VPN", "Your traffic price"],
  ["AI inference", "Job prices set by the platform"],
];


function Rows({ rows }: { rows: string[][] }) {
  return (
    <dl>
      {rows.map(([term, detail]) => (
        <div key={term} className="border-foreground/10 grid gap-1 border-t py-4 sm:grid-cols-[10rem_1fr]">
          <dt className="font-semibold"><T>{term}</T></dt>
          <dd className="text-muted-foreground"><T>{detail}</T></dd>
        </div>
      ))}
    </dl>
  );
}

export default function HostPage({ locale }: { locale: Locale }) {
  const t = hostT(locale);
  const start = siteConfig.console.hostCalculator;
  // Hosting starts with an enrollment key, which the installation guide walks through.
  const install = `${docs}/node-installation`;
  const cta = <a href={install} {...linkTarget(install)} className={primary}>{t("Start hosting")}</a>;

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(hostFaq[locale])) }} />

      <Section data-placement="hero" className="relative overflow-hidden md:pt-24">
        <Glow variant="top" className="opacity-60" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 text-center">
          <div className="flex flex-col items-center gap-6">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase">{t("OctaSpace Hosting Network")}</p>
            <h1 className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">{t("Earn Money with Your GPU")}</h1>
            <p className="text-brand text-xl font-medium text-balance sm:text-2xl">{t("Turn your hardware into an earning machine")}</p>
            <p className={lead}>{t("Connect your GPU or CPU machine to OctaSpace and earn by providing compute, VPN, rendering and AI inference services. Set your own rental prices and choose which services to offer.")}</p>
            <div className="flex flex-col gap-3 self-stretch sm:flex-row sm:flex-wrap sm:justify-center sm:self-center">
            {cta}
            <a href={start} {...linkTarget(start)} className={secondary}>{t("Estimate your earnings")}</a>
            <a href={`${docs}/overview`} {...linkTarget(docs)} className={secondary}>{t("Read the hosting guide")}</a>
          </div>
            <p className="text-muted-foreground text-sm">{t("NVIDIA, AMD and Intel GPUs are supported.")}</p>
          </div>
          <div className="w-full"><HostHero locale={locale} /></div>
        </div>
      </Section>

      <Section className="py-4 md:py-6">
        <ul className="max-w-container border-foreground/10 divide-foreground/10 mx-auto grid border-y text-center sm:grid-cols-3 sm:divide-x">
          {[["Your prices", "for hours, storage and traffic"], ["Weekly", "payouts in USDC on Base"], ["1 USDC", "minimum payout"]].map(([big, small]) => (
            <li key={big} className="px-4 py-6"><strong className="block text-3xl font-semibold tracking-tight">{t(big)}</strong><span className="text-muted-foreground text-sm">{t(small)}</span></li>
          ))}
        </ul>
      </Section>

      <Section id="gpus">
        <HostVendors locale={locale} />
      </Section>

      <Section id="services">
        <div className={wrap}>
          <div className={head}>
            <h2 className={h2}>{t("More than GPU rentals. One machine, multiple revenue streams.")}</h2>
            <p className="text-muted-foreground max-w-2xl text-lg text-balance">{t("Offer one service or all four: you choose per node, so if you don’t want VPN, leave it off.")}</p>
          </div>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map(({ Icon, name, text, paid }) => {
              const facts = serviceFacts[locale];
              const [when, need] = facts.rows[name];
              return (
                <li key={name} className="group border-foreground/10 bg-foreground/[0.02] hover:border-brand/60 flex flex-col overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 motion-reduce:transform-none">
                  <div className="relative flex h-40 items-center justify-center">
                    <div aria-hidden className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_70%_at_50%_50%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
                    <div className="relative w-full px-5"><ServiceArt name={name} /></div>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5 pt-1">
                    <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight"><Icon aria-hidden className="text-brand size-5" />{t(name)}</h3>
                    <p className="text-muted-foreground text-sm">{t(text)}</p>
                    <dl className="mt-auto flex flex-col text-sm">
                      {[[facts.paid, t(paid[0].toLowerCase() + paid.slice(1))], [facts.when, when], [facts.need, need]].map(([label, value], n) => (
                        <div key={label} className="border-foreground/10 border-t py-3">
                          <dt className="text-muted-foreground text-xs tracking-wider uppercase">{label}</dt>
                          <dd className={n === 0 ? "text-brand mt-1 text-base font-semibold first-letter:uppercase" : "mt-1"}>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section id="calculator">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}><T>Estimate your earnings</T></h2>
          <div className="w-full max-w-5xl"><HostCalculator /></div>
        </div>
      </Section>

      <Section>
        <div className="max-w-container mx-auto flex flex-col gap-12">
          <div className={head}>
            <h2 className={h2}><T>Your hardware shouldn’t sit idle</T></h2>
            <p className="text-muted-foreground text-lg"><T>Rentals always come first. AI jobs stop the moment a renter arrives.</T></p>
          </div>
          <div className={card}><DayBar /></div>
          <div className="text-muted-foreground grid gap-8 md:grid-cols-2">
            <p><strong className="text-foreground block text-xl"><T>AI inference</T></strong><T>Tick one box. The platform delivers models and sends jobs when demand needs your node.</T> <a href={`${docs}/ai-inference`} className={link}><T>How it works</T></a></p>
            <p><strong className="text-foreground block text-xl"><T>Your own idle jobs</T></strong><T>Run mining or a custom container between rentals.</T> <a href="#idle-jobs" className={link}><T>See how it works</T></a></p>
          </div>
        </div>
      </Section>

      <Section id="idle-jobs">
        <HostIdleJobs locale={locale} />
      </Section>
      <Section>
        <div className={`${wrap} mb-10`}>
          <div className={head}>
            <h2 className={h2}><T>You’re in control of your prices</T></h2>
            <p className={lead}><T>Each node has its own prices, including an optional minimum rental time of up to 60 minutes.</T></p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
          <div className={`${card} min-w-0`}>
            <Rows rows={prices} />
          </div>
          <div className={`${card} flex min-w-0 flex-col gap-6`}>
            {[["Base", "$0.50", "per rented hour"], ["Storage", "$0.00", "per GB per hour"], ["Traffic", "$0.0001", "per GB"]].map(([label, value, unit]) => (
              <p key={label} className="border-brand/30 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b pb-4">
                <span className="w-20 font-semibold"><T>{label}</T></span>
                <span className="text-brand text-4xl font-semibold tabular-nums sm:text-5xl">{value}</span>
                <span className="text-muted-foreground text-sm"><T>{unit}</T></span>
              </p>
            ))}
            <p className="text-muted-foreground text-xs"><T>Example prices, not a recommendation.</T></p>
          </div>
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>{t("Start hosting in a few steps")}</h2>
          <ol className="grid w-full max-w-5xl gap-6 md:grid-cols-5">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-brand/50 border-t-2 pt-4">
                <h3 className="font-semibold">{i + 1}. {t(title)}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{t(text)}</p>
              </li>
            ))}
          </ol>
          <span className="flex flex-wrap justify-center gap-8 self-center"><a href={`${docs}/overview`} className={link}>{t("Read the hosting guide")}</a><a href={`${docs}/node-installation`} className={link}>{t("Installation guide")}</a></span>
        </div>
      </Section>
      <Section>
        <div className={wrap}>
          <div className={head}>
            <h2 className={h2}><T>Have the hardware? Put it to work</T></h2>
          </div>
          <div className={`${card} w-full max-w-5xl`}><Rows rows={requirements} /></div>
          <a href={`${docs}/overview`} className={link}><T>Full requirements</T></a>

        </div>
      </Section>
      <Section>
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
          <div className={`${card} flex flex-col items-start gap-4`}>
            <Wallet aria-hidden className="text-brand size-8" strokeWidth={1.5} />
            <h2 className="text-2xl font-semibold tracking-tight"><T>Your earnings, your wallet</T></h2>
            <p className="text-muted-foreground text-lg"><T>You earn from rentals and finished AI jobs, paid after fees each week in USDC on Base from 1 USDC. Electricity, internet and hardware costs are yours.</T></p>
            <a href={`${docs}/earnings-and-payouts`} className={link}><T>Earnings and payouts</T></a>
          </div>
          <div className={`${card} flex flex-col items-start gap-4`}>
            <ShieldCheck aria-hidden className="text-brand size-8" strokeWidth={1.5} />
            <h2 className="text-2xl font-semibold tracking-tight"><T>Your hardware. Your rules</T></h2>
            <p className="text-muted-foreground text-lg"><T>Choose your services, use maintenance mode and monitor your nodes. Keep nodes on a separate network from your home or office devices, and follow the fraud control rules, or earnings can be held.</T></p>
            <a href={`${docs}/node-security`} className={link}><T>Node security</T></a>
          </div>
        </div>
      </Section>

      <FAQ t={hostFaq[locale]} />

      <section className="relative overflow-hidden px-4 pt-20 [background:radial-gradient(60%_60%_at_50%_100%,color-mix(in_oklab,var(--brand)_20%,transparent),transparent)] sm:pt-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 className={h2}>{t("Put your hardware to work")}</h2>
          <div className="flex flex-col gap-3 self-stretch sm:flex-row sm:self-center">
            {cta}
            <a href={`${docs}/overview`} {...linkTarget(docs)} className={secondary}>{t("Read the hosting guide")}</a>
          </div>
        </div>
        <div aria-hidden className="max-w-container -mx-4 h-72 px-4 pt-20 sm:mx-auto [mask-image:linear-gradient(#000_55%,transparent)] [&_[data-slot=glow]]:hidden">
          <RisingLargeIllustration />
        </div>
      </section>
      <HostBar locale={locale} href={install} />
    </main>
  );
}
