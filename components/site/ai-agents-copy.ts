import type { Metadata } from "next";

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
    text: "AI agents shouldn’t be limited to writing code. With OctaSpace’s official Model Context Protocol (MCP) server and developer APIs, they can find GPUs, rent machines, run workloads, track costs and shut everything down.",
    primary: "Explore the MCP Integration",
    secondary: "Read Developer Documentation",
    visualLabel: "Illustration: an AI agent sends a request through the OctaSpace MCP server and rents one of several independent GPU machines.",
    agent: "Your AI agent",
    request: "Find a GPU with 24 GB and keep it under $1",
    server: "OctaSpace MCP server",
    rented: "Rented",
    available: "Available",
  },

  designed: {
    title: "GPU Infrastructure, Designed for AI Agents",
    text: "Everything an agent needs to go from a plain-language request to a running workload and a clean shutdown — exposed as tools it can call.",
    tableHead: ["Capability", "OctaSpace"],
    supported: "Supported",
    capabilities: [
      "Discover available GPUs",
      "Filter by price, VRAM and location",
      "Compare available machines",
      "Provision GPU machines",
      "Execute workloads over SSH",
      "Monitor sessions and costs",
      "Read workload logs",
      "Extend rentals",
      "Terminate machines",
    ],
    compareTitle: "Two ways to get a job done on a GPU",
    traditional: {
      name: "Traditional workflow",
      note: "You do every step by hand.",
      steps: [
        "Find a machine",
        "Configure it manually",
        "Connect",
        "Run workload",
        "Monitor",
        "Shut down",
      ],
    },
    agentDriven: {
      name: "Agent-driven workflow",
      note: "You describe the task; the agent does the rest.",
      steps: [
        "Describe the task",
        "Agent finds infrastructure",
        "Provisions",
        "Executes",
        "Monitors",
        "Cleans up",
      ],
    },
  },

  walkthrough: {
    title: "A Real End-to-End Example",
    text: "One agent run, start to finish. The agent searches for an RTX 4090 within a budget, compares offers, rents the best match, connects over SSH, copies a workload, runs it, checks the logs and cost, then terminates the rental.",
    promptLabel: "Example prompt",
    prompt:
      "Rent an RTX 4090 under $0.50/hour, run train.py from ./workload, and stop the machine when it finishes. Keep the total under $2.",
    stepsLabel: "Agent run, in order",
    steps: [
      {
        name: "Search for an RTX 4090 within budget",
        tool: "search_machines",
        output: '3 matches · RTX 4090 · 24 GB · ≤ $0.50/h',
      },
      {
        name: "Compare available machines",
        tool: "search_machines",
        output: 'Best: 24 GB · $0.46/h · uptime 99.9% · DE',
      },
      {
        name: "Rent the selected machine",
        tool: "rent_machine",
        output: 'session 8f2c · max_price_per_hour 0.50 · max_cost 2.00',
      },
      {
        name: "Connect over SSH",
        tool: "get_session + ssh",
        output: 'ssh root@203.0.113.10 -p 22022',
        ssh: true,
      },
      {
        name: "Transfer the workload",
        tool: "scp / rsync",
        output: 'uploaded ./workload/train.py (14 KB)',
        ssh: true,
      },
      {
        name: "Execute it",
        tool: "ssh",
        output: 'python train.py → epoch 1/3 … epoch 3/3 done',
        ssh: true,
      },
      {
        name: "Check logs and costs",
        tool: "get_logs, list_sessions",
        output: 'loss 0.04 · session cost $0.31 · 41 min',
      },
      {
        name: "Terminate the rental",
        tool: "stop_session",
        output: 'session 8f2c stopped · disk deleted',
      },
    ],
    note: "Tool names are the server’s real tools. Outputs are illustrative; your agent follows your instructions and the limits you set.",
    cta: "See the first-task guide",
  },

  mcp: {
    title: "From Natural Language to Running GPU Workloads",
    text: "OctaSpace runs an official MCP server that lets compatible AI coding agents work with its GPU marketplace. You describe the job. The agent calls the tools, then does the work on the machine over SSH.",
    toolLane: "MCP tools",
    shellLane: "Your agent’s shell, over SSH",
    flowLabel: "Agent workflow, in order",
    start: "AI Agent",
    steps: [
      { name: "Discover GPU", how: "search_machines", ssh: false, text: "Search and filter by GPU model, VRAM, price, country and uptime." },
      { name: "Compare Offers", how: "search_machines", ssh: false, text: "The agent weighs the machines and prices the search returns." },
      { name: "Rent Machine", how: "rent_machine", ssh: false, text: "Starts a container on the machine you picked, with time and cost limits." },
      { name: "Connect via SSH", how: "get_session + ssh", ssh: true, text: "The session gives the SSH address. Your agent connects with your key." },
      { name: "Execute Workload", how: "ssh, scp, rsync", ssh: true, text: "Run commands, install dependencies and copy files both ways." },
      { name: "Monitor Costs", how: "list_sessions, get_logs", ssh: false, text: "Check running sessions, their cost and their logs." },
      { name: "Terminate Session", how: "stop_session", ssh: false, text: "Stops the machine and deletes its disk. Copy results back first." },
    ],
    also: "Also available: extend_session to add time, get_balance, list_deposits and top_up.",
    overview: "Read the MCP overview",
    connect: "Follow the connection guide",
  },

  clients: {
    title: "Connect Your Coding Agent",
    text: "One server address for every client. Create an API key in the console, add your public SSH key, then add the server to your agent.",
    endpointLabel: "MCP server (Streamable HTTP)",
    authLabel: "Authentication header",
    configLabel: "Minimal configuration",
    items: [
      { name: "Claude Code", text: "Add it with claude mcp add, or share it with your team in a project .mcp.json file." },
      { name: "Codex", text: "Add an mcp_servers entry to ~/.codex/config.toml." },
      { name: "Cursor", text: "Add the server to ~/.cursor/mcp.json." },
      { name: "opencode", text: "Add it to opencode.json as a remote server." },
    ],
    configs: {
      "Claude Code": `claude mcp add octa \\
  --transport http \\
  --header "Authorization: Bearer $OCTA_API_KEY" \\
  https://api.octa.space/mcp`,
      Codex: `[mcp_servers.octa]
url = "https://api.octa.space/mcp"

[mcp_servers.octa.http_headers]
Authorization = "Bearer $OCTA_API_KEY"`,
      Cursor: `{
  "mcpServers": {
    "octa": {
      "url": "https://api.octa.space/mcp",
      "headers": {
        "Authorization": "Bearer $OCTA_API_KEY"
      }
    }
  }
}`,
      opencode: `{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "octa": {
      "type": "remote",
      "url": "https://api.octa.space/mcp",
      "headers": {
        "Authorization": "Bearer $OCTA_API_KEY"
      }
    }
  }
}`,
    },
    other: "Other MCP clients work if they support Streamable HTTP with custom headers. Without SSH access, an agent can still search, rent, read logs and stop machines, but cannot work on them. Browser-only OAuth apps are not supported.",
    cta: "Get the exact setup for your client",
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
    title: "One Infrastructure Ecosystem. Multiple Services.",
    text: "OctaSpace is more than a GPU rental marketplace. The MCP server covers compute. The other services are used through the REST API, SDKs or the console.",
    head: ["Service", "What it does", "MCP server", "Other ways in"],
    yes: "Yes",
    no: "No",
    rows: [
      ["Compute", "Rent GPU machines and execute workloads.", true, "REST API, SDKs, CLI, console"],
      ["Rendering", "Distributed rendering through OctaRender.", false, "REST API, SDKs, console"],
      ["VPN", "Network access from other locations through OctaVPN.", false, "REST API, JavaScript SDK, console"],
      ["Hosting", "GPU owners offer their machines and set their services and prices.", false, "Console. API, SDKs and CLI cover node status, prices and availability."],
    ] as [string, string, boolean, string][],
  },

  developers: {
    title: "Built for Developers and Automation",
    text: "Prefer code to conversation? Call the platform directly.",
    items: [
      { name: "REST API", text: "JSON over HTTPS at api.octa.space, authenticated with a bearer API key.", href: aiAgentsDocs.api },
      { name: "OpenAPI", text: "A published schema and interactive explorer. Generate a client for other languages.", href: aiAgentsDocs.openapi },
      { name: "Official SDKs", text: "Go and JavaScript/TypeScript.", href: aiAgentsDocs.sdks },
      { name: "CLI", text: "The octa command line tool rents machines, manages sessions and hosted nodes.", href: aiAgentsDocs.cli },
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

const copy: Partial<Record<Locale, AiAgentsCopy>> = { en };

export const aiAgentsLocales: Locale[] = ["en"];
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