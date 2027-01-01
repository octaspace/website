import type { Metadata } from "next";

import MarketplacePage from "@/components/site/marketplace-page";
import { siteConfig } from "@/config/site";

const title = "GPU Marketplace — Rent GPUs by the Minute | OctaSpace";
const description =
  "Live GPU marketplace with real-time stock: RTX 5090s, 4090s, H100s and more, rented by the minute from operators worldwide. One-click apps, full logs, AI assistant, persistent storage.";
const url = "https://octa.space/gpu-marketplace";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, images: [siteConfig.ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [siteConfig.ogImage] },
};

export default function Page() {
  return <MarketplacePage />;
}
