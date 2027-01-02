import { existsSync } from "node:fs";
import { join } from "node:path";

import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import WhyOcta from "@/components/site/marketplace-why";
import MarketFx from "@/components/site/marketplace-fx";
import Journey from "@/components/site/marketplace-journey";
import VolumeStory from "@/components/site/marketplace-volume";
import MarketControl from "@/components/site/marketplace-control";
import RisingLargeIllustration from "@/components/illustrations/rising-large";
import { DeployTabs, LiveMarket } from "@/components/site/marketplace-live";
import Shot from "@/components/site/marketplace-shot";
import { Section } from "@/components/ui/section";
import Glow from "@/components/ui/glow";
import { marketT } from "@/components/site/marketplace-copy";
import { aiAgentsPath } from "@/components/site/ai-agents-copy";
import { comfyPath } from "@/components/site/comfy-copy";
import { finetunePath } from "@/components/site/finetune-copy";
import { hostPath } from "@/components/site/host-copy";
import { storagePath } from "@/components/site/storage-copy";
import { siteConfig } from "@/config/site";
import { type Locale, localeTags } from "@/lib/i18n";
import { getOctaNetworkSnapshot } from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

const docs = "https://docs.octa.space";
const h2 = "text-3xl font-semibold tracking-tight text-balance sm:text-5xl";
const wrap = "max-w-container mx-auto flex flex-col items-center gap-10";
const head = "flex flex-col items-center gap-4 text-center";
const lead = "text-muted-foreground max-w-2xl text-lg text-pretty";
const primary = "bg-foreground text-background hover:bg-foreground/90 inline-flex min-h-12 items-center justify-center rounded-lg px-7 font-semibold";
const secondary = "border-foreground/20 hover:bg-foreground/5 inline-flex min-h-12 items-center justify-center rounded-lg border px-7 font-medium";
const card = "glass-1 border-border/10 hover:border-brand/50 rounded-2xl border p-6 transition-colors";

function Link({ href, children, main }: { href: string; children: string; main?: boolean }) {
  return <a href={href} {...linkTarget(href)} className={main ? primary : secondary}>{children}</a>;
}

function Points({ items, t }: { items: string[]; t: (key: string) => string }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {items.map((item) => <li key={item} className="border-foreground/10 border-t py-3 text-sm">{t(item)}</li>)}
    </ul>
  );
}

const filters = [
  "Hardware: GPU model, count, VRAM, CPU and RAM",
  "Price: hourly rate and traffic price",
  "Reliability: 30-day uptime and past rentals",
  "Speed: disk, network and PCIe",
];

const inline = "text-foreground decoration-brand hover:text-brand font-medium underline underline-offset-4";

// Same logo files as the hosting page, in public/logos/. A missing one shows as its name.
const vendors = [
  { name: "NVIDIA", file: "nvidia", text: "Consumer RTX cards through to workstation and datacenter hardware." },
  { name: "AMD", file: "amd", text: "Radeon and Radeon AI PRO cards." },
  { name: "Intel", file: "intel", text: "Intel GPUs, where operators list them." },
  { name: "CPU", file: "cpu", text: "CPU-only machines, when you don’t need a GPU." },
].map((v) => ({ ...v, logo: existsSync(join(process.cwd(), "public", "logos", `${v.file}.svg`)) }));

const launches = [
  {
    title: "Launch ready-made applications in one click.",
    text: [
      "Skip manual container configuration. Pick an environment from the Applications catalogue and it comes with its Docker image, startup command, ports, disk requirements and SSH setting.",
      "Choose a compatible machine, adjust anything you need and deploy. The marketplace hides machines that can’t run the application you selected.",
    ],
    points: ["vLLM and Ollama", "ComfyUI and Stable Diffusion", "PyTorch and TensorFlow JupyterLab", "Ubuntu and CUDA environments", "AI audio and video applications", "Browser-based Linux desktop"],
    cta: ["Browse Applications", siteConfig.console.apps], doc: `${docs}/compute/applications`,
    shots: [
      ["applications.webp", "Applications catalogue with categories", "Ready-made applications, ready to deploy"],
      ["application-configure.webp", "Configure screen with an application’s settings filled in", "Settings filled in for you"],
    ],
  },
  {
    title: "Save your own environments. Launch them whenever you need.",
    text: [
      "Save a container setup as your own application, with its own README, even one based on a private image. Create it from scratch or from a running session.",
      "It’s kept under My Apps, where only you can see it, ready for any compatible machine.",
    ],
    points: ["Docker container image", "Private registry credentials", "Startup script", "Entrypoint and arguments", "Environment variables", "HTTP, TCP and UDP ports", "SSH and file manager", "Launch as Jupyter, SSH shell, Selkies desktop or Docker entrypoint", "Disk size", "Your own documentation"],
    cta: ["Learn about Custom Applications", `${docs}/compute/my-applications`],
    shots: [["my-apps.webp", "My Apps list with a saved application and Create App button", "Your apps, private to you", "Reuse, edit, copy or delete them."], ["new-app.webp", "New App form with image, registry login, startup script, ports and launch modes", "Set it up once"]],
  },
  {
    title: "Bring your own Docker image.",
    text: [
      "You don’t need to save an application first. Enter your image path in the Image name field on the Configure page, from a public registry or a private one with your credentials.",
    ],
    points: ["Your own Docker image", "Startup behaviour and commands", "Environment variables", "Exposed ports", "Disk size", "SSH and other advanced options"],
    cta: ["Open the Marketplace", siteConfig.console.compute], doc: `${docs}/compute/configure`,
    shots: [["custom-image.webp", "Configure screen showing the Image name field and advanced options", "Launch any compatible Docker image", "Your container, your configuration, your choice of compute."]],
  },
];

const steps = [
  ["Find your hardware", "Browse available machines and use filters to narrow the options."],
  ["Choose your deployment method", "A ready-made application, one of your own, or your Docker image."],
  ["Configure your session", "Review the machine and container settings, and attach storage if needed."],
  ["Deploy and connect", "Open your workload through its web interface, terminal or SSH where supported."],
];

const workloads = [
  { title: "AI and machine learning", text: "Train, fine-tune and run models.", links: [["Fine-tune a model", "/ai-fine-tuning"], ["Skip the GPU: AI inference API", "/ai-inference"]] },
  { title: "Image and video generation", text: "Build node workflows and render them on rented GPUs.", links: [["ComfyUI on OctaSpace", "/comfyui"]] },
  { title: "Developers and agents", text: "Deploy your own containers, by hand or from code.", links: [["Let an AI agent rent GPUs", "/ai-agents"]] },
  { title: "Rendering and heavy jobs", text: "Get the compute without buying the hardware.", links: [] },
];

function Heading({ title, text }: { title: string; text: string }) {
  return (
    <div className={head}>
      <h2 className={h2}>{title}</h2>
      <p className={lead}>{text}</p>
    </div>
  );
}

const apps = ["ComfyUI", "vLLM", "Ollama", "Stable Diffusion", "PyTorch JupyterLab", "TensorFlow", "Ubuntu + CUDA", "Linux desktop"];

const faq = {
  title: "Questions before you rent",
  items: [
    { question: "What is a decentralized GPU marketplace?", answer: "A marketplace where independent operators list their own machines and you rent them directly on OctaSpace. Hardware, price and conditions differ from machine to machine, so compare before you deploy." },
    { question: "How much does it cost to rent a GPU?", answer: "Each operator sets a price. The live list on this page shows current rates per GPU-hour. Disk and traffic can add to the total, and you see the price details before you deploy." },
    { question: "Is there a minimum rental time?", answer: "Rentals are billed by the minute, and some machines set a minimum rent time. It is shown on the machine before you deploy." },
    { question: "Can a machine go offline?", answer: "Yes. Machines are run by independent operators and none is guaranteed to stay available. Check uptime and past rentals on the node card, and keep anything important on a persistent volume or copy it off." },
    { question: "Do I pay while a session is being set up?", answer: "No. Image downloads and session setup are free. Charges begin when the session is ready to use. Disk and network traffic are charged separately." },
    { question: "What if a session fails?", answer: "Open its logs or ask the AI Assistant, then restart or deploy on another machine. There is no automatic failover, so keep important data on a persistent volume." },
    { question: "Will my files survive when the rental ends?", answer: "The container’s own disk goes with the session. Data on a persistent volume stays and can be attached to another supported node." },
    { question: "Can I use my own Docker image?", answer: "Yes. Enter it in the Image name field. Private registries work with your credentials." },
  ],
};

export default async function MarketplacePage({ locale }: { locale: Locale }) {
  const t = marketT(locale);
  const questions = { title: t(faq.title), items: faq.items.map((i) => ({ question: t(i.question), answer: t(i.answer) })) };
  const market = siteConfig.console.compute;
  const snapshot = await getOctaNetworkSnapshot();
  const { network: stats } = snapshot;
  const localized: Record<string, string> = {
    "/ai-fine-tuning": finetunePath(locale),
    "/ai-inference": `${locale === "en" ? "" : `/${locale}`}/ai-inference`,
    "/comfyui": comfyPath(locale),
    "/ai-agents": aiAgentsPath(locale),
  };
  const cta = <a href={market} {...linkTarget(market)} className={primary}>{t("Claim your GPU →")}</a>;

  return (
    <main className="flex-1 overflow-x-clip">
      <MarketFx />
      <Section className="relative overflow-hidden md:pt-24">
        <Glow variant="top" className="opacity-60" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
          <div className="flex flex-col items-center gap-5">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase">{t("GPU compute marketplace")}</p>
            {/* Campaign variant to test: "The GPU you want is online. For now." */}
            <h1 className="max-w-4xl text-4xl leading-[1.06] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
              {t("The GPU you need.")} <span className="text-brand">{t("Ready when you are.")}</span>
            </h1>
            <p className={lead}>{t("Rent GPUs from independent providers worldwide. Compare live availability, choose your hardware and launch in minutes. No subscription. Pay for what you use.")}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {cta}
              <a href="#how" className={secondary}>{t("How it works")}</a>
            </div>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              {["Pay by the minute", "No subscription", "Deploy ready-made apps"].map((item) => <li key={item}><span aria-hidden className="text-brand mr-2">✓</span>{t(item)}</li>)}
            </ul>
          </div>
          <LiveMarket initial={snapshot} href={market} locale={locale} />
        </div>
      </Section>

      <WhyOcta locale={locale} />

      <Journey href={siteConfig.console.compute} locale={locale} />

      <Section className="py-4 md:py-8">
        <div className="max-w-container mx-auto flex flex-col items-center gap-4 text-center">
          <h3 className="text-xl font-semibold">{t("On every machine, before you pay")}</h3>
          <ul className="flex max-w-3xl flex-wrap justify-center gap-2">
            {["GPU model and count", "VRAM and CUDA", "CPU", "RAM", "Disk type and speed", "Network speed", "Location", "Price", "Stability", "Minimum rent time"].map((item) => (
              <li key={item} className="border-brand/30 bg-brand/5 rounded-full border px-4 py-1.5 text-sm">{t(item)}</li>
            ))}
          </ul>
        </div>
      </Section>

      {stats && (
        <Section className="py-4 md:py-6">
          <dl className="max-w-container border-foreground/10 divide-foreground/10 mx-auto grid grid-cols-2 border-y text-center lg:grid-cols-4 lg:divide-x">
            {[[stats.gpus, "GPUs on the network"], [stats.sessionsRunning, "Sessions running now"], [stats.sessionsDay, "Sessions started, last 24 hours"], [stats.countries, "Countries with GPUs"]].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse px-4 py-6">
                <dt className="text-foreground/80 text-base">{t(label as string)}</dt>
                <dd data-count={value} className="text-4xl sm:text-6xl font-semibold tracking-tight tabular-nums">{value.toLocaleString(localeTags[locale].intl)}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section id="how">
        <div className={wrap}>
          <Heading title={t("From rented to running in minutes.")} text={t("Others are already deploying. Choose how you want to launch and join them.")} />
          <ul className="flex max-w-3xl flex-wrap justify-center gap-2">
            {apps.map((app) => <li key={app} className="border-brand/30 bg-brand/5 rounded-full border px-4 py-1.5 text-sm font-medium">{t(app)}</li>)}
          </ul>
          <DeployTabs
            tabs={launches.map((launch, i) => ({
              name: t(["One-click apps", "Your saved apps", "Your Docker image"][i]),
              content: (
                <article className="glass-1 border-border/10 flex flex-col gap-5 rounded-2xl border p-5 sm:p-8">
                  <h3 className="text-2xl font-semibold tracking-tight text-balance">{t(launch.title)}</h3>
                  {launch.text.map((text) => <p key={text} className="text-muted-foreground">{t(text)}</p>)}
                  <div className={`grid items-start gap-5 ${launch.shots.length > 1 ? "lg:[&:has(figure+figure)]:grid-cols-2" : ""}`}>
                    {launch.shots.map(([file, alt, title, text]) => <Shot key={file} file={file} alt={t(alt)} title={t(title)} text={text && t(text)} />)}
                  </div>
                  <Points items={launch.points} t={t} />
                  <div className="flex flex-wrap items-center gap-4">
                    <Link href={launch.cta[1]} main>{t(launch.cta[0])}</Link>
                    {launch.doc && <a href={launch.doc} {...linkTarget(launch.doc)} className="text-sm underline">{t("Read the docs")}</a>}
                  </div>
                </article>
              ),
            }))}
          />
        </div>
      </Section>

      <Section>
        <div className={wrap}>
          <Heading title={t("Compare every machine. Filter to yours.")} text={t("The list above is a quick look. The full marketplace lets you narrow by hardware, price and reliability.")} />
          <div className="flex w-full max-w-5xl flex-col items-center gap-4 text-center">
            <h3 className="text-2xl font-semibold tracking-tight">{t("Choose your GPU architecture.")}</h3>
            <p className="text-muted-foreground max-w-2xl">{t("Browse available NVIDIA, AMD and Intel GPUs, from consumer graphics cards to workstation and datacenter hardware. Availability depends on the machines currently listed on the network.")}</p>
            <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {vendors.map(({ name, file, text, logo }) => (
                <li key={name} className="group border-foreground/10 glass-1 hover:border-brand/60 relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 motion-reduce:transform-none">
                  <div aria-hidden className="absolute inset-x-0 top-0 h-32 opacity-50 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_70%_at_50%_50%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
                  <h4 className="relative flex h-20 items-center">
                    {logo ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={`/logos/${file}.svg`} alt={name} className="h-16 w-44 object-contain" />
                    ) : (
                      <span className="text-4xl font-semibold tracking-tight">{name}</span>
                    )}
                  </h4>
                  <p className="text-muted-foreground relative text-sm">{t(text)}</p>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground text-sm">
              {t("Own the hardware?")} <a href={hostPath(locale)} className={inline}>{t("Host it on OctaSpace")}</a>
            </p>
          </div>
          <div className="w-full max-w-5xl">
            <Points items={filters} t={t} />
          </div>
          <div className="w-full max-w-5xl">
            <Shot file="filters.webp" alt={t("Marketplace filtering controls and filtered machines")} title={t("Advanced marketplace filtering")} />
          </div>
          {cta}
        </div>
      </Section>

      <MarketControl locale={locale} />

      <VolumeStory locale={locale} />

      <Section>
        <div className={wrap}>
          <Heading title={t("Four steps. No waiting for a sales call.")} text={t("Pick a machine and go.")} />
          <ol className="grid w-full max-w-5xl gap-6 md:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-brand/50 border-t-2 pt-4">
                <h3 className="font-semibold">{i + 1}. {t(title)}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{t(text)}</p>
              </li>
            ))}
          </ol>
          <h2 className={`${h2} mt-10 text-center`}>{t("Who it’s for")}</h2>
          <ul className="grid w-full max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workloads.map(({ title, text, links }) => (
              <li key={title} className={`${card} flex flex-col gap-2`}>
                <h3 className="font-semibold">{t(title)}</h3>
                <p className="text-muted-foreground text-sm">{t(text)}</p>
                {links.length > 0 && (
                  <ul className="mt-auto flex flex-col gap-2 pt-3 text-sm">
                    {links.map(([label, href]) => <li key={href}><a href={localized[href]} className={inline}>{t(label)}</a></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(questions)) }} />
      <FAQ t={questions} />

      <section className="relative overflow-hidden px-4 pt-20 [background:radial-gradient(60%_60%_at_50%_100%,color-mix(in_oklab,var(--brand)_20%,transparent),transparent)] sm:pt-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 className={h2}>{t("Your next GPU workload starts here.")}</h2>
          <p className={lead}>{t("Choose your hardware. Launch your session. Get to work.")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={market} {...linkTarget(market)} className={primary}>{t("Find your GPU →")}</a>
            <Link href={siteConfig.links.docs}>{t("Read the Documentation")}</Link>
          </div>
        </div>
        <div aria-hidden className="max-w-container -mx-4 h-72 px-4 pt-20 sm:mx-auto [mask-image:linear-gradient(#000_55%,transparent)] [&_[data-slot=glow]]:hidden">
          <RisingLargeIllustration />
        </div>
      </section>
    </main>
  );
}
