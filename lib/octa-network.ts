import { siteConfig } from "@/config/site";

// Live figures of the network from the public API, as numbers: the sections
// that show them (components/sections/network-snapshot.tsx) word and format
// them in the page's language.

// One figure of a stats section (components/sections/stats).
export interface StatItem {
  label: string;
  value: string;
  description: string;
}

export interface NetworkStats {
  gpus: number;
  nodes: number;
  users: number;
  tflops: number;
  cpuCores: number;
  memory: number; // bytes
  disk: number; // bytes
  countries: number;
  frames: number;
  sessions: number; // ever started
  sessionsDay: number; // started in the last 24 hours
  sessionsRunning: number;
  aiTokens: number; // of all time
}

export interface GpuStat {
  model: string; // the core's name, "NVIDIA GeForce RTX 4090"
  label: string; // as the landing page shows it, "RTX 4090" (gpuLabel)
  total: number;
  available: number;
  // USD per GPU-hour: the cheapest listings (p10) of the available GPUs,
  // null when none is available.
  price: number | null;
  // USD per GPU-hour that renters paid (median), null when none was rented.
  rentedPrice: number | null;
  aiScore: number; // 0: not measured
}

export interface OctaNetworkSnapshot {
  network: NetworkStats | null;
  // RTX 30 generation and newer, fastest first (aiScore).
  gpus: GpuStat[];
}

// `GET /network` of the public API (oas `OasWeb.Schemas.Network`), the fields used here.
interface NetworkResponse {
  nodes: { online: number; countries: number };
  power: {
    gpus: number;
    tflops: number;
    cpu_cores: number;
    memory: number;
    disk: number;
  };
  users: { total: number };
  render: { frames_total: number };
  sessions: { running: number; total: number; last_24h: number };
  // `total` covers the last 30 days; an older core sends no `all_time`.
  ai: { total: { tokens: number }; all_time?: { tokens: number } };
}

// `GET /stats/gpu/current` (oas `OasWeb.Schemas.GpuCurrent`). Prices are
// micro-USD per GPU-hour, null where there is nothing to take them of.
interface GpuCurrentResponse {
  gpus: {
    model: string;
    total: number;
    available: number;
    available_price: { p10: number | null; p50: number | null } | null;
    rented_price: { p50: number | null } | null;
    // Median AI score of one GPU, 0 where none was measured.
    ai_score: number;
  }[];
}

// Generations older than RTX 30 (Ampere) are not offered on the landing page:
// GTX, RTX 20xx, Quadro and Tesla cards. They stay on Pulse and in the console.
const legacyGpu = /\bGTX\b|\bRTX 20\d0\b|\bQuadro\b|\bTesla\b/i;

export const fallbackOctaNetworkSnapshot: OctaNetworkSnapshot = {
  network: null,
  gpus: [],
};

// A model as the landing page names it: no vendor or GeForce, and the long
// suffixes cut to the word that tells models apart.
// "NVIDIA RTX PRO 6000 Blackwell Workstation Edition" -> "RTX PRO 6000 Workstation",
// "NVIDIA RTX 4000 Ada Generation" -> "RTX 4000 Ada". Radeon stays: it names the
// vendor where the model alone ("AI PRO R9700") would not. The console has its
// own, shorter rule (cube `HardwareNameSanitizer.compact_gpu_label`).
export function gpuLabel(model: string): string {
  return model
    .replace(/\b(NVIDIA|GeForce|AMD)\b/gi, " ")
    .replace(/\bBlackwell\b/gi, " ")
    .replace(/\bEdition\b/gi, " ")
    .replace(/\bAda Generation\b/gi, "Ada")
    .replace(/\s+/g, " ")
    .trim();
}

const usd = (micro: number | null | undefined) =>
  micro ? micro / 1_000_000 : null;

function toGpuStats(gpus: GpuCurrentResponse["gpus"]): GpuStat[] {
  return (
    gpus
      .filter((gpu) => !legacyGpu.test(gpu.model))
      .map((gpu) => ({
        model: gpu.model,
        label: gpuLabel(gpu.model),
        total: gpu.total ?? 0,
        available: gpu.available ?? 0,
        price:
          gpu.available > 0
            ? usd(gpu.available_price?.p10 ?? gpu.available_price?.p50)
            : null,
        rentedPrice: usd(gpu.rented_price?.p50),
        aiScore: gpu.ai_score ?? 0,
      }))
      // Fastest first (the platform's own AI benchmark), so a new flagship
      // leads without a hand-kept list; unmeasured models (score 0) go last.
      .sort((a, b) => b.aiScore - a.aiScore || b.available - a.available)
  );
}

async function fetchJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${siteConfig.apiUrl}${path}`, { signal });

  if (!response.ok) {
    throw new Error(`${path} responded with ${response.status}`);
  }

  return response.json();
}

export async function getOctaNetworkSnapshot(): Promise<OctaNetworkSnapshot> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const [network, gpus] = await Promise.all([
      fetchJson<NetworkResponse>("/network", controller.signal),
      fetchJson<GpuCurrentResponse>("/stats/gpu/current", controller.signal),
    ]);

    return {
      network: {
        gpus: network.power.gpus,
        nodes: network.nodes.online,
        users: network.users.total,
        tflops: network.power.tflops,
        cpuCores: network.power.cpu_cores,
        memory: network.power.memory,
        disk: network.power.disk,
        countries: network.nodes.countries,
        frames: network.render.frames_total,
        sessions: network.sessions.total,
        sessionsDay: network.sessions.last_24h,
        sessionsRunning: network.sessions.running,
        aiTokens: (network.ai.all_time ?? network.ai.total).tokens,
      },
      gpus: toGpuStats(gpus.gpus),
    };
  } catch {
    return fallbackOctaNetworkSnapshot;
  } finally {
    clearTimeout(timeout);
  }
}
