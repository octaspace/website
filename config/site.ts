const consoleUrl = "https://console.octa.space";

export const siteConfig = {
  name: "OctaSpace: Decentralized GPU Cloud, AI & Compute Platform",
  url: "https://octa.space/",
  ogImage: "https://octa.space/og.jpg",
  description:
    "Access a global, decentralized GPU network for AI and cloud computing. Get high-performance, cost-effective compute with no subscriptions and pay-per-minute pricing.",
  // Public API of the platform (oas): `/network`, `/stats/gpu/current`.
  apiUrl: "https://api.octa.space",
  // MCP server for AI agents (Streamable HTTP, API key in the header).
  mcpUrl: "https://api.octa.space/mcp",
  console: {
    home: `${consoleUrl}/`,
    compute: `${consoleUrl}/marketplace/compute`,
    apps: `${consoleUrl}/marketplace/apps`,
    vpn: `${consoleUrl}/marketplace/vpn`,
    render: `${consoleUrl}/render`,
    // Pulse: live GPU market prices, and the host earnings calculator (its
    // first mode is "earn"). Indexable pages of the console.
    pulse: `${consoleUrl}/pulse`,
    hostCalculator: `${consoleUrl}/pulse#pulse-calc`,
  },
  links: {
    docs: "https://docs.octa.space/",
    developers: "https://docs.octa.space/developers/overview",
    agents: "https://docs.octa.space/agents/overview",
    agentsConnect: "https://docs.octa.space/agents/connect",
    agentsPrompts: "https://docs.octa.space/agents/prompts",
    renderDocs: "https://docs.octa.space/rendering/introduction",
    nodeInstall: "https://docs.octa.space/node-installation",
    privacy: "https://docs.octa.space/privacy-policy",
    terms: "https://docs.octa.space/terms-and-conditions",
    blog: "https://blog.octa.space/",
    email: "mailto:hello@octa.space",
    support:
      "https://discord.com/channels/973249548245925958/1358971594487107787",
    x: "https://x.com/octa_space",
    telegram: "https://t.me/octa_space",
    discord: "https://discord.gg/octaspace",
    github: "https://github.com/octaspace",
    reddit: "https://reddit.com/r/octaspace",
    youtube: "https://www.youtube.com/@octa_space",
    instagram: "https://www.instagram.com/octaspace.official",
  },
};

export type SiteConfig = typeof siteConfig;

// A GPU model's Pulse page (`/pulse/gpus/:slug`). The slug is the console's
// `Marketplace::DataNormalizer.normalize_gpu_key` of the core's model name:
// "NVIDIA GeForce RTX 4090" -> "nvidia-geforce-rtx-4090".
export function pulseGpuUrl(model: string): string {
  const slug = model
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${consoleUrl}/pulse/gpus/${slug}`;
}
