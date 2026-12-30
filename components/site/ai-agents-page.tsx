import { Bot, Braces, Clapperboard, Cpu, FileJson, Globe, KeyRound, Package, Server, ShieldCheck, SquareTerminal, Terminal, Wallet } from "lucide-react";

import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import RisingLargeIllustration from "@/components/illustrations/rising-large";
import { CodeTabs, GuideButton } from "@/components/site/ai-agents-code";
import { AgentDemo } from "@/components/site/ai-agents-demo";
import { WorkflowInspector } from "@/components/site/ai-agents-inspector";
import { LimitSimulator } from "@/components/site/ai-agents-limits";
import { CopyButton } from "@/components/site/copy-button";
import StickyCta from "@/components/site/sticky-cta";
import Glow from "@/components/ui/glow";
import { aiAgentsCopy, aiAgentsDocs as docs, aiAgentsPath } from "@/components/site/ai-agents-copy";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n";

const wrap = "max-w-container mx-auto flex flex-col items-center gap-10";
const h2 = "text-3xl font-semibold tracking-tight text-balance sm:text-5xl";
const lead = "text-muted-foreground max-w-2xl text-base text-pretty sm:text-lg";
const button = "inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-center font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none";
const primary = `${button} bg-foreground text-background hover:bg-foreground/90 shadow-lg`;
const secondary = `${button} border border-foreground/20 hover:bg-foreground/5`;
const card = "glass-1 border-border/10 rounded-2xl border p-5";
const textLink = "decoration-brand hover:text-brand font-medium underline underline-offset-4";
const external = { target: "_blank", rel: "noopener" };

const configs = [
  { name: "Claude Code", file: "terminal", code: `claude mcp add --transport http --scope user octaspace \\
  https://api.octa.space/mcp \\
  --header 'Authorization: Bearer \${OCTA_API_KEY}'` },
  { name: "Codex", file: "~/.codex/config.toml", code: `[mcp_servers.octaspace]
url = "https://api.octa.space/mcp"
bearer_token_env_var = "OCTA_API_KEY"
default_tools_approval_mode = "writes"` },
  { name: "opencode 2", file: "~/.config/opencode/opencode.json", code: `{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "octaspace": {
        "type": "remote",
        "url": "https://api.octa.space/mcp",
        "oauth": false,
        "headers": { "Authorization": "Bearer {env:OCTA_API_KEY}" }
      }
    }
  }
}` },
  { name: "Cursor", file: "~/.cursor/mcp.json", code: `{
  "mcpServers": {
    "octaspace": {
      "url": "https://api.octa.space/mcp",
      "headers": { "Authorization": "Bearer \${env:OCTA_API_AUTH}" }
    }
  }
}` },
]; 
// Both checked against docs.octa.space. Re-check when the API or MCP server changes.
const examples = [
  { name: "With your agent", file: "paste as a prompt", code: `Rent the cheapest OctaSpace machine with one RTX 4090.
Budget: at most $0.60 an hour and $1 in total, 30 minutes.
Show me the machine and its price before you rent it.
Run nvidia-smi over SSH, show me the output,
then stop the machine and tell me what it cost.` },
  { name: "With curl", file: "rent-gpu.sh", code: `#!/usr/bin/env bash
# Needs curl 7.76+, jq, an OctaSpace balance, OCTA_API_KEY,
# and your SSH public key added in Account → Credentials.
set -euo pipefail
: "\${OCTA_API_KEY:?export OCTA_API_KEY first}"
api=https://api.octa.space
call() { curl -sS --fail-with-body -H "Authorization: Bearer $OCTA_API_KEY" "$@"; }

# 1. Cheapest RTX 4090 up to $0.60/h (amounts are millionths of a dollar)
node=$(call "$api/services/compute" | jq -r '
  [.[] | select((tostring | test("RTX 4090(?! Laptop)")) and .base_price <= 600000)]
  | sort_by(.base_price) | .[0].node_number // empty')
[ -n "$node" ] || { echo "No matching machine right now"; exit 1; }

# 2. Rent it. OctaSpace stops it after 30 minutes or $1, whichever is first
uuid=$(call "$api/services/compute" -H "Content-Type: application/json" \\
  -d "{\\"node_number\\":\\"$node\\",\\"image\\":\\"ubuntu:24.04\\",\\"disk_size\\":20,
       \\"ssh\\":true,\\"max_minutes\\":30,\\"max_cost\\":1000000}" | jq -r .uuid)
trap 'call -X POST "$api/services/$uuid/stop" >/dev/null && echo "Stopped $uuid"' EXIT
echo "Rented node $node, session $uuid"

# 3. Wait until it is ready (up to 10 minutes)
for _ in $(seq 120); do
  info=$(call "$api/services/$uuid/info")
  [ "$(jq -r .status <<<"$info")" = ready ] && break
  sleep 5
done
[ "$(jq -r .status <<<"$info")" = ready ] || { echo "Not ready in time"; exit 1; }

# 4. Run a command on the GPU over SSH
read -r host port user < <(jq -r '(.ssh.direct // .ssh.proxy) | "\\(.host) \\(.port) \\(.user)"' <<<"$info")
for _ in 1 2 3 4 5 6; do
  ssh -n -p "$port" -o StrictHostKeyChecking=accept-new "$user@$host" nvidia-smi && exit 0
  sleep 10
done
echo "SSH did not connect"; exit 1` },
];
const devExamples = [
  { name: "curl", file: "terminal", code: `# Your balance, in millionths of a dollar
curl https://api.octa.space/accounts/balance \\
  -H "Authorization: Bearer $OCTA_API_KEY"

# Machines you can rent
curl https://api.octa.space/services/compute \\
  -H "Authorization: Bearer $OCTA_API_KEY"` },
  { name: "octa CLI", file: "terminal", code: `octa auth $OCTA_API_KEY   # log in
octa account              # balance
octa compute              # machines to rent
octa sessions             # what is running
octa hosting              # your own nodes` },
  { name: "SDKs", file: "install", code: `# Go
go get github.com/octaspace/go-sdk

# JavaScript / TypeScript
npm install @octaspace/sdk` },
];

function Heading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 className={h2}>{title}</h2>
      {text && <p className={lead}>{text}</p>}
    </div>
  );
}

export default function AiAgentsPage({ locale }: { locale: Locale }) {
  const t = aiAgentsCopy(locale);
  const url = `https://octa.space${aiAgentsPath(locale)}`;
  const pageLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url, url, name: t.metaTitle, description: t.metaDescription, inLanguage: locale, isPartOf: { "@type": "WebSite", name: "OctaSpace", url: "https://octa.space/" } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "OctaSpace", item: "https://octa.space/" },
          { "@type": "ListItem", position: 2, name: t.hero.eyebrow, item: url },
        ],
      },
    ],
  };

  return (
    <main className={"flex-1"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(t.faq)) }} />

      <Section data-placement="hero" className="relative overflow-hidden md:pt-24">
        <Glow variant="top" className="opacity-60" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 text-center">
          <div className="flex flex-col items-center gap-6">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase">{t.hero.eyebrow}</p>
            <h1 className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">{t.hero.title}</h1>
            <p className={lead}>{t.hero.text}</p>
            <div className="flex flex-col gap-3 self-stretch sm:flex-row sm:self-center">
              <a href="#mcp" className={primary}>{t.hero.primary}</a>
              <a href={docs.developers} {...external} className={secondary}>{t.hero.secondary}</a>
            </div>
            <p className="text-muted-foreground max-w-xl text-sm text-balance">{t.hero.note}</p>
          </div>
          <AgentDemo t={t.demo} />
        </div>
      </Section>

      <Section id="mcp" className="scroll-mt-16">
        <div className={wrap}>
          <Heading title={t.mcp.title} text={t.mcp.text} />
          <div className="w-full max-w-5xl">
            <WorkflowInspector t={t.mcp} />
          </div>
          <ul className="grid w-full max-w-5xl gap-4 md:grid-cols-3">
            {t.mcp.edges.map((edge, i) => {
              const Icon = [ShieldCheck, Wallet, Terminal][i];
              return (
                <li key={edge.name} className={card}>
                  <Icon aria-hidden className="text-brand size-6" />
                  <h3 className="mt-4 font-semibold">{edge.name}</h3>
                  <p className="text-muted-foreground mt-2 text-sm">{edge.text}</p>
                </li>
              );
            })}
          </ul>
          <p className="text-muted-foreground text-center text-sm">{t.mcp.also}</p>
          <a href={docs.overview} {...external} className={textLink}>{t.mcp.overview}</a>
        </div>
      </Section>

      <Section id="clients">
        <div className={wrap}>
          <Heading title={t.clients.title} text={t.clients.text} />
          <ol className="grid w-full max-w-5xl gap-6 md:grid-cols-3">
            {t.clients.steps.map((step, i) => (
              <li key={step.name} className="border-brand/50 border-t-2 pt-4">
                <h3 className="font-semibold">{i + 1}. {step.name}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="flex w-full max-w-3xl min-w-0 flex-col gap-3">
            <CodeTabs tabs={configs} />
            <p className="text-muted-foreground text-sm break-words">{t.clients.cursorNote} <code className="text-foreground">export OCTA_API_AUTH=&quot;$OCTA_API_KEY&quot;</code>. {t.clients.opencodeNote}</p>
            <p className="text-muted-foreground text-sm">{t.clients.other}</p>
          </div>
          <div className="w-full max-w-3xl"><GuideButton href={docs.connect} title={t.clients.cta} /></div>
        </div>
      </Section>

      <Section id="walkthrough" className="scroll-mt-16">
        <div className={wrap}>
          <Heading title={t.walkthrough.title} text={t.walkthrough.text} />
          <div className="flex w-full max-w-3xl min-w-0 flex-col gap-3">
            <p className="border-brand/40 bg-brand/5 rounded-xl border p-4 text-sm">{t.walkthrough.warning}</p>
            <CodeTabs tabs={examples} />
          </div>
          <p className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            <a href={docs.firstTask} {...external} className={textLink}>{t.walkthrough.cta}</a>
            <a href="https://docs.octa.space/developers/quick-start" {...external} className={textLink}>{t.walkthrough.api}</a>
          </p>
        </div>
      </Section>

      <Section id="workflows">
        <div className={wrap}>
          <Heading title={t.workflows.title} text={t.workflows.text} />
          <ul className="grid w-full max-w-5xl gap-4 md:grid-cols-2">
            {t.workflows.items.map((item) => (
              <li key={item.name} className={`${card} flex flex-col gap-3`}>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-muted-foreground text-sm">{item.text}</p>
                <div className="bg-foreground/5 mt-auto flex items-start justify-between gap-3 rounded-lg p-3">
                  <p className="min-w-0 font-mono text-xs leading-relaxed">
                    <span className="sr-only">{t.workflows.promptLabel}: </span>
                    <span aria-hidden className="text-brand">&gt; </span>{item.prompt}
                  </p>
                  <CopyButton text={item.prompt} />
                </div>
              </li>
            ))}
          </ul>
          <a href={docs.prompts} {...external} className={textLink}>{t.workflows.more}</a>
        </div>
      </Section>

      <Section id="safety">
        <div className={wrap}>
          <Heading title={t.safety.title} text={t.safety.text} />
          <div className="w-full max-w-5xl"><LimitSimulator t={t.limits} /></div>
          <div className="grid w-full max-w-5xl gap-10 lg:grid-cols-[3fr_2fr]">
            <ul>
              {t.safety.items.map((item) => (
                <li key={item.name} className="border-foreground/10 border-t py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold">{item.name}</h3>
                    {item.code && <code className="text-brand font-mono text-xs">{item.code}</code>}
                  </div>
                  <p className="text-muted-foreground mt-1 text-sm">{item.text}</p>
                </li>
              ))}
            </ul>
            <div className={`${card} self-start`}>
              <h3 className="font-semibold">{t.safety.fineTitle}</h3>
              <ul className="text-muted-foreground mt-3 flex list-disc flex-col gap-2 pl-5 text-sm">
                {t.safety.fine.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
          </div>
          <a href={docs.limits} {...external} className={textLink}>{t.safety.cta}</a>
        </div>
      </Section>

      <Section id="network">
        <div className={wrap}>
          <Heading title={t.network.title} text={t.network.text} />
          <ul className="grid w-full gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {t.network.items.map((item) => (
              <li key={item.name} className="border-brand/50 border-t-2 pt-4">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground text-center text-sm">{t.network.note}</p>
        </div>
      </Section>

      <Section id="services">
        <div className={wrap}>
          <Heading title={t.platform.title} text={t.platform.text} />
          <div className="flex w-full max-w-5xl flex-col items-center">
            <p className="border-brand bg-brand/10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border px-6 py-3 text-sm font-semibold">
              <KeyRound aria-hidden className="text-brand size-4" />
              {t.platform.hub}
              <span className="text-muted-foreground font-mono font-normal">api.octa.space</span>
            </p>
            {/* One line from the key to each service. */}
            <span aria-hidden className="bg-brand/50 h-8 w-px" />
            <span aria-hidden className="bg-brand/50 hidden h-px w-[calc(75%+0.75rem)] lg:block" />
            <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.platform.services.map((service, i) => {
                const Icon = [Cpu, Clapperboard, Globe, Server][i];
                const mcp = i === 0;
                return (
                  <li key={service.name} className="flex flex-col items-center">
                    <span aria-hidden className="bg-brand/50 hidden h-6 w-px lg:block" />
                    <div className={`flex w-full grow flex-col rounded-2xl border p-5 ${mcp ? "border-brand bg-brand/10" : "border-border/15 bg-foreground/[0.03]"}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="bg-brand/15 text-brand flex size-11 items-center justify-center rounded-xl">
                          <Icon aria-hidden className="size-5" />
                        </span>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${mcp ? "bg-foreground text-background" : "border-foreground/20 text-muted-foreground border"}`}>
                          {mcp ? t.platform.mcpAndApi : t.platform.apiOnly}
                        </span>
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold tracking-tight">{service.name}</h3>
                      <p className="text-muted-foreground mt-2 text-sm">{service.text}</p>
                      <ul className="border-foreground/10 mt-4 mb-5 flex flex-col gap-2 border-t pt-4 text-sm">
                        {service.can.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span aria-hidden className="bg-brand mt-2 size-1.5 shrink-0 rounded-full" />
                            {line}
                          </li>
                        ))}
                      </ul>
                      <p className="text-muted-foreground mt-auto text-xs">{t.platform.ways}: {service.ways}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="text-muted-foreground max-w-2xl text-center text-sm">{t.platform.note}</p>
        </div>
      </Section>

      <Section id="developers">
        <div className={wrap}>
          <Heading title={t.developers.title} text={t.developers.text} />
          <div className="grid w-full max-w-5xl items-center gap-6 lg:grid-cols-2">
            <div className="min-w-0"><CodeTabs tabs={devExamples} /></div>
            <ul className="flex min-w-0 flex-col gap-2">
              {t.developers.items.map((item, i) => {
                const Icon = [Braces, FileJson, Package, SquareTerminal, Bot][i];
                return (
                  <li key={item.name}>
                    <a href={item.href} {...external} className="border-border/10 bg-foreground/[0.03] hover:border-brand group flex items-center gap-4 rounded-xl border p-3 transition-colors">
                      <span className="bg-brand/15 text-brand flex size-10 shrink-0 items-center justify-center rounded-lg">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{item.name}</span>
                        <span className="text-muted-foreground block text-sm">{item.text}</span>
                      </span>
                      <span aria-hidden className="text-muted-foreground group-hover:text-brand">→</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <a href={docs.developers} {...external} className={textLink}>{t.developers.cta}</a>
        </div>
      </Section>

      <FAQ t={t.faq} />

      <Section>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 className={h2}>{t.closing.title}</h2>
          <p className={lead}>{t.closing.text}</p>
          <div className="flex flex-col gap-3 self-stretch sm:flex-row sm:self-center">
            <a href={docs.connect} {...external} className={primary}>{t.closing.primary} →</a>
            <a href={docs.developers} {...external} className={secondary}>{t.closing.secondary}</a>
          </div>
        </div>
      </Section>
      <div aria-hidden className="max-w-container mx-auto max-h-60 overflow-hidden px-4 [mask-image:linear-gradient(#000_40%,transparent)]">
        <RisingLargeIllustration />
      </div>
      <StickyCta href={docs.connect} label="Connect your agent" note="Every rental has price, time and cost limits" />
    </main>
  );
}
