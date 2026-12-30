import { ArrowRight, Check, Minus } from "lucide-react";

import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import RisingLargeIllustration from "@/components/illustrations/rising-large";
import { CodeTabs, GuideButton } from "@/components/site/ai-agents-code";
import { AgentDemo } from "@/components/site/ai-agents-demo";
import StickyCta from "@/components/site/sticky-cta";
import Glow from "@/components/ui/glow";
import { aiAgentsCopy, aiAgentsDocs as docs, aiAgentsPath } from "@/components/site/ai-agents-copy";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n";

const wrap = "max-w-container mx-auto flex flex-col gap-10";
const h2 = "text-3xl font-semibold tracking-tight text-balance sm:text-5xl";
const lead = "text-muted-foreground max-w-2xl text-base text-pretty sm:text-lg";
const button = "inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-center font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none";
const primary = `${button} bg-foreground text-background hover:bg-foreground/90 shadow-[0_0_40px_-8px_var(--brand)]`;
const secondary = `${button} border border-foreground/20 hover:bg-foreground/5`;
const card = "glass-1 border-border/10 rounded-2xl border p-5";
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
const tools = [
  ["search_machines", "Find machines by GPU, memory, price, country and uptime", "No"],
  ["rent_machine", "Start a container with price, time and cost limits", "Yes"],
  ["list_sessions", "Running sessions and what they cost", "No"],
  ["get_session", "Status, SSH address, ports and cost", "No"],
  ["get_logs", "Session logs", "No"],
  ["extend_session", "Move the time limit", "If it runs longer"],
  ["stop_session", "Stop and delete the session’s disk", "No"],
  ["get_balance", "Your balance", "No"],
  ["list_deposits", "Deposits and whether they are credited", "No"],
  ["top_up", "Add funds from the agent’s own wallet, if it has one", "Yes"],
];
function Heading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="flex flex-col gap-4">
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

      <Section data-placement="hero" className="relative overflow-hidden md:py-24">
        <Glow variant="top" />
        <div className="max-w-container relative mx-auto grid items-center gap-12 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col items-start gap-6">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase">{t.hero.eyebrow}</p>
            <h1 className="text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">{t.hero.title}</h1>
            <p className={lead}>{t.hero.text}</p>
            <div className="flex flex-col gap-3 self-stretch sm:flex-row sm:self-auto">
              <a href={docs.connect} {...external} className={primary}>Connect your agent →</a>
              <a href="#walkthrough" className={secondary}>Copy a working example</a>
            </div>
            <p className="text-muted-foreground text-sm">Setup takes about five minutes. Your first prompt can be free: ask for your balance and the cheapest RTX 4090s, and rent nothing.</p>
          </div>

          <AgentDemo />
        </div>
      </Section>

      {/* Capabilities + traditional vs. agent-driven comparison. */}
      <Section id="designed">
        <div className={wrap}>
          <Heading title={t.designed.title} text={t.designed.text} />

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {tools.map(([name, what, paid]) => (
              <li key={name} className={`${card} flex flex-col gap-2 ${paid === "No" ? "" : "border-brand/50"}`}>
                <code className="text-brand font-mono text-sm break-all">{name}</code>
                <span className="text-sm">{what}</span>
                <span className="text-muted-foreground mt-auto text-xs">Costs money: {paid}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold tracking-tight">{t.designed.compareTitle}</h3>
            <div className="grid gap-4 lg:grid-cols-2">
              {/* Traditional: hand-driven, one linear lane. */}
              <div className={`${card} flex flex-col gap-3`}>
                <div>
                  <p className="font-semibold">{t.designed.traditional.name}</p>
                  <p className="text-muted-foreground text-sm">{t.designed.traditional.note}</p>
                </div>
                <ol aria-label={t.designed.traditional.name} className="text-muted-foreground flex flex-col gap-2 text-sm">
                  {t.designed.traditional.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="border-foreground/20 text-muted-foreground flex size-5 shrink-0 items-center justify-center rounded-full border text-[11px]">{i + 1}</span>
                      <span>{step}</span>
                      {i < t.designed.traditional.steps.length - 1 && (
                        <ArrowRight aria-hidden className="text-muted-foreground/60 ml-auto size-3.5 shrink-0" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Agent-driven: same outcome, described in one prompt. */}
              <div className={`${card} border-brand/40 bg-brand/[0.04] flex flex-col gap-3`}>
                <div>
                  <p className="text-brand font-semibold">{t.designed.agentDriven.name}</p>
                  <p className="text-muted-foreground text-sm">{t.designed.agentDriven.note}</p>
                </div>
                <ol aria-label={t.designed.agentDriven.name} className="flex flex-col gap-2 text-sm">
                  {t.designed.agentDriven.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="bg-brand text-background flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold">{i + 1}</span>
                      <span>{step}</span>
                      {i < t.designed.agentDriven.steps.length - 1 && (
                        <ArrowRight aria-hidden className="text-brand/60 ml-auto size-3.5 shrink-0" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* One concrete run, start to finish. */}
      <Section id="walkthrough" className="scroll-mt-16">
        <div className={wrap}>
          <Heading title="Get a working GPU session now" text="Paste the prompt into a connected agent, or save the script and run it with bash. Both rent a real RTX 4090, run nvidia-smi on it and stop it. This spends real balance: up to $1." />
          <CodeTabs tabs={examples} />
          <p className="text-muted-foreground text-sm">Some machines have a minimum rent of up to 60 minutes, charged even if you stop sooner. If that is above the cost limit, the rental is refused.</p>
          <GuideButton href={docs.firstTask} title={t.walkthrough.cta} />
          <GuideButton href="https://docs.octa.space/developers/quick-start" title="API quick start: CLI, curl, Go and JavaScript" />
        </div>
      </Section>

      <Section id="mcp" className="scroll-mt-16">
        <div className={wrap}>
          <Heading title={t.mcp.title} text={t.mcp.text} />

          {/* The centrepiece: two lanes, so it is clear which steps are MCP tools. */}
          <div className="border-foreground/10 rounded-2xl border p-5 sm:p-8">
            <ul aria-hidden className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <li className="flex items-center gap-2"><span className="bg-brand size-3 rounded-full" />{t.mcp.toolLane}</li>
              <li className="flex items-center gap-2"><span className="border-brand size-3 rounded-full border-2 border-dashed" />{t.mcp.shellLane}</li>
            </ul>
            <p className="mb-4 font-semibold">{t.mcp.start}</p>
            <ol aria-label={t.mcp.flowLabel} className="flex flex-col">
              {t.mcp.steps.map((step) => (
                <li key={step.name} className="relative grid grid-cols-[1.5rem_1fr] gap-x-4 pb-6 last:pb-0 md:grid-cols-[1.5rem_12rem_15rem_1fr] md:items-baseline">
                  <span aria-hidden className="bg-foreground/15 absolute top-5 bottom-0 left-3 w-px [li:last-child_&]:hidden" />
                  <span aria-hidden className={`mx-auto mt-1 size-3.5 rounded-full md:self-start ${step.ssh ? "border-brand border-2 border-dashed" : "bg-brand"}`} />
                  <h3 className="font-semibold">{step.name}</h3>
                  <p className="col-start-2 md:col-start-auto">
                    <code className={`inline-block rounded-md border px-2 py-1 font-mono text-xs ${step.ssh ? "border-brand/60 border-dashed" : "border-brand/30 bg-brand/10"}`}>{step.how}</code>
                    <span className="sr-only"> ({step.ssh ? t.mcp.shellLane : t.mcp.toolLane})</span>
                  </p>
                  <p className="text-muted-foreground col-start-2 mt-1 text-sm md:col-start-auto md:mt-0">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="text-muted-foreground text-sm">{t.mcp.also}</p>
          <GuideButton href={docs.overview} title={t.mcp.overview} />
        </div>
      </Section>

      <Section id="clients">
        <div className={wrap}>
          <Heading title={t.clients.title} text={t.clients.text} />
          <div className="text-muted-foreground flex flex-col gap-2 text-sm">
            <p>First put your key in the environment: <code className="text-foreground">export OCTA_API_KEY="octa_ak_..."</code></p>
            <p>Cursor also needs: <code className="text-foreground">export OCTA_API_AUTH="$OCTA_API_KEY"</code>. The opencode tab is version 2; in version 1 remove the <code>servers</code> level.</p>
          </div>
          <CodeTabs tabs={configs} />
          <p className="text-muted-foreground max-w-3xl text-sm">{t.clients.other}</p>
          <GuideButton href={docs.connect} title={t.clients.cta} />
        </div>
      </Section>

      <Section id="workflows">
        <div className={wrap}>
          <Heading title={t.workflows.title} text={t.workflows.text} />
          <ul className="grid gap-4 md:grid-cols-2">
            {t.workflows.items.map((item) => (
              <li key={item.name} className={`${card} flex flex-col gap-3`}>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-muted-foreground text-sm">{item.text}</p>
                <p className="bg-foreground/5 mt-auto rounded-lg p-3 font-mono text-xs leading-relaxed">
                  <span className="sr-only">{t.workflows.promptLabel}: </span>
                  <span aria-hidden className="text-brand">&gt; </span>{item.prompt}
                </p>
              </li>
            ))}
          </ul>
          <GuideButton href={docs.prompts} title={t.workflows.more} />
        </div>
      </Section>

      <Section id="safety">
        <div className={wrap}>
          <Heading title={t.safety.title} text={t.safety.text} />
          <div className="grid gap-10 lg:grid-cols-[3fr_2fr]">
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
          <GuideButton href={docs.limits} title={t.safety.cta} />
        </div>
      </Section>

      <Section id="network">
        <div className={wrap}>
          <Heading title={t.network.title} text={t.network.text} />
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {t.network.items.map((item) => (
              <li key={item.name} className="border-brand/50 border-t-2 pt-4">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground text-sm">{t.network.note}</p>
        </div>
      </Section>

      <Section id="services">
        <div className={wrap}>
          <Heading title={t.platform.title} text={t.platform.text} />
          {/* Rows stack into blocks on phones, so nothing is cut off. */}
          <table className="w-full text-left text-sm">
            <thead className="sr-only md:not-sr-only">
              <tr>{t.platform.head.map((h) => <th key={h} scope="col" className="pr-4 pb-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {t.platform.rows.map(([name, what, mcp, other]) => (
                <tr key={name} className="border-foreground/10 block border-t py-4 md:table-row md:py-0">
                  <th scope="row" className="block text-base font-semibold md:table-cell md:py-4 md:pr-4 md:align-top">{name}</th>
                  <td className="text-muted-foreground block py-1 md:table-cell md:py-4 md:pr-4 md:align-top">{what}</td>
                  <td className="block py-1 md:table-cell md:py-4 md:pr-4 md:align-top">
                    <span className="flex items-center gap-2">
                      <span className="text-muted-foreground md:hidden">{t.platform.head[2]}:</span>
                      {mcp ? <Check aria-hidden className="text-brand size-4" /> : <Minus aria-hidden className="text-muted-foreground size-4" />}
                      {mcp ? t.platform.yes : t.platform.no}
                    </span>
                  </td>
                  <td className="text-muted-foreground block py-1 md:table-cell md:py-4 md:align-top">{other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="developers">
        <div className={wrap}>
          <Heading title={t.developers.title} text={t.developers.text} />
          <ul>
            {t.developers.items.map((item) => (
              <li key={item.name} className="border-foreground/10 grid gap-1 border-t py-4 md:grid-cols-[12rem_1fr] md:gap-6">
                <h3><a href={item.href} {...external} className="hover:text-brand underline underline-offset-4">{item.name}</a></h3>
                <p className="text-muted-foreground text-sm">{item.text}</p>
              </li>
            ))}
          </ul>
          <GuideButton href={docs.developers} title={t.developers.cta} />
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