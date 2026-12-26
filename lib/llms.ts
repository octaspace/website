import { pulseGpuUrl, siteConfig } from "@/config/site";
import { localePath, localeNames, localizedLocales } from "@/lib/i18n";
import type { OctaNetworkSnapshot } from "@/lib/octa-network";

// octa.space/llms.txt (llmstxt.org): what OctaSpace is, in plain Markdown, for
// AI assistants and agents. Facts about billing and hosting come from
// docs.octa.space (Billing, Pricing and billing), like the page's FAQ; the
// numbers come from the API at build time. The full text of the docs is the
// docs' own llms-full.txt, which Mintlify generates: not repeated here.
const docs = "https://docs.octa.space";

const usd = (value: number) => `$${value.toFixed(2)}`;

export function buildLlmsTxt(
  snapshot: OctaNetworkSnapshot,
  builtAt: Date,
): string {
  const { network, gpus } = snapshot;
  const date = builtAt.toISOString().slice(0, 10);
  const site = siteConfig.url.replace(/\/$/, "");

  const stats = network
    ? [
        `## Network (as of ${date})`,
        "",
        `- ${network.gpus.toLocaleString("en-US")} GPUs on ${network.nodes.toLocaleString("en-US")} nodes online, in ${network.countries} countries`,
        `- ${network.users.toLocaleString("en-US")} registered users`,
        `- Live numbers: ${siteConfig.apiUrl}/network, live GPU prices: ${siteConfig.console.pulse}`,
        "",
      ]
    : [];

  const gpuLines = gpus.map((gpu) => {
    const offer =
      gpu.price !== null
        ? `from ${usd(gpu.price)}/hr, ${gpu.available} of ${gpu.total} available`
        : `${gpu.total} listed, none available at build time`;
    return `- [${gpu.label}](${pulseGpuUrl(gpu.model)}): ${offer}`;
  });

  return [
    "# OctaSpace",
    "",
    "> OctaSpace is a decentralized GPU cloud: a marketplace where independent providers around the world rent out their GPUs and people rent them by the minute for AI, rendering and other compute. Docker containers or VMs with GPU passthrough, more than 50 ready-made apps, SSH access, no subscriptions.",
    "",
    "OctaSpace runs workloads on hardware owned by independent providers (node owners), not in its own data centers. Each node owner sets the prices of their node. Besides GPU compute, the platform offers OctaRender (distributed rendering) and OctaVPN (a decentralized pay-per-GB VPN).",
    "",
    ...stats,
    "## For renters",
    "",
    "- Run any Docker image (Docker Hub, Hugging Face) or one of more than 50 ready-made apps; nodes with GPU passthrough also run full virtual machines",
    "- Connect over SSH or WebSSH in the browser",
    "- Payment: top up the balance with USDC on the Base network, minimum deposit 5 USDC. Unused balance cannot be withdrawn or refunded",
    "- Billing: the node's hourly base price, plus disk per GB per hour and traffic per GB, charged continuously while a session runs; the balance is updated about once a minute. Pulling the image and setting up the session are not billed. A node owner may set a minimum rent of up to 60 minutes",
    "- Sessions run in isolated containers on shared hardware: keep secrets out of images and encrypt sensitive data",
    `- Start: ${siteConfig.console.compute}`,
    "",
    "## GPU models and prices (fastest first)",
    "",
    "Hourly price per GPU, the cheapest listings at build time. Each link is the model's page with live prices and price history.",
    "",
    ...gpuLines,
    "",
    "## For GPU owners (hosts)",
    "",
    "- Create an enrollment key in the console (Hosting → Add a node) and run the one-line installer. Ubuntu 22.04 to 26.04, HiveOS and WSL are supported",
    "- Recommended for a compute node: 8 CPU cores, 32 GB RAM, 500 GB free disk, an NVIDIA RTX 30 series GPU or newer",
    "- The host sets the prices. The platform keeps a 15% fee, the host gets 85% of what renters pay",
    `- Earnings calculator: ${siteConfig.console.hostCalculator}`,
    `- [Node installation](${docs}/hosting/node-installation.md)`,
    `- [Verification and benchmarks](${docs}/hosting/verification-and-benchmarks.md)`,
    `- [AI Score: how GPUs are rated](${docs}/hosting/ai-score.md)`,
    "",
    "## For AI agents (MCP)",
    "",
    "An AI agent can rent GPU machines by itself through the OctaSpace MCP server: find a machine, start it, work on it over SSH and stop it. Claude Code, Codex, opencode, Cursor and other agents that support MCP over Streamable HTTP work with it.",
    "",
    `- MCP server: ${siteConfig.mcpUrl} (Streamable HTTP), header \`Authorization: Bearer <API key>\`. Browser sign-in (OAuth) is not supported`,
    "- Tools: search_machines, rent_machine, list_sessions, get_session, get_logs, extend_session, stop_session, get_balance, list_deposits, top_up",
    "- Every rental needs a maximum price per hour, a time limit and a total cost limit; the machine stops at whichever of the last two comes first, and everything on its disk is deleted",
    `- [Overview](${docs}/agents/overview.md)`,
    `- [Connect your agent](${docs}/agents/connect.md)`,
    `- [Example prompts](${docs}/agents/prompts.md)`,
    `- [Limits and safety](${docs}/agents/limits-and-safety.md)`,
    `- [Top up from the agent's wallet](${docs}/agents/top-up.md): USDC on Base over x402`,
    `- [OctaSpace skill](${docs}/agents/skill.md)`,
    "",
    "## API, CLI and SDKs",
    "",
    "Everything in the console is also available from code, with one API key (Account → Credentials in the console). Amounts in the API are integer micro-USD (250000 = $0.25).",
    "",
    `- REST API: ${siteConfig.apiUrl}, OpenAPI schema: ${siteConfig.apiUrl}/openapi.json`,
    `- [API quick start](${docs}/developers/quick-start.md)`,
    `- [API reference](${docs}/developers/api-reference.md)`,
    `- [Pricing and billing in the API](${docs}/developers/concepts/pricing-and-billing.md)`,
    `- [CLI](${docs}/developers/cli.md): https://github.com/octaspace/octa-cli`,
    `- [Go SDK](${docs}/developers/sdks/go.md): github.com/octaspace/go-sdk`,
    `- [JavaScript / TypeScript SDK](${docs}/developers/sdks/javascript.md): npm @octaspace/sdk`,
    "",
    "## Docs",
    "",
    `- [Documentation index for LLMs](${docs}/llms.txt), full text: ${docs}/llms-full.txt`,
    `- [What is OctaSpace](${docs}/index.md)`,
    `- [Quick start](${docs}/get-started/quick-start.md)`,
    `- [Pricing and payments](${docs}/get-started/pricing-and-payments.md)`,
    `- [Connecting to a session](${docs}/compute/session-access.md)`,
    `- [VM mode: GPU passthrough](${docs}/hosting/vm-mode-gpu-passthrough.md)`,
    `- [FAQ](${docs}/get-started/faq.md)`,
    "",
    "## Optional",
    "",
    `- Website: ${site}/ (also in ${localizedLocales.map((locale) => `[${localeNames[locale]}](${site}${localePath(locale)})`).join(", ")})`,
    `- Console: ${siteConfig.console.home}`,
    `- OctaRender: ${siteConfig.console.render}`,
    `- OctaVPN: ${siteConfig.console.vpn}`,
    `- Blog: ${siteConfig.links.blog}`,
    `- [Terms and Conditions](${docs}/legal/terms-and-conditions.md), [Privacy Policy](${docs}/legal/privacy-policy.md)`,
    `- Contact: hello@octa.space, X ${siteConfig.links.x}, Discord ${siteConfig.links.discord}, Telegram ${siteConfig.links.telegram}`,
    "",
  ].join("\n");
}
