import { buildLlmsTxt } from "@/lib/llms";
import { getOctaNetworkSnapshot } from "@/lib/octa-network";

// Built once into out/llms.txt (static export).
export const dynamic = "force-static";

export async function GET() {
  const snapshot = await getOctaNetworkSnapshot();
  return new Response(buildLlmsTxt(snapshot, new Date()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
