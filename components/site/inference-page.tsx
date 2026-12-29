import OctaRouter from "@/components/site/octaai-router";
import { AgentSnippets } from "@/components/site/agent-snippets";
import { ApiTerminal } from "@/components/site/api-terminal";
import { Media } from "@/components/site/octaai-arts";
import { ApiFlow } from "@/components/site/octaai-flow";
import { PrivacyCore } from "@/components/site/privacy-core";
import { ModelTable } from "@/components/site/octaai-models";
import { OctaGenesis } from "@/components/site/octaai-genesis";
import RisingLargeIllustration from "@/components/illustrations/rising-large";
import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import { Button } from "@/components/ui/button";
import Glow from "@/components/ui/glow";
import { Section } from "@/components/ui/section";

const studio = "https://ai.octa.space";
const heading = "text-center text-3xl font-semibold text-balance sm:text-5xl";

type Price = { label: string; unit: string; usd: number; per: number };
type Model = {
  id: string;
  name: string;
  description: string;
  prices: Price[];
  context_tokens: number | null;
  tasks: string[];
};

const groups = [
  { id: "llm", title: "Language models", tasks: ["chat", "embed"] },
  { id: "image", title: "Images", tasks: ["generate"] },
  { id: "video", title: "Video", tasks: ["video", "stitch"] },
  { id: "music", title: "Music", tasks: ["music"] },
  { id: "stt", title: "Speech to text", tasks: ["transcribe"] },
  { id: "3d", title: "3D mesh", tasks: ["mesh", "3d"] },
];

type Totals = { tokens: number; images: number; jobs: number; videos: number };

async function getTotals(): Promise<Totals | null> {
  try {
    const res = await fetch("https://api.octa.space/network");
    return res.ok ? ((await res.json()).ai?.total ?? null) : null;
  } catch {
    return null;
  }
}

async function getFacts(): Promise<string> {
  try {
    const data = await (await fetch("https://api.octa.space/network")).json();
    return `${data.power.gpus} GPUs in ${data.nodes.countries} countries on the network`;
  } catch {
    return "";
  }
}

async function getCatalog(): Promise<Model[]> {
  try {
    const res = await fetch("https://api.octa.space/network");
    if (!res.ok) return [];
    return (await res.json()).ai?.catalog ?? [];
  } catch {
    return [];
  }
}

function price({ usd, unit, per }: Price) {
  const amount = `$${Number(usd.toFixed(5))}`;
  if (per === 1_000_000) return `${amount} / 1M ${unit}s`;
  if (per === 60) return `${amount} / minute`;
  return `${amount} / ${unit}`;
}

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
    { question: "How am I charged?", answer: "By usage. Text is priced per token, images per picture, and video, music and transcription by duration." },
    { question: "Do I need to rent a GPU?", answer: "No. You pick a model and send a request. If you want a whole machine, rent a GPU from the marketplace." },
    { question: "How long are Studio chats kept?", answer: "Studio data is temporary. Chats are deleted after 7 days without activity." },
  ],
};

function cheapest(models: Model[]) {
  const list = models
    .filter((m) => !m.tasks.some((t) => t === "embed" || t === "stitch"))
    .flatMap((m) => m.prices.filter((p) => p.label === "Output tokens" || p.unit !== "token" && p.unit !== "fetch"))
    .sort((a, b) => a.usd / a.per - b.usd / b.per);
  return list[0] ? `from ${price(list[0])}` : "Pricing in AI Studio";
}

// One model of each kind for the network illustration.
export default async function InferencePage() {
  const [catalog, totals, facts] = await Promise.all([getCatalog(), getTotals(), getFacts()]);
  const chat = catalog.find((m) => m.tasks.includes("chat"));
  const stats = totals
    ? ([["tokens generated", totals.tokens], ["jobs run", totals.jobs], ["images made", totals.images], ["videos made", totals.videos]] as const)
    : [];
  return (
    // One roomy rhythm for every section below the hero.
    <div className="[&_[data-slot=section]:not(#more)]:py-20 sm:[&_[data-slot=section]:not(#more)]:py-28 md:[&_[data-slot=section]:not(#more)]:py-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }} />

      <OctaGenesis
        studio={studio}
        facts={facts}
        prices={Object.fromEntries(groups.map((g) => [g.id, cheapest(catalog.filter((m) => m.tasks.some((t) => g.tasks.includes(t))))]))}
      />

      <Section id="more" className="scroll-mt-16 py-4 sm:py-6 md:py-8">
        {stats.length > 0 && (
          <dl className="max-w-container border-border/10 divide-border/10 relative mx-auto grid grid-cols-2 border-y lg:grid-cols-4 lg:divide-x">
            {stats.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse px-4 py-5 text-center">
                <dt className="text-muted-foreground text-sm">{label}, last 30 days</dt>
                <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value)}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Section>

      <Section id="privacy" className="md:py-20">
        <div className="max-w-container mx-auto flex flex-col gap-12">
          <PrivacyCore />
        </div>
      </Section>

      <Section id="network" className="overflow-hidden md:py-10">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className={heading}>One queue, many machines</h2>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Your request joins the Octa queue, a node running that model picks it up, and the answer comes back to you.
            </p>
          </div>
          <figure className="w-full">
            <OctaRouter
              requests={groups.flatMap((g) => {
                const model = catalog.find((m) => m.tasks.some((t) => g.tasks.includes(t)));
                return model ? [{ kind: g.id, model: model.name }] : [];
              })}
            />
            <figcaption className="text-muted-foreground mt-2 text-center text-xs">Illustration of how requests are routed. Not live traffic.</figcaption>
          </figure>
        </div>
      </Section>

      <Section className="md:py-10">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <h2 className={heading}>Six kinds of generation, one account</h2>
          <ul className="grid gap-5 lg:grid-cols-3">
            {showcase.map((item) => {
              const group = groups.find((g) => g.id === item.id)!;
              const models = catalog.filter((m) => m.tasks.some((t) => group.tasks.includes(t)));
              return (
                <li key={item.id} id={item.id} className={`${["llm", "music", "stt"].includes(item.id) ? "lg:col-span-2" : ""} group glass-1 border-border/10 hover:border-brand/50 flex min-w-0 flex-col overflow-hidden rounded-2xl border transition-colors`}>
                  <div className="relative flex h-72 items-center justify-center overflow-hidden">
                    <div aria-hidden className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_70%_at_50%_50%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
                    <div className="relative flex size-full items-center justify-center"><Media id={item.id} /></div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-6 pt-2">
                    <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.text}</p>
                    <ul className="flex flex-wrap gap-2 pt-1">
                      {models.slice(0, 4).map((m) => (
                        <li key={m.id} className="border-border/15 rounded-full border px-3 py-1 text-xs">{m.name}</li>
                      ))}
                    </ul>
                    <p className="text-brand mt-auto pt-2 font-semibold">{cheapest(models)}</p>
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
            <h2 className={heading}>One API for everything</h2>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Text, images, video, music and speech through a single endpoint, with one key.
            </p>
          </div>
          <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0"><ApiTerminal base={apiBase} /></div>
            <div className="mx-auto w-full max-w-md min-w-0"><ApiFlow /></div>
          </div>
        </div>
      </Section>

      {chat && (
        <Section id="agents">
          <AgentSnippets base={apiBase} model={chat.id} href={studio} />
        </Section>
      )}


      <Section id="models" className="md:py-10">
        <div className="max-w-container mx-auto flex flex-col gap-8">
          <h2 className={heading}>Models and prices</h2>
          {catalog.length === 0 ? (
            <a href={`${studio}/models`} className="self-center underline">See current prices in AI Studio</a>
          ) : (
            <ModelTable
              groups={groups.map((g) => ({
                title: g.title,
                models: catalog
                  .filter((m) => m.tasks.some((t) => g.tasks.includes(t)))
                  .map((m) => ({
                    id: m.id,
                    name: m.name,
                    note: m.context_tokens ? `${Math.round(m.context_tokens / 1024)}K context` : m.id,
                    prices: m.prices
                      .filter((p) => p.label !== "Cached input tokens" && p.unit !== "fetch")
                      .map((p) => (p.unit === "token" ? `${p.label.replace(" tokens", "")} ` : "") + price(p)),
                  })),
              }))}
            />
          )}
          <a href={`${studio}/models`} className="self-center text-sm underline">Cached input and web page prices are in AI Studio</a>
        </div>
      </Section>

      <FAQ t={faq} />

      <Section className="md:py-16">
        <div className="max-w-container border-border/10 relative mx-auto flex flex-col items-center gap-6 overflow-hidden rounded-3xl border px-6 pt-14 pb-44 sm:pb-56">
          <Glow variant="bottom" className="opacity-60" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 overflow-hidden [mask-image:linear-gradient(to_bottom,black_40%,transparent)] sm:h-44"><RisingLargeIllustration /></div>
          <h2 className={`${heading} relative`}>Your first answer is one prompt away</h2>
          <Button size="lg" className="relative h-12 rounded-lg px-6 text-base" asChild><a href={studio}>Open AI Studio</a></Button>
        </div>
      </Section>
    </div>
  );
}
