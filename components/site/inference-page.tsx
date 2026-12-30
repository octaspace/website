import type { Locale } from "@/lib/i18n";
import { storageCopy, storagePath } from "@/components/site/storage-copy";
import { tr } from "@/components/site/octaai-i18n";
import { cache } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import T from "@/components/site/ai-t";
import OctaRouter from "@/components/site/octaai-router";
import { AgentSnippets } from "@/components/site/agent-snippets";
import { ApiTerminal } from "@/components/site/api-terminal";
import { Media } from "@/components/site/octaai-arts";
import { ApiFlow } from "@/components/site/octaai-flow";
import { PrivacyCore } from "@/components/site/privacy-core";
import { FromPrice, LiveCatalog, LiveHero, LiveModelTable } from "@/components/site/octaai-live-prices";
import { listed, type Model } from "@/components/site/octaai-prices";
import RisingLargeIllustration from "@/components/illustrations/rising-large";
import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

const studio = "https://ai.octa.space";
const docs = "https://docs.octa.space/ai/overview";
const heading = "text-center text-3xl font-semibold text-balance sm:text-5xl";

const groups = [
  { id: "llm", title: "Language models", tasks: ["chat"] },
  { id: "image", title: "Images", tasks: ["generate"] },
  { id: "video", title: "Video", tasks: ["video"] },
  { id: "music", title: "Music", tasks: ["music"] },
  { id: "stt", title: "Speech to text", tasks: ["transcribe"] },
  { id: "3d", title: "3D mesh", tasks: ["mesh", "3d"] },
];

type Totals = { tokens: number; images: number; jobs: number; videos: number };

// Fetched once per build and shared by the whole page. With the static export the
// figures are written into the HTML, so visitors never wait on the API.
const getNetwork = cache(async () => {
  try {
    const res = await fetch("https://api.octa.space/network");
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
});

// Public base URL of the inference API. The example stays hidden in production until this is set.
const apiBase = "https://inference.octa.space";

const showcase = [
  { id: "llm", title: "Chat and reasoning", text: "Ask, write and code with open-weight language models. Switch model at any point in a chat." },
  { id: "image", title: "Image generation", text: "Turn a sentence into a picture, priced per image." },
  { id: "video", title: "Video generation", text: "Make clips from text or a first frame, priced per second." },
  { id: "music", title: "Music generation", text: "Describe a style, add lyrics if you like, and get a track of up to 4 minutes." },
  { id: "stt", title: "Speech to text", text: "Transcribe 99 languages with timestamps, or translate into English." },
  { id: "3d", title: "3D mesh generation", text: "Generate 3D meshes on the network." },
];

const faq = {
  title: "Inference questions",
  items: [
    { question: "What can I run?", answer: "Language models, embeddings, image, video and music generation, speech to text and 3D mesh generation." },
    { question: "How am I charged?", answer: "By usage, from your OctaSpace balance, with no subscription or minimum. Text is priced per token, images per picture, and video, music and transcription by duration. Repeated input is billed at a lower cached rate, and failed or cancelled requests cost nothing." },
    { question: "How do I get an API key?", answer: "In the console, open Account, then Credentials, then API Keys, and add a key. Requests made with it are charged to your balance." },
    { question: "Do I need to rent a GPU?", answer: "No. You pick a model and send a request. If you want a whole machine, rent a GPU from the marketplace." },
    { question: "How long are Studio chats kept?", answer: "Studio data is temporary. Chats are deleted after 7 days without activity, and temporary chats after 24 hours." },
  ],
};

// One model of each kind for the network illustration.
export default async function InferencePage({ locale = "en" }: { locale?: string }) {
  const t = (english: string) => tr(locale, english);
  const localFaq = { title: t(faq.title), items: faq.items.map((i) => ({ question: t(i.question), answer: t(i.answer) })) };
  const data = await getNetwork();
  const catalog: Model[] = (data?.ai?.catalog ?? []).filter(listed);
  const totals: Totals | null = data?.ai?.total ?? null;
  const facts = data?.power && data?.nodes ? `${data.power.gpus} ${t("GPUs in")} ${data.nodes.countries} ${t("countries on the network")}` : "";
  const chat = catalog.find((m) => m.tasks.includes("chat"));
  const stats = totals
    ? ([["tokens generated", totals.tokens], ["jobs run", totals.jobs], ["images made", totals.images], ["videos made", totals.videos]] as const)
    : [];
  return (
    <LiveCatalog initial={catalog}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(localFaq)) }} />

      <LiveHero
        groups={groups}
        locale={locale}
        studio={studio}
        facts={facts}
      />

      <Section id="more" className="scroll-mt-16 py-4 sm:py-6 md:py-8">
        {stats.length > 0 && (
          <dl className="max-w-container border-border/10 divide-border/10 relative mx-auto grid grid-cols-2 border-y lg:grid-cols-4 lg:divide-x">
            {stats.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse px-4 py-5 text-center">
                <dt className="text-muted-foreground text-sm">{t(`${label}, last 30 days`)}</dt>
                <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value)}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Section>

      <Section id="privacy">
        <div className="max-w-container mx-auto flex flex-col gap-12">
          <PrivacyCore />
        </div>
      </Section>

      <Section id="network" className="overflow-hidden">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className={heading}><T>One queue, many machines</T></h2>
            <p className="text-muted-foreground max-w-3xl text-lg text-balance">
              <T>Your request joins the Octa queue, a node running that model picks it up, and the answer comes back to you.</T>
            </p>
          </div>
          <figure className="w-full">
            <OctaRouter
              requests={groups.flatMap((g) => {
                const model = catalog.find((m) => m.tasks.some((t) => g.tasks.includes(t)));
                return model ? [{ kind: g.id, model: model.name }] : [];
              })}
            />
            <figcaption className="text-muted-foreground mt-2 text-center text-xs">{t("Illustration of how requests are routed. Not live traffic.")}</figcaption>
          </figure>
        </div>
      </Section>

      <Section>
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <h2 className={heading}><T>Six kinds of generation, one account</T></h2>
          <ul className="grid gap-5 lg:grid-cols-3">
            {showcase.map((item) => {
              const group = groups.find((g) => g.id === item.id)!;
              return (
                <li key={item.id} id={item.id} className={`${["llm", "music", "stt"].includes(item.id) ? "lg:col-span-2" : ""} group glass-1 border-border/10 hover:border-brand/50 flex min-w-0 flex-col overflow-hidden rounded-2xl border transition-colors`}>
                  <div className="relative flex h-72 items-center justify-center overflow-hidden">
                    <div aria-hidden className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_70%_at_50%_50%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
                    <div className="relative flex size-full items-center justify-center"><Media id={item.id} /></div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-6 pt-2">
                    <h3 className="text-xl font-semibold tracking-tight">{t(item.title)}</h3>
                    <p className="text-muted-foreground text-sm">{t(item.text)}</p>
                    <p className="mt-auto pt-2 font-semibold"><FromPrice tasks={group.tasks} locale={locale} /></p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section id="api" className="overflow-hidden">
        <div className="max-w-container mx-auto flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className={heading}><T>One API for everything</T></h2>
            <p className="text-muted-foreground max-w-3xl text-lg text-balance">
              <T>Text, images, video, music and speech through a single endpoint, with one key.</T>
            </p>
          </div>
          <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0"><ApiTerminal base={apiBase} /></div>
            <div className="mx-auto w-full max-w-md min-w-0"><ApiFlow /></div>
          </div>
        </div>
      </Section>

      <Section id="docs">
        <a
          href={docs}
          target="_blank"
          rel="noopener"
          className="group max-w-container glass-1 border-brand/40 hover:border-brand focus-visible:ring-brand mx-auto flex flex-col items-start gap-4 rounded-2xl border p-6 transition-colors outline-none focus-visible:ring-2 sm:flex-row sm:items-center [background:radial-gradient(60%_140%_at_100%_50%,color-mix(in_oklab,var(--brand)_18%,transparent),transparent)]"
        >
          <span aria-hidden className="bg-brand/15 text-brand flex size-12 shrink-0 items-center justify-center rounded-xl">
            <BookOpen className="size-6" />
          </span>
          <span className="flex flex-1 flex-col gap-1">
            <span className="text-lg font-semibold"><T>New to OctaAI? Start with the docs</T></span>
            <span className="text-muted-foreground text-sm"><T>Quick start, API keys, models, pricing and the content policy.</T></span>
          </span>
          <span className="bg-foreground text-background inline-flex h-10 items-center justify-center gap-2 self-stretch rounded-md px-5 text-sm font-medium sm:self-auto">
            <T>Read the docs</T>
            <ArrowUpRight aria-hidden className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
          </span>
        </a>
      </Section>

      {chat && (
        <Section id="agents">
          <AgentSnippets base={apiBase} model={chat.id} href={studio} />
          <p className="mt-8 text-center"><a href={storagePath(locale as Locale)} className="underline underline-offset-4">{storageCopy[locale as Locale].at(-1)}</a></p>
        </Section>
      )}


      <Section id="models">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <h2 className={heading}><T>Models and prices</T></h2>
          {catalog.length === 0 ? (
            <a href={`${studio}/models`} className="self-center underline">{t("See current prices in AI Studio")}</a>
          ) : (
            <LiveModelTable groups={groups} />
          )}
          <a href={`${studio}/models`} className="self-center text-sm underline">{t("Cached input and web page prices are in AI Studio")}</a>
        </div>
      </Section>

      <FAQ t={localFaq} />

      {/* Same closing as the mining page: no box, the arc fades into the footer. */}
      <section className="bg-background overflow-hidden px-4 pt-10 sm:pt-16 md:pt-20">
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <h2 className={heading}><T>Your first answer is one prompt away</T></h2>
          <Button size="lg" className="h-12 rounded-lg px-6 text-base" asChild><a href={studio}><T>Open AI Studio</T></a></Button>
        </div>
        {/* The padding leaves room for the arc's own light above it. */}
        <div aria-hidden className="max-w-container -mx-4 h-72 px-4 pt-20 sm:mx-auto [mask-image:linear-gradient(#000_55%,transparent)] [&_[data-slot=glow]]:hidden">
          <RisingLargeIllustration />
        </div>
      </section>
    </LiveCatalog>
  );
}
