import type { Metadata } from "next";

import { de } from "@/components/site/ai-agents-copy-de";
import { it } from "@/components/site/ai-agents-copy-it";
import { uk } from "@/components/site/ai-agents-copy-uk";
import { ru } from "@/components/site/ai-agents-copy-ru";
import { zh } from "@/components/site/ai-agents-copy-zh";
import { siteConfig } from "@/config/site";
import { type Locale, localeTags } from "@/lib/i18n";

// Claims on this page come from docs.octa.space/agents and /developers
// (checked 30 Dec 2026). Re-check them when the MCP server changes.
//
// To add a language: add its copy to `copy`, list it in `aiAgentsLocales`,
// and add app/(intl)/[locale]/ai-agents/page.tsx. Metadata, hreflang, the
// sitemap and the language menu follow from the list.

const docs = "https://docs.octa.space";

export const aiAgentsDocs = {
  overview: `${docs}/agents/overview`,
  connect: `${docs}/agents/connect`,
  limits: `${docs}/agents/limits-and-safety`,
  prompts: `${docs}/agents/prompts`,
  firstTask: `${docs}/agents/first-task`,
  topUp: `${docs}/agents/top-up`,
  developers: `${docs}/developers/overview`,
  api: `${docs}/developers/api-reference`,
  sdks: `${docs}/developers/sdks/overview`,
  cli: `${docs}/developers/cli`,
  openapi: "https://api.octa.space/swagger",
};

const en = {
  metaTitle: "GPU Infrastructure for AI Agents: MCP Server | OctaSpace",
  metaDescription:
    "Let Claude Code, Codex, Cursor or opencode find, rent, monitor and stop GPUs through the OctaSpace MCP server, with price, time and cost limits.",
  hero: {
    eyebrow: "AI Agent Infrastructure",
    title: "Give AI Agents Access to Real GPU Infrastructure",
    text: "Your coding agent can find a GPU, rent it, run the job over SSH, watch the cost and shut it down, through OctaSpace’s official MCP server and developer APIs.",
    primary: "Explore the MCP Integration",
    secondary: "Read Developer Documentation",
    note: "Works with Claude Code, Codex, Cursor and opencode. Your first prompt can cost nothing: ask for your balance and the cheapest RTX 4090s.",
  },
  demo: {
    label: "Sample run of an AI agent renting a GPU",
    badge: "Illustration with sample prices",
    pause: "Pause",
    play: "Play",
    prompt: "Transcribe ./recordings with Whisper on a GPU with 16 GB or more. Spend at most $0.60 an hour and $1 in total.",
    phases: ["Search", "Rent", "Run", "Stop"],
    calls: [
      ["search_machines", "1 machine fits the memory and price"],
      ["rent_machine", "RTX 4090 · max $1.00 · max 60 min"],
      ["ssh", "Installs Whisper, copies transcripts back"],
      ["stop_session", "Done. 25 minutes, $0.21"],
    ],
    market: "Marketplace",
    // name, memory, price per hour, note after the search ("" = match)
    machines: [
      ["RTX 3080", "10 GB", "$0.18", "Too little memory"],
      ["RTX 4090", "24 GB", "$0.47", ""],
      ["RTX 5090", "32 GB", "$0.72", "Over budget"],
      ["RTX PRO 6000", "96 GB", "$1.40", "Over budget"],
    ],
    states: { match: "Match", rented: "Rented", running: "Running", stopped: "Released" },
    time: "Time",
    cost: "Cost",
  },
  mcp: {
    title: "The Full GPU Lifecycle, Through MCP",
    text: "From a sentence to a running workload to a clean shutdown. Your agent manages the machine with OctaSpace’s MCP tools and does the work on it from its own shell over SSH.",
    toolLane: "MCP tool",
    shellLane: "Agent’s shell, over SSH",
    sends: "Agent sends",
    returns: "Comes back",
    sample: "Sample values in plain words, not the raw protocol.",
    stepsLabel: "Agent workflow, in order",
    steps: [
      { name: "Discover available GPUs", tool: "search_machines", ssh: false, text: "Search and filter the marketplace by GPU model, VRAM, price, country and uptime.", send: ["GPU: RTX 4090", "Memory: 16 GB or more", "Price: up to $0.60 an hour"], back: ["Matching machines", "Price, country and uptime for each"] },
      { name: "Compare prices and locations", tool: "search_machines", ssh: false, text: "The agent weighs the offers against your task and can show you its pick before spending anything.", send: ["Your task and budget"], back: ["RTX 4090 · 24 GB · $0.47 an hour", "“Shall I rent this one?”"] },
      { name: "Rent machines", tool: "rent_machine", ssh: false, text: "Starts a container on the chosen machine. Every rental carries its limits.", send: ["max_price_per_hour: $0.60", "max_minutes: 60", "max_cost: $1.00"], back: ["A new session, starting up"] },
      { name: "Execute workloads through SSH", tool: "get_session + ssh", ssh: true, text: "The session reports where to connect. The agent signs in with your SSH key, copies files over, installs what it needs, runs the job and brings the results back.", send: ["Your recordings", "Install and run Whisper"], back: ["SSH host, port and user", "Transcripts in ./transcripts"] },
      { name: "Monitor sessions and costs", tool: "list_sessions", ssh: false, text: "See which sessions are running and what each has cost so far.", send: ["Show my running sessions"], back: ["1 running", "Cost so far: $0.18"] },
      { name: "Read logs", tool: "get_logs", ssh: false, text: "Check what the session reported when something looks slow or stuck.", send: ["Logs for this session"], back: ["Session log output"] },
      { name: "Extend rentals", tool: "extend_session", ssh: false, text: "Move the time limit when a job needs longer. It does not raise the cost limit.", send: ["30 more minutes"], back: ["A new time limit"] },
      { name: "Terminate rentals", tool: "stop_session", ssh: false, text: "Stops the machine and deletes its disk, so results are copied back first.", send: ["Stop this session"], back: ["Stopped after 25 minutes", "Cost: $0.21"] },
    ],
    edges: [
      { name: "Limits the agent cannot forget", text: "OctaSpace enforces the time and cost limits on every MCP rental, even if the agent quits or your laptop sleeps." },
      { name: "An agent that can top up", text: "With its own x402 wallet, an agent can add $5 to $100 to your balance in USDC on Base." },
      { name: "A real machine over SSH", text: "Use your own tools, libraries and scripts in the container, not a fixed set of job types." },
    ],
    also: "The server also offers get_balance, list_deposits and top_up.",
    overview: "Read the MCP overview",
  },
  clients: {
    title: "Connect Your Coding Agent",
    text: "Three steps, one server address for every client.",
    steps: [
      { name: "Create an API key", text: "In the console under Account → Credentials. Export it as OCTA_API_KEY." },
      { name: "Add your SSH key", text: "Add your public key on the same page, so your agent can work on the machine." },
      { name: "Add the server", text: "Pick your client below and copy its setup." },
    ],
    cursorNote: "Cursor also needs",
    opencodeNote: "The opencode tab is for version 2. In version 1, remove the servers level.",
    other: "Other MCP clients work if they support Streamable HTTP with custom headers. Without SSH access, an agent can still search, rent, read logs and stop machines, but cannot work on them. Browser-only OAuth apps are not supported.",
    cta: "Get the exact setup for your client",
  },
  walkthrough: {
    title: "Get a Working GPU Session Now",
    text: "Paste the prompt into a connected agent, or save the script and run it with bash. Both rent a real RTX 4090, run nvidia-smi on it and stop it.",
    warning: "This spends real balance, up to $1. Some machines have a minimum rental of up to 60 minutes, charged even if you stop sooner.",
    cta: "Follow the first-task guide",
    api: "Prefer code? API quick start",
  },
  workflows: {
    title: "Let Your Agent Manage the Infrastructure",
    text: "These are workflows you can build with the tools above. Your agent follows your instructions and permissions. OctaSpace does not run these steps on its own.",
    promptLabel: "Example prompt",
    items: [
      { name: "AI model experimentation", text: "Find a suitable GPU, install dependencies, run an experiment and bring the results back.", prompt: "Rent a GPU with at least 12 GB, run the tests in tests/gpu, fix failures, then stop the machine." },
      { name: "AI model inference", text: "Provision suitable hardware, deploy a model and run inference tasks against it.", prompt: "Serve Qwen2.5-7B-Instruct with vLLM for an hour behind a random key." },
      { name: "Fine-tuning", text: "Pick hardware by VRAM and price, run the training job and watch the spend.", prompt: "LoRA fine-tune on data/train.jsonl. Do a trial run first and report the cost." },
      { name: "Batch processing", text: "Provision compute for one job, process the files and terminate the machine.", prompt: "Transcribe ./recordings with Whisper, save the text files here, then stop." },
    ],
    more: "See more example prompts",
  },
  limits: {
    heading: "Try the limits",
    price: "Machine and disk price",
    maxPrice: "Maximum hourly price",
    minutes: "Maximum duration",
    cost: "Maximum session cost",
    perHour: "/h",
    min: "min",
    refused: "Rental refused",
    refusedText: "This machine costs more than your hourly limit, so nothing is rented and nothing is spent.",
    stops: "The machine stops after",
    byTime: "Your time limit is reached first.",
    byCost: "Your cost limit is reached first.",
    spend: "Spend at that point, about",
    note: "An estimate. Traffic also counts toward the cost limit and can add to the final charge. Some machines have a minimum rental.",
  },
  safety: {
    title: "Give Agents Power Without Giving Up Control",
    text: "Set limits before you let an agent provision anything on its own. Every rental through the MCP server carries them, and OctaSpace enforces them even if your laptop sleeps.",
    items: [
      { name: "Maximum hourly price", code: "max_price_per_hour", text: "The rental is refused if machine plus disk costs more. Traffic is not included in this check." },
      { name: "Maximum rental duration", code: "max_minutes", text: "The machine stops this long after it is ready." },
      { name: "Maximum session cost", code: "max_cost", text: "The machine stops before the total, including disk and traffic, goes over." },
      { name: "Approval controls", code: "", text: "Clients such as Claude Code, Codex and opencode can ask you before renting, extending or stopping." },
      { name: "Account balance", code: "", text: "Your balance is the only hard ceiling, plus anything in an agent wallet if you give it one." },
    ],
    fineTitle: "What the limits do not promise",
    fine: [
      "Limits apply to each session, not to your total spend.",
      "The final charge can run slightly over by the last minute of traffic.",
      "Some machines have a minimum rental of up to 60 minutes, charged even if you stop sooner.",
      "When a limit is reached, everything on the disk is deleted. Only volumes persist.",
      "Limits protect against mistakes, not against a misbehaving agent. Use a separate API key for each agent.",
    ],
    cta: "Read limits and safety",
  },

  network: {
    title: "Access a Distributed Network of GPU Providers",
    text: "OctaSpace connects you with GPU machines run by independent providers in different locations. Your agent searches what is available and picks a machine that fits the job.",
    items: [
      { name: "Range of GPUs", text: "Different models and VRAM sizes, from consumer cards to data center hardware." },
      { name: "Choose a location", text: "Filter machines by country." },
      { name: "Marketplace pricing", text: "Providers set their own prices, so you can compare before renting." },
      { name: "Your software", text: "Containers with SSH access for the workload you need." },
      { name: "Know before you rent", text: "Compare hardware details and uptime for each machine." },
    ],
    note: "Availability, performance and reliability vary between independent providers.",
  },

  platform: {
    title: "One API. Multiple Infrastructure Services.",
    text: "OctaSpace is more than GPU rental. One account and one API key open compute, rendering, VPN and hosting.",
    hub: "One API key",
    mcpAndApi: "MCP + REST API",
    apiOnly: "REST API",
    ways: "Also through",
    services: [
      { name: "Compute", text: "Discover, rent and manage GPU machines.", can: ["Search rentable machines", "Start one or many sessions", "Read logs and stop"], ways: "SDKs, CLI, console" },
      { name: "Rendering", text: "Access distributed rendering through OctaRender.", can: ["List render nodes", "Start one or many render sessions", "Billed by the hour"], ways: "SDKs, console" },
      { name: "VPN", text: "Access the network from other locations through OctaVPN.", can: ["List VPN nodes and protocols", "Start a session and get its config", "Billed by traffic"], ways: "JavaScript SDK, console" },
      { name: "Hosting", text: "Manage the machines you host on OctaSpace.", can: ["List and inspect your nodes", "Change prices", "Take nodes off rent or offer them again"], ways: "SDKs, CLI, console" },
    ],
    note: "The MCP server covers compute today. Rendering, VPN and hosting are reached through the REST API and the other routes shown, not through MCP.",
  },
  developers: {
    title: "Built for Developers and Automation",
    text: "Prefer code to conversation? Call the platform directly.",
    items: [
      { name: "REST API", text: "JSON over HTTPS at api.octa.space, with a bearer API key.", href: aiAgentsDocs.api },
      { name: "OpenAPI", text: "Published schema and explorer. Generate a client in other languages.", href: aiAgentsDocs.openapi },
      { name: "Official SDKs", text: "Go and JavaScript/TypeScript.", href: aiAgentsDocs.sdks },
      { name: "CLI", text: "Rent machines and manage sessions and nodes with octa.", href: aiAgentsDocs.cli },
      { name: "MCP server", text: "The agent interface described on this page.", href: aiAgentsDocs.overview },
    ],
    cta: "Open the developer docs",
  },
  faq: {
    title: "AI agent questions",
    items: [
      { question: "What is MCP?", answer: "Model Context Protocol is an open standard that lets an AI application call external tools. The OctaSpace MCP server exposes the GPU marketplace as tools your agent can use." },
      { question: "What can an AI agent do with OctaSpace?", answer: "Search machines, rent one, list and inspect sessions, read logs, extend or stop a session, check the balance and deposits, and top up from its own wallet. With SSH access it can also run your workload on the machine." },
      { question: "Which AI coding agents are supported?", answer: "The documentation covers Claude Code, Codex, Cursor and opencode. Other clients work if they support Streamable HTTP with custom headers." },
      { question: "Can an agent rent and terminate GPU machines?", answer: "Yes, with rent_machine and stop_session. You can require approval before either one in clients that support it." },
      { question: "Can an agent execute commands on a rented GPU?", answer: "Yes, over SSH from the agent’s own shell. It needs a client that can run SSH and your public SSH key added to your account." },
      { question: "How can I limit autonomous spending?", answer: "Set a maximum price per hour, maximum minutes and maximum cost for each rental, require approvals in your client and keep only what you can afford to spend in your balance. Limits are per session and the final charge can vary slightly." },
      { question: "Does OctaSpace provide an official MCP server?", answer: "Yes. It is at https://api.octa.space/mcp and uses your API key." },
      { question: "Is OctaSpace decentralized?", answer: "The GPU machines are run by independent providers in different locations. Your account, API access and billing go through OctaSpace." },
      { question: "Can I use the REST API instead of MCP?", answer: "Yes. The REST API, the Go and JavaScript SDKs and the octa CLI let you automate compute without an AI agent." },
    ],
  },

  closing: {
    title: "Give Your AI Agent Access to Compute",
    text: "Connect your development environment to OctaSpace and let your agent work with real GPU infrastructure.",
    primary: "Get Started with MCP",
    secondary: "Explore Developer Documentation",
  },
};

export type AiAgentsCopy = typeof en;

const copy: Partial<Record<Locale, AiAgentsCopy>> = {
  en,
  de: { ...de, developers: { ...de.developers, items: de.developers.items.map((item, i) => ({ ...item, href: en.developers.items[i].href })) } },
  it: { ...it, developers: { ...it.developers, items: it.developers.items.map((item, i) => ({ ...item, href: en.developers.items[i].href })) } },
  uk: { ...uk, developers: { ...uk.developers, items: uk.developers.items.map((item, i) => ({ ...item, href: en.developers.items[i].href })) } },
  ru: { ...ru, developers: { ...ru.developers, items: ru.developers.items.map((item, i) => ({ ...item, href: en.developers.items[i].href })) } },
  zh: { ...zh, developers: { ...zh.developers, items: zh.developers.items.map((item, i) => ({ ...item, href: en.developers.items[i].href })) } },
};

export const aiAgentsLocales: Locale[] = ["en", "de", "it", "uk", "ru", "zh"];
export const aiAgentsCopy = (locale: Locale) => copy[locale] ?? en;
export const aiAgentsPath = (locale: Locale) => `${locale === "en" ? "" : `/${locale}`}/ai-agents`;

export function aiAgentsMetadata(locale: Locale): Metadata {
  const { metaTitle: title, metaDescription: description } = aiAgentsCopy(locale);
  const url = `https://octa.space${aiAgentsPath(locale)}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(aiAgentsLocales.map((l) => [localeTags[l].lang, `https://octa.space${aiAgentsPath(l)}`])),
        "x-default": "https://octa.space/ai-agents",
      },
    },
    icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
    openGraph: { type: "website", siteName: "OctaSpace", title, description, url, images: [siteConfig.ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [siteConfig.ogImage] },
  };
}